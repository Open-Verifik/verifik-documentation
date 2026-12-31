# Utilisateurs Auth, sessions et webhooks signés

> Gérez les identités utilisateurs unifiées SmartAccess, les AuthSessions côté serveur et en libre-service, le cloisonnement des jetons utilisateur, l'effacement RGPD et les webhooks auth.* signés HMAC-SHA256
> Canonical docs: https://docs.verifik.co/verifik-fr/access/users-sessions-webhooks/

SmartAccess maintient un annuaire unifié **`AuthUser`** par projet, un suivi du cycle de vie **`AuthSession`** côté serveur (avec gestion opérateur et libre-service utilisateur), une **isolation stricte par frontière de jeton utilisateur** et des **webhooks `auth.*` signés HMAC-SHA256** pour la synchronisation backend en temps réel.

---

## 1. Annuaire unifié des utilisateurs Auth (`/v3/auth/users`)

Chaque authentification SmartAccess réussie (OTP e-mail, OTP téléphone, lien magique, Passkey, vivacité faciale ou HumanID) crée ou met à jour automatiquement un enregistrement `AuthUser` rattaché au projet et associe ses `identities` vérifiées.

Tous les endpoints ci-dessous exigent un JWT opérateur (`Authorization: Bearer `) disposant des permissions `smartAccess`.

| Endpoint | Méthode | Description |
| --- | --- | --- |
| `/v3/auth/users` | `GET` | Annuaire paginé (`project`, `search`, `status=active\|blocked\|all`, `page`, `perPage`, `sort`) |
| `/v3/auth/users/:id` | `GET` | Profil utilisateur détaillé incluant `identities`, `mfaEnabled`, `activeSessionCount` et `recentSessions` |
| `/v3/auth/users/:id/block` | `POST` | Bloque un utilisateur (`{ "reason": "fraud_check" }`), révoquant immédiatement toutes ses `AuthSession` actives et liens magiques en attente |
| `/v3/auth/users/:id/unblock` | `POST` | Rétablit un utilisateur bloqué au statut `active` |
| `/v3/auth/users/:id` | `DELETE` | **Effacement RGPD** — supprime définitivement `AuthUser`, toutes les `AuthSession`, `PasskeyCredential`, `MfaFactor` et `MagicLinkToken` en attente |

---

## 2. Moteur de sessions côté serveur (`/v3/auth/sessions`)

Configurez les politiques de session par projet dans `ProjectFlow.sessionSettings` :

| Paramètre | Défaut | Plage | Description |
| --- | --- | --- | --- |
| `accessTokenTtlSeconds` | `900` (15 min) | `60`–`86400` | Durée de vie des JWT d'accès émis |
| `sessionTtlSeconds` | `86400` (24 h) | `300`–`2592000` | Durée de vie absolue de la session côté serveur |
| `idleTimeoutSeconds` | `0` (désactivé) | `0`–`86400` | Délai d'inactivité glissant |
| `maxActiveSessions` | `10` | `1`–`100` | Nombre maximal de sessions actives simultanées par utilisateur (la plus ancienne est automatiquement révoquée) |
| `singleSessionOnly` | `false` | booléen | Révoque toutes les sessions existantes dès que l'utilisateur se connecte depuis un nouvel appareil |

### Endpoints de gestion des sessions (opérateur et libre-service utilisateur)

| Endpoint | Méthode | Authentification | Description |
| --- | --- | --- | --- |
| `/v3/auth/sessions` | `GET` | JWT opérateur ou utilisateur final | Liste les sessions (`status=active\|revoked\|expired\|all`, `page`, `perPage`). Les jetons opérateur peuvent filtrer par `project` / `authUser` ; les jetons utilisateur sont strictement liés à leur propre `{ authUser, project }` et renvoient `isCurrent: true` sur la session active |
| `/v3/auth/sessions/:id/revoke` | `POST` | JWT opérateur ou utilisateur final | Révoque immédiatement une session (`{ "reason": "user_revoked" }`). Les appels utilisateur échouent par sécurité (`404:not_found`) pour toute session d'un autre utilisateur ou projet |
| `/v3/auth/sessions/revoke-all` | `POST` | JWT opérateur ou utilisateur final | Révoque en masse les sessions actives. Les opérateurs transmettent `{ "authUser": "..." }` ou `{ "project": "..." }` ; les utilisateurs révoquent uniquement leurs propres sessions et peuvent conserver la session appelante avec `{ "excludeCurrent": true }` (`true` par défaut, `excludeSessionId` optionnel). Les appels libre-service peuvent exiger `stepUpProof` / `x-step-up-proof` (`403:step_up_required` avec `action_type: "account.sessions.revoke_all"`, `409:step_up_proof_replayed`, `401:session_invalid`) |

