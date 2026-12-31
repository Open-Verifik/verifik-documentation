---
id: passkeys-magic-links-mfa
title: Passkeys, liens magiques et MFA TOTP
description: Passkeys FIDO2/WebAuthn sans mot de passe, liens magiques liés au même navigateur, MFA par application RFC 6238 et portail de sécurité utilisateur hébergé /account/security
slug: /access/passkeys-magic-links-mfa
---

# Passkeys, liens magiques et MFA TOTP

SmartAccess étend l'authentification sans mot de passe au-delà de l'OTP e-mail/téléphone et de la vivacité faciale biométrique grâce à trois méthodes conformes aux standards et à un portail de sécurité libre-service hébergé :

1. **Passkeys FIDO2 / WebAuthn** (`amr: ["hwk", "uv"]`, `acr: "aal2"`)
2. **Liens magiques authentiques (Magic Links)** (`amr: ["ema", "mlk"]`, jetons cryptographiques à usage unique avec liaison optionnelle au même navigateur)
3. **MFA par application TOTP RFC 6238** (`amr: [..., "otp"]`, `acr: "aal2"`, plus 10 codes de récupération à usage unique)
4. **Portail de sécurité utilisateur hébergé** (`https://access.verifik.co/account/security`) pour la gestion autonome des sessions, Passkeys et MFA TOTP

---

## 1. Passkeys FIDO2 / WebAuthn

Activez `loginSettings.allowPasskeys: true` sur votre `ProjectFlow` SmartAccess afin de permettre aux utilisateurs finaux d'enregistrer et d'utiliser des authenticateurs de plateforme (Face ID, Touch ID, Windows Hello, Android Passkeys) ou des clés de sécurité externes.

### Endpoints

Les endpoints protégés d'enregistrement et de gestion de Passkeys (`register/{options,verify}`, `GET`, `PATCH`, `DELETE`) sont montés à la fois sous `/v3/passkeys/*` et `/v3/auth/passkeys/*`. Les routes publiques d'assertion (`authenticate/{options,verify}`) sont montées sous `/v3/passkeys/*` :

| Endpoint | Méthode | Authentification | Objectif |
| --- | --- | --- | --- |
| `/v3/passkeys/register/options` · `/v3/auth/passkeys/register/options` | `POST` | JWT utilisateur final | Génère les options d'enregistrement WebAuthn (`PublicKeyCredentialCreationOptions`) et un `challengeId` à usage unique ; lie `stepUpProof` / `x-step-up-proof` lorsque le Step-Up `account.passkey.register` est requis |
| `/v3/passkeys/register/verify` · `/v3/auth/passkeys/register/verify` | `POST` | JWT utilisateur final | Vérifie l'attestation, valide le `stepUpProof` / `x-step-up-proof` à usage unique lié et stocke la clé publique d'authentification, l'`aaguid` et le compteur de signatures sur `AuthUser` |
| `/v3/passkeys/authenticate/options` | `POST` | Public (ou JWT utilisateur final pour step-up) | Génère les options d'assertion WebAuthn (`projectId`, indice optionnel `email`/`phone` ou `allowCredentials` restreint à l'utilisateur pour les sessions actives valides ; les jetons bearer invalides, révoqués, d'un autre projet, `mfaPending` ou `stepUpPending` sont ignorés et basculent en sécurité vers la connexion anonyme découvrable) |
| `/v3/passkeys/authenticate/verify` | `POST` | Public | Vérifie l'assertion WebAuthn, contrôle le compteur anti-clonage et émet un JWT de session `acr: "aal2"` |
| `/v3/passkeys` · `/v3/auth/passkeys` | `GET` | JWT utilisateur final ou opérateur | Liste les Passkeys enregistrés avec `{ rpId, userId, credentials }` (`userId` et `credentialId` au format Base64URL sans remplissage) |
| `/v3/passkeys/:id` · `/v3/auth/passkeys/:id` | `PATCH` | JWT utilisateur final ou opérateur | Renomme un Passkey (`{ "deviceName": "..." }` ou `{ "nickname": "..." }`, `1`–`120` caractères) |
| `/v3/passkeys/:id` · `/v3/auth/passkeys/:id` | `DELETE` | JWT utilisateur final ou opérateur | Révoque un identifiant Passkey (`403:step_up_required` avec `action_type: "account.passkey.delete"`, `409:last_factor_cannot_be_removed`, `401:session_invalid`) |

### Exemple de flux de connexion

```http
POST https://api.verifik.co/v3/passkeys/authenticate/options
Content-Type: application/json
```

```json
{
  "projectId": "YOUR_PROJECT_ID",
  "email": "alex@example.com"
}
```

Transmettez le champ `data.options` renvoyé (en utilisant toujours le `options.rpId` fourni par le serveur) à `navigator.credentials.get(...)`, puis envoyez l'assertion à `/v3/passkeys/authenticate/verify` :

