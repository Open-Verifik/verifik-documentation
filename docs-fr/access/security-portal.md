---
id: security-portal
title: Portail de sécurité hébergé et API libre-service
description: Portail utilisateur libre-service (/account/security) et API pour AuthSessions, Passkeys (métadonnées AAGUID et renommage), MFA TOTP et isolation par frontière de jeton utilisateur
slug: /access/security-portal
---

# Portail de sécurité hébergé et API libre-service

SmartAccess intègre un **Portail de sécurité utilisateur hébergé** sur `https://access.verifik.co/account/security` afin que vos utilisateurs finaux puissent consulter leurs sessions actives, gérer leurs Passkeys FIDO2 et configurer la MFA TOTP sans nécessiter d'écrans de paramètres personnalisés. Chaque fonctionnalité est également exposée via des API libre-service `/v3/*` et [`@verifik/access`](/verifik-fr/access/sdks/core).

---

## 1. Portail hébergé (`/account/security`)

Redirigez directement les utilisateurs connectés vers :

```text
https://access.verifik.co/account/security?token=<END_USER_SESSION_JWT>&tab=passkeys
```

- **Paramètres de requête et hygiène des jetons :** Accepte `?token=<END_USER_SESSION_JWT>` (immédiatement retiré de la barre d'adresse via `history.replaceState`, avec repli sur `localStorage.getItem("accessToken")`) ainsi que `?tab=sessions|passkeys|mfa` en option.
- **Interface accessible et adaptative au thème :** Liste d'onglets navigable au clavier (`sessions`, `passkeys`, `mfa`), tableau des sessions responsive (cartes empilées `@container` sur petit écran), fenêtres modales de confirmation `<dialog>` natives et prise en charge complète des thèmes clair/sombre.

---

## 2. Onglet Sessions actives et API libre-service de sessions

Les jetons de session utilisateur ne peuvent consulter et révoquer que leurs propres `AuthSession` au sein du même couple `{ authUser, project }` :

| Endpoint | Méthode | Authentification | Comportement |
| --- | --- | --- | --- |
| `/v3/auth/sessions` | `GET` | JWT utilisateur final ou opérateur | Liste les sessions (`status=active\|revoked\|expired\|all`, `page`, `perPage`). Les jetons utilisateur sont strictement limités à leur propre `{ authUser, project }` et renvoient `isCurrent: true` sur la session active |
| `/v3/auth/sessions/:id/revoke` | `POST` | JWT utilisateur final ou opérateur | Révoque une session (`{ "reason": "user_revoked" }`). Les appels utilisateur échouent par sécurité (`404`) pour toute session d'un autre utilisateur ou projet |
| `/v3/auth/sessions/revoke-all` | `POST` | JWT utilisateur final ou opérateur | Révoque en masse les sessions actives de l'appelant ; accepte `{ "excludeCurrent": true, "excludeSessionId": "..." }` (conserve la session courante active par défaut). Peut exiger `stepUpProof` (en-tête `x-step-up-proof` ou corps) pour `account.sessions.revoke_all` |

- Toute surcharge de `client`, `project` ou `authUser` passée en requête ou corps avec un jeton utilisateur final est ignorée.
- Chaque appel valide le `jti` / `sid` actif de l'appelant dans MongoDB (`401:session_invalid` s'il est révoqué ou expiré ; `403:auth_user_blocked` s'il est bloqué).
- Pour l'annuaire utilisateurs niveau opérateur, les politiques de session et l'effacement RGPD, consultez [Utilisateurs Auth, sessions et webhooks signés](/verifik-fr/access/users-sessions-webhooks).

---

## 3. Onglet Passkeys et API libre-service de Passkeys

Les endpoints protégés d'enregistrement et de gestion de Passkeys (`register/{options,verify}`, `GET`, `PATCH`, `DELETE`) sont montés à la fois sous `/v3/passkeys/*` et `/v3/auth/passkeys/*` :

- **Détection de capacité :** Le portail vérifie `PublicKeyCredential.getClientCapabilities()` avant d'afficher le flux **Ajouter un Passkey**.
- **Identification du fournisseur (`aaguid`) :** Associe les valeurs FIDO `aaguid` aux noms et icônes de fournisseurs reconnus (Trousseau iCloud, Google Password Manager, Windows Hello, 1Password, Bitwarden, YubiKey, etc.), avec repli propre pour un AAGUID nul (`00000000-0000-0000-0000-000000000000`).
- **Renommage et révocation en ligne :** Renommez les identifiants (`1`–`120` caractères) via `PATCH /v3/auth/passkeys/:id` avec `{ "deviceName": "Work MacBook Pro" }` (ou `{ "nickname": "..." }`) et révoquez via `DELETE /v3/auth/passkeys/:id` (protégé contre la suppression du dernier facteur d'authentification restant avec `409:last_factor_cannot_be_removed`).
- **Synchronisation des gestionnaires de mots de passe :** Appelle `PublicKeyCredential.signalAllAcceptedCredentials({ rpId, userId, allAcceptedCredentialIds })` au chargement et après suppression à l'aide du `rpId` fourni par le serveur et d'identifiants **Base64URL sans remplissage** validés (`^[A-Za-z0-9_-]+$`).

### Réponse de liste libre-service (`GET /v3/auth/passkeys`)

```json
{
  "data": {
    "rpId": "access.verifik.co",
    "userId": "NjZmY...",
    "credentials": [
      {
        "_id": "PASSKEY_RECORD_ID",
        "credentialId": "eHl6...",
        "deviceName": "Chrome on macOS",
        "nickname": "Chrome on macOS",
        "aaguid": "fbfc3007-154e-4ecc-8c0b-6e02055707bd",
        "deviceType": "multiDevice",
        "backedUp": true,
        "transports": ["internal", "hybrid"],
        "rpId": "access.verifik.co",
        "status": "active",
        "createdAt": "2026-12-01T14:22:00.000Z",
        "lastUsedAt": "2026-12-10T18:10:00.000Z"
      }
    ]
  }
}
```

---

## 4. Onglet Authenticator (MFA TOTP)

Dans l'onglet **Authenticator** (adossé à `/v3/auth/mfa/*`) :

- **Inscrire et confirmer :** Affiche un QR code et un secret Base32 copiable (`POST /v3/auth/mfa/totp/enroll`), puis active TOTP dès validation du premier code à 6 chiffres (`POST /v3/auth/mfa/totp/confirm`), révélant **10 codes de récupération à usage unique**.
- **Régénérer et désactiver :** Affiche les codes de récupération restants (`GET /v3/auth/mfa/status`), permet d'en régénérer 10 nouveaux avec copie et téléchargement `.txt` (`POST /v3/auth/mfa/recovery-codes/regenerate`), et permet de désactiver TOTP via une confirmation `<dialog>` native (bloqué avec `403:mfa_required_by_policy` lorsque `mfaPolicy === "required"`).

---

## 5. Gardes Step-Up en libre-service (`POST /v3/auth/step-up/self`)

Les mutations sensibles du compte dans le Portail de sécurité et les API libre-service sont protégées par des gardes Step-Up à sécurité intégrée (fail-closed) :

- **Créer un défi libre-service :** Appelez `POST /v3/auth/step-up/self` avec `Authorization: Bearer <END_USER_SESSION_JWT>` et `{ "actionType": "<ACTION_TYPE>" }` (`action_type` est également accepté) pour :
  - `account.sessions.revoke_all` — révoquer toutes les sessions actives (`POST /v3/auth/sessions/revoke-all`)
  - `account.passkey.register` — enregistrer un nouveau Passkey (`POST /v3/passkeys/register/options` + `POST /v3/passkeys/register/verify` et `/v3/auth/passkeys/register/*`)
  - `account.passkey.delete` — supprimer un Passkey existant (`DELETE /v3/passkeys/:id` et `DELETE /v3/auth/passkeys/:id`)
- **Step-Up requis (`403 step_up_required`) :** Lorsqu'une vérification Step-Up est requise et qu'aucune preuve valide n'est jointe, l'endpoint renvoie `403` avec `code: "step_up_required"` et `action_type` indiquant l'action libre-service à vérifier.
- **Transmission de la preuve (`stepUpProof` / `x-step-up-proof`) :** Une fois le défi complété, envoyez `proofToken` soit dans l'en-tête `x-step-up-proof`, soit dans le champ JSON `stepUpProof` du corps.
- **Liaison à preuve unique lors de l'enregistrement :** `register/options` et `register/verify` lient le même `stepUpProof` à usage unique sur les deux étapes de la cérémonie WebAuthn. Toute réutilisation d'une preuve consommée sur un autre enregistrement ou mutation échoue avec **`409` (`step_up_proof_replayed`)**.
- **Protection du dernier facteur et de session :** Supprimer le dernier facteur d'authentification restant échoue avec **`409` (`last_factor_cannot_be_removed`)** ; les sessions expirées, révoquées ou manquantes échouent avec **`401` (`session_invalid`)**.

---

## 6. Périmètre de frontière des jetons utilisateur

Lorsqu'un JWT de flux utilisateur est présenté sur des routes protégées à la place d'un JWT opérateur, Verifik applique une liste blanche explicite de refus par défaut pour les routes utilisateur :

- **Principaux de session de connexion (`sub` requis) :** Seuls les jetons de connexion SmartAccess authentifiés (`accessType: login_*` ou `biometric_step_up` portant `sub`) peuvent accéder aux endpoints libre-service Step-Up, Passkeys, Sessions et MFA. Les jetons d'onboarding/capture (AppRegistration, LivenessSession, Lead, Guest, KYB, SmartLink) sont rejetés avec `403`.
- **Verrou MFA en attente (`mfaPending: true`) :** Tant que l'inscription ou la vérification TOTP est en attente, seuls `GET /v3/auth/mfa/status` et `POST /v3/auth/mfa/totp/{enroll,confirm,verify}` sont autorisés. Les routes de gestion MFA (`disable`, `recovery-codes/regenerate`), Step-Up, Passkeys, Sessions, `GET /v2/app-logins/:id` et `POST /oauth2/authorize/complete` échouent par sécurité jusqu'à la fin de la MFA.
- **Verrou Step-Up biométrique en attente (`stepUpPending: true`) :** Les jetons en attente d'un step-up biométrique post-OTP obligatoire sont bloqués sur Passkeys, Sessions et `GET /v2/app-logins/:id` jusqu'à validation de la vérification biométrique.
- **Routes libre-service autorisées :**
  - Step-Up : `POST /v3/auth/step-up/self`, `GET /v3/auth/step-up/:id/inspect`, `POST /v3/auth/step-up/:id/passkey/options`, `POST /v3/auth/step-up/:id/complete`
  - Passkeys : `POST /v3/passkeys/register/{options,verify}`, `GET /v3/passkeys`, `PATCH /v3/passkeys/:id`, `DELETE /v3/passkeys/:id` (plus les alias `/v3/auth/passkeys*`)
  - Sessions : `GET /v3/auth/sessions`, `POST /v3/auth/sessions/:id/revoke`, `POST /v3/auth/sessions/revoke-all`
  - MFA : `GET /v3/auth/mfa/status`, `POST /v3/auth/mfa/totp/{enroll,confirm,verify,disable}`, `POST /v3/auth/mfa/recovery-codes/regenerate`, `DELETE /v3/auth/mfa/totp`
  - Finalisation OIDC : `POST /oauth2/authorize/complete` (et `/v3/oauth2/authorize/complete`)

---

## Guides connexes

- [Passkeys, liens magiques et MFA TOTP](/verifik-fr/access/passkeys-magic-links-mfa)
- [Utilisateurs Auth, sessions et webhooks signés](/verifik-fr/access/users-sessions-webhooks)
- [SDKs SmartAccess (`@verifik/access*`)](/verifik-fr/access/sdks)