### Portail libre-service utilisateur et frontière de jeton

Les utilisateurs finaux peuvent consulter leurs sessions actives, gérer leurs Passkeys et configurer la MFA TOTP dans le portail hébergé `/account/security` ou via les API libre-service `/v3/auth/sessions*` et `/v3/auth/passkeys*` (isolées par une liste blanche explicite de refus par défaut). Lorsqu'une mutation renvoie `403:step_up_required` (`action_type` : `account.sessions.revoke_all`, `account.passkey.register`, `account.passkey.delete`), les clients lancent la vérification via `POST /v3/auth/step-up/self` et réessaient avec `x-step-up-proof` ou `stepUpProof` (avec liaison de preuve unique entre `register/options` + `register/verify` et protection `409:last_factor_cannot_be_removed`). Consultez **[Portail de sécurité hébergé et API libre-service](/verifik-fr/access/security-portal)** pour la liste des endpoints libre-service, le cloisonnement sujet/tenant et la liste blanche complète de la frontière de jeton utilisateur.

---

## 3. Webhooks `auth.*` signés HMAC-SHA256

Lorsque votre `ProjectFlow` SmartAccess est associé à un Webhook muni d'un secret de signature, Verifik émet des événements JSON normalisés et signés en HTTPS (protégés contre le SSRF) à chaque action du cycle de vie d'authentification.

### Endpoints de signature des webhooks (opérateur)

| Endpoint | Méthode | Description |
| --- | --- | --- |
| `/v3/auth/webhooks/:projectFlowId/signing` | `GET` | Affiche l'URL du webhook, l'aperçu du secret (`whsec_••••xxxx`) et les types d'événements `auth.*` disponibles |
| `/v3/auth/webhooks/:projectFlowId/signing/rotate` | `POST` | Génère ou fait tourner le secret de signature `whsec_...` (affiché en clair une seule fois ; stocké chiffré AES-256-GCM au repos) |
| `/v3/auth/webhooks/:projectFlowId/test` | `POST` | Envoie un événement test signé `auth.webhook.test` vers l'URL liée et renvoie le statut de livraison |

### Catalogue d'événements

Cliquez sur n'importe quel événement `auth.*` ci-dessous pour inspecter son enveloppe JSON signée, ses en-têtes HTTP, la référence des champs et des exemples de récepteur :