```json
{
  "challengeId": "RETURNED_CHALLENGE_ID",
  "projectId": "YOUR_PROJECT_ID",
  "credential": { "...": "WebAuthn AuthenticationResponseJSON" }
}
```

- **Repli anonyme sécurisé sur `authenticate/options` :** Si `POST /v3/passkeys/authenticate/options` reçoit un jeton `Authorization: Bearer` invalide, expiré, révoqué, d'un autre projet, `mfaPending` ou `stepUpPending`, l'endpoint ignore le jeton et bascule en sécurité vers des options anonymes de connexion découvrable au lieu d'échouer ou d'exposer les identifiants de l'utilisateur.
- **Gardes Step-Up Passkeys en libre-service :** L'enregistrement ou la suppression d'un Passkey peut renvoyer **`403` (`step_up_required`)** avec `action_type` (`account.passkey.register` ou `account.passkey.delete`). Créez un défi libre-service via `POST /v3/auth/step-up/self`, complétez-le et transmettez la preuve dans `x-step-up-proof` ou `stepUpProof`. Pour l'enregistrement, `register/options` et `register/verify` lient le même `stepUpProof` à usage unique entre les deux appels (`409:step_up_proof_replayed` en cas de réutilisation). La suppression du dernier facteur restant renvoie `409:last_factor_cannot_be_removed`, et les sessions invalides ou révoquées renvoient `401:session_invalid`.

### Liste libre-service et réponse de renommage