| Type d'événement | Déclenchement | Référence (.md) |
| --- | --- | --- |
| `auth.login.succeeded` | Fired whenever an end user completes SmartAccess authentication and a server-side `AuthSession` + access JWT are issued. | [auth.login.succeeded](https://docs.verifik.co/verifik-fr/resources/webhooks/events/auth-login-succeeded.md) |
| `auth.session.revoked` | Fired when a single `AuthSession` or all active sessions for a user are revoked by the user or an operator. | [auth.session.revoked](https://docs.verifik.co/verifik-fr/resources/webhooks/events/auth-session-revoked.md) |
| `auth.user.blocked` | Fired when an operator blocks an `AuthUser`, immediately revoking all active sessions and pending magic links. | [auth.user.blocked](https://docs.verifik.co/verifik-fr/resources/webhooks/events/auth-user-blocked.md) |
| `auth.user.unblocked` | Fired when an operator restores a previously blocked `AuthUser` back to `active` status. | [auth.user.unblocked](https://docs.verifik.co/verifik-fr/resources/webhooks/events/auth-user-unblocked.md) |
| `auth.user.erased` | Terminal compliance event fired when an operator permanently erases an `AuthUser` along with all sessions, passkeys, MFA factors, and tokens. | [auth.user.erased](https://docs.verifik.co/verifik-fr/resources/webhooks/events/auth-user-erased.md) |
| `auth.passkey.registered` | Fired when an end user registers a new FIDO2 / WebAuthn passkey credential on their SmartAccess account. | [auth.passkey.registered](https://docs.verifik.co/verifik-fr/resources/webhooks/events/auth-passkey-registered.md) |
| `auth.passkey.revoked` | Fired when a FIDO2 passkey credential is deleted or revoked by the user or an operator. | [auth.passkey.revoked](https://docs.verifik.co/verifik-fr/resources/webhooks/events/auth-passkey-revoked.md) |
| `auth.mfa.enrolled` | Fired when an end user confirms enrollment of a TOTP authenticator app for multi-factor authentication. | [auth.mfa.enrolled](https://docs.verifik.co/verifik-fr/resources/webhooks/events/auth-mfa-enrolled.md) |
| `auth.mfa.reset` | Fired when an operator resets a user's enrolled MFA factors (for example during verified account recovery). | [auth.mfa.reset](https://docs.verifik.co/verifik-fr/resources/webhooks/events/auth-mfa-reset.md) |
| `auth.account_locked` | Fired when SmartAccess Risk Shield or repeated failed OTP attempts temporarily lock an account. | [auth.account_locked](https://docs.verifik.co/verifik-fr/resources/webhooks/events/auth-account-locked.md) |
| `auth.new_device` | Fired when a successful login is detected from a previously unseen device fingerprint or user agent. | [auth.new_device](https://docs.verifik.co/verifik-fr/resources/webhooks/events/auth-new-device.md) |
| `auth.step_up_completed` | Fired when an end user completes an action-bound AAL2 Step-Up authentication challenge (includes `sandbox: true \| false`). | [auth.step_up_completed](https://docs.verifik.co/verifik-fr/resources/webhooks/events/auth-step-up-completed.md) |
| `auth.webhook.test` | Synthetic signed event dispatched by `POST /v3/auth/webhooks/:projectFlowId/test` to verify HMAC-SHA256 verification and connectivity. | [auth.webhook.test](https://docs.verifik.co/verifik-fr/resources/webhooks/events/auth-webhook-test.md) |

### En-têtes de requête et enveloppe de charge utile

Chaque livraison inclut :

```http
POST https://your-backend.example.com/webhooks/verifik
Content-Type: application/json
X-Verifik-Event: auth.login.succeeded
X-Verifik-Delivery: evt_4f9b0c2e8a1d7c6b5e4a3f21
X-Verifik-Timestamp: 1796070000
X-Verifik-Signature: t=1796070000,v1=9e8f...64_hex_chars...
```

```json
{
  "id": "evt_4f9b0c2e8a1d7c6b5e4a3f21",
  "type": "auth.login.succeeded",
  "created": 1796070000,
  "projectId": "YOUR_PROJECT_ID",
  "projectFlowId": "YOUR_PROJECT_FLOW_ID",
  "data": {
    "authUserId": "USER_ID",
    "sessionId": "SESSION_ID",
    "email": "alex@example.com",
    "method": "magicLink",
    "amr": ["ema", "mlk"],
    "acr": "aal1",
    "mfaPending": false
  }
}
```

### Vérification de signature (Node.js)

Vérifiez toujours `X-Verifik-Signature` sur les **octets bruts exacts du corps de requête** (avant l'analyse JSON) et rejetez les horodatages de plus de 5 minutes (`300` secondes) pour prévenir les attaques par rejeu :

```js
import crypto from "crypto";

export function verifyVerifikWebhook(rawBody, signatureHeader, signingSecret, toleranceSeconds = 300) {
  if (!signatureHeader || !signingSecret) return false;

  const parts = Object.fromEntries(
    signatureHeader.split(",").map((segment) => {
      const idx = segment.indexOf("=");
      return [segment.slice(0, idx).trim(), segment.slice(idx + 1).trim()];
    })
  );

  const timestamp = Number(parts.t);
  if (!Number.isFinite(timestamp) || Math.abs(Math.floor(Date.now() / 1000) - timestamp) > toleranceSeconds) {
    return false;
  }

  const expected = crypto
    .createHmac("sha256", signingSecret)
    .update(`${timestamp}.${rawBody}`, "utf8")
    .digest("hex");

  const actualBuf = Buffer.from(parts.v1 || "", "hex");
  const expectedBuf = Buffer.from(expected, "hex");
  return actualBuf.length === expectedBuf.length && crypto.timingSafeEqual(actualBuf, expectedBuf);
}
```

### Vérification de signature (Python)

```python
import hashlib
import hmac
import time

def verify_verifik_webhook(
    raw_body: bytes,
    signature_header: str,
    signing_secret: str,
    tolerance_seconds: int = 300,
) -> bool:
    if not signature_header or not signing_secret:
        return False

    parts = {}
    for segment in signature_header.split(","):
        if "=" in segment:
            k, v = segment.split("=", 1)
            parts[k.strip()] = v.strip()

    try:
        timestamp = int(parts.get("t", "0"))
    except ValueError:
        return False

    if abs(int(time.time()) - timestamp) > tolerance_seconds:
        return False

    signed_payload = f"{timestamp}.".encode("utf-8") + raw_body
    expected = hmac.new(
        signing_secret.encode("utf-8"),
        signed_payload,
        hashlib.sha256,
    ).hexdigest()

    return hmac.compare_digest(parts.get("v1", ""), expected)
```