`GET /v3/auth/passkeys` renvoie `{ data: { rpId, userId, credentials }, rpId, userId, credentials, total, limit, page, pages }` (tandis que `GET /v3/passkeys` conserve `data` comme tableau d'identifiants aux côtés des champs racine `rpId`, `userId` et `credentials`). Les octets bruts `publicKey` ne sont jamais exposés ; les enregistrements assainis incluent :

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

- `userId` et chaque `credentials[].credentialId` sont des chaînes **Base64URL sans remplissage** validées (`^[A-Za-z0-9_-]+$`), prêtes pour la synchronisation des gestionnaires de mots de passe via `PublicKeyCredential.signalAllAcceptedCredentials({ rpId, userId, allAcceptedCredentialIds })`.
- Renommez via `PATCH https://api.verifik.co/v3/auth/passkeys/:id` avec `{ "deviceName": "Work MacBook Pro" }` (ou `{ "nickname": "Work MacBook Pro" }`).

---

## 2. Liens magiques authentiques (Magic Links)

Activez `loginSettings.magicLink: true` sur votre `ProjectFlow` SmartAccess. Paramètres optionnels :

- `loginSettings.magicLinkTtlSeconds` : Expiration du jeton en secondes (`120`–`3600`, `600` par défaut).
- `loginSettings.magicLinkSameBrowser` : `true` par défaut. Lorsqu'il est activé, `/send` dépose un cookie signé `HttpOnly; SameSite=Lax` (`verifik_ml_bind`) afin que les liens ouverts dans un autre navigateur exigent confirmation ou échouent à la vérification inter-navigateurs.

### Envoyer un lien magique

```http
POST https://api.verifik.co/v3/auth/magic-link/send
Content-Type: application/json
```

```json
{
  "project": "YOUR_PROJECT_ID",
  "projectFlow": "YOUR_PROJECT_FLOW_ID",
  "email": "alex@example.com",
  "language": "fr"
}
```

- Génère un jeton aléatoire cryptographique de 256 bits et stocke **uniquement son empreinte SHA-256** dans MongoDB.
- Envoie un e-mail personnalisé pointant vers `https://access.verifik.co/magic-link/verify?token=<RAW_TOKEN>`.
- Applique un délai de carence entre renvois par e-mail (`429:magic_link_cooldown`) et les règles de liste blanche du projet.

### Inspecter et vérifier un lien magique

```http
POST https://api.verifik.co/v3/auth/magic-link/inspect
Content-Type: application/json
```

```json
{
  "token": "<RAW_TOKEN_FROM_URL>"
}
```

Renvoie l'identité visuelle du projet, l'e-mail masqué, l'expiration et `sameBrowserMatch` sans consommer le jeton (empêchant ainsi les analyseurs de liens d'e-mails d'invalider le lien par préchargement).

Lorsque l'utilisateur clique sur **Continuer** (ou lors de la vérification automatique dans le même navigateur) :

```http
POST https://api.verifik.co/v3/auth/magic-link/verify
Content-Type: application/json
```

```json
{
  "token": "<RAW_TOKEN_FROM_URL>"
}
```

Consomme atomiquement le jeton (usage unique ; toute réutilisation renvoie `409:magic_link_already_used`), crée ou met à jour l'`AuthUser` + `AuthSession` et renvoie `{ token, appLogin, authUser, redirectUrl }`.

---

## 3. MFA TOTP RFC 6238 et codes de récupération

Configurez l'application de la MFA par projet dans `ProjectFlow.loginSettings` :

| Champ | Valeurs | Description |
| --- | --- | --- |
| `loginSettings.mfaPolicy` | `"off"` (défaut), `"optional"`, `"required"` | Détermine si les connexions AAL1 (OTP e-mail, OTP téléphone, lien magique) proposent une configuration optionnelle ou exigent la vérification TOTP avant de débloquer l'accès OIDC / applicatif |
| `loginSettings.mfaIssuer` | Chaîne (max 64 caractères) | Libellé d'émetteur affiché dans Google Authenticator, 1Password, Authy ou Microsoft Authenticator (nom du projet par défaut) |

> **Application AAL2 :** Lorsque `mfaPolicy` vaut `"required"` ou que l'utilisateur a déjà activé le TOTP, les jetons de connexion AAL1 contiennent `mfaPending: true` (`mfaAction: "enroll" | "challenge"`). `/oauth2/authorize/complete` comme `/v2/auth/project-login` rejettent les jetons `mfaPending` avec **`403` (`mfa_required`)** tant que la vérification TOTP n'a pas élevé l'`AuthSession` à `acr: "aal2"`.

### Endpoints MFA utilisateur final

Toutes les routes MFA utilisateur exigent `Authorization: Bearer <END_USER_SESSION_JWT>` :

| Endpoint | Méthode | Corps | Description |
| --- | --- | --- | --- |
| `/v3/auth/mfa/status` | `GET` | — | Renvoie `{ mfaPolicy, mfaEnabled, mfaVerifiedInSession, requiresEnrollment, requiresChallenge, canOptionalEnroll, recoveryCodesRemaining, enrolledAt, lastUsedAt }` |
| `/v3/auth/mfa/totp/enroll` | `POST` | — | Génère un secret RFC 4648 Base32 de 20 octets (chiffré AES-256-GCM au repos) et une URI `otpauth://totp/...` pour le QR code |
| `/v3/auth/mfa/totp/confirm` | `POST` | `{ "code": "123456" }` | Vérifie le premier code à 6 chiffres, active TOTP, élève la session à `aal2`, renvoie un `token` rafraîchi et **10 codes de récupération à usage unique** (`XXXX-XXXX`, stockés hachés SHA-256) |
| `/v3/auth/mfa/totp/verify` | `POST` | `{ "code": "123456" }` ou `{ "code": "ABCD-EFGH" }` | Vérifie un code TOTP à 6 chiffres (fenêtre ±30 s, anti-rejeu atomique par pas) ou un code de récupération à usage unique ; renvoie le `token` élevé à `aal2` |
| `/v3/auth/mfa/recovery-codes/regenerate` | `POST` | `{ "code": "123456" }` | Remplace les codes de récupération existants par 10 nouveaux codes après vérification d'un code TOTP valide |
| `/v3/auth/mfa/totp/disable` | `POST` | `{ "code": "123456" }` | Désactive le TOTP pour l'utilisateur (rejeté avec `403:mfa_required_by_policy` si `mfaPolicy === "required"`) |

### Protection contre le verrouillage et le rejeu

- **Protection anti-rejeu :** Chaque créneau TOTP de 30 secondes vérifié est enregistré atomiquement (`lastUsedStep`) ; réutiliser le même code dans le même créneau renvoie **`403` (`totp_code_replayed`)**.
- **Verrouillage anti-force brute :** 5 codes invalides consécutifs verrouillent le facteur pendant 5 minutes et renvoient **`429` (`mfa_locked_out`)**.

### Réinitialisation MFA opérateur

Si un utilisateur perd à la fois son application d'authentification et ses codes de récupération, un opérateur autorisé de l'espace (`smartAccess:update`) peut réinitialiser son facteur MFA :

```http
DELETE https://api.verifik.co/v3/auth/users/:userId/mfa
Authorization: Bearer <OPERATOR_JWT>
```

Supprime les enregistrements `MfaFactor` de l'utilisateur, réinitialise `mfaEnabled: false` et émet un webhook signé `auth.mfa.reset`.

---

## 4. Portail de sécurité utilisateur hébergé (`/account/security`)

Redirigez les utilisateurs authentifiés vers `https://access.verifik.co/account/security?token=<END_USER_SESSION_JWT>` pour qu'ils puissent gérer leurs sessions actives, renommer ou révoquer leurs Passkeys (avec reconnaissance du fournisseur via `aaguid` et synchronisation des gestionnaires de mots de passe) et configurer leur MFA TOTP clé en main.

Consultez **[Portail de sécurité hébergé et API libre-service](/verifik-fr/access/security-portal)** pour les paramètres de requête, l'hygiène des jetons, l'isolation par frontière de jeton utilisateur, les gardes Step-Up libre-service (`POST /v3/auth/step-up/self`) et les détails de gestion.
