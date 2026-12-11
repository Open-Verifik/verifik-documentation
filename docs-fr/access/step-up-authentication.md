---
id: step-up-authentication
title: API d'authentification Step-Up GA
description: Protégez les actions sensibles (virements, paiements, changements de rôle) par des défis AAL2 à sécurité intégrée (fail-closed) sur 5 facteurs (Passkey, TOTP, vivacité faciale, HumanID, KYC officiel) et jetons de preuve JWKS ES256
slug: /access/step-up-authentication
---

# API d'authentification Step-Up GA

L'**API d'authentification Step-Up** permet à n'importe quel backend — même pour les applications n'utilisant pas SmartAccess pour la connexion principale — de protéger les actions sensibles (virements, validations de paiement, changement d'e-mail ou suppression de compte) derrière un **défi cryptographique à sécurité intégrée (fail-closed)** lié à la charge utile exacte de l'action.

---

## Fonctionnement du Step-Up lié à l'action

1. Votre backend appelle `POST /v3/auth/step-up` avec `actionType` et `actionMetadata` (par exemple `{ "amount": 2500, "currency": "USD", "beneficiary": "acct_99" }`).
2. Verifik calcule un **`actionHash`** SHA-256 déterministe sur le couple canonique `{ actionType, actionMetadata }` et renvoie un `challengeId` éphémère (`60`–`900` secondes, `300` par défaut) ainsi qu'une `challengeUrl` hébergée (`https://access.verifik.co/step-up/:challengeId`).
3. L'utilisateur final finalise la vérification sur l'interface hébergée (ou via votre propre client) à l'aide de l'un des **5 facteurs Step-Up pris en charge** : `passkey`, `totp`, `face_liveness`, `human_id` ou `kyc`.
4. Verifik fait passer atomiquement le défi de `pending` à `completed` (empêchant toute double émission concurrente et tout rejeu de preuve), génère un **JWT de preuve Step-Up ES256 valable 5 minutes** (`typ: "verifik.step_up+jwt"`, signé avec la clé tournante publiée sur `/.well-known/jwks.json`) et émet un webhook signé **`auth.step_up_completed`**.
5. Si une `returnUrl` validée a été configurée, l'interface hébergée redirige vers `<returnUrl>?step_up_proof=<JWT>&challenge_id=<CHALLENGE_ID>`. Votre backend vérifie `proofToken` hors ligne via JWKS ou via `POST /v3/auth/step-up/verify` — confirmant la signature cryptographique, `expectedSub` et la correspondance exacte de `action_hash` avec la transaction en cours.

---

## Endpoints

| Endpoint | Méthode | Auth | Objectif |
| --- | --- | --- | --- |
| `/v3/auth/step-up` | `POST` | JWT opérateur (`smartAccess:update`) | Crée un défi Step-Up lié à l'action |
| `/v3/auth/step-up/self` | `POST` | JWT utilisateur final | Crée un défi Step-Up en libre-service (`action_type` : `account.sessions.revoke_all`, `account.passkey.register`, `account.passkey.delete`) |
| `/v3/auth/step-up/:id` | `GET` | JWT opérateur (`smartAccess:read`) | Consulte le statut du défi (`pending`, `completed`, `expired`, `failed`), `verifiedMethod`, `amr` et `sandbox` |
| `/v3/auth/step-up/:id/inspect` | `GET` | JWT utilisateur final | Récupère l'habillage du défi, `allowedMethods`, l'éligibilité par facteur `availableForUser` et `sandbox` |
| `/v3/auth/step-up/:id/passkey/options` | `POST` | JWT utilisateur final | Génère les options d'assertion WebAuthn liées à l'utilisateur (`rpId` et `allowCredentials` restreint) pour le step-up par Passkey |
| `/v3/auth/step-up/:id/complete` | `POST` | JWT utilisateur final | Vérifie l'un des 5 facteurs autorisés et émet le `proofToken` ES256 (`10` req / `60s` par défi + IP) |
| `/v3/auth/step-up/verify` | `POST` | JWT opérateur (`smartAccess:read`) | Vérification côté serveur de `proofToken`, `expectedActionType`, `expectedActionMetadata` / `expectedActionHash`, `expectedSub` et `sandbox` |

---

## Méthodes Step-Up prises en charge (`allowedMethods`)

Chaque défi précise `allowedMethods` (`["passkey", "totp"]` par défaut) parmi les 5 méthodes prises en charge :

| Méthode | Facteur | `amr` résultant | Règles de vérification |
| --- | --- | --- | --- |
| `totp` | Application TOTP RFC 6238 ou code de récupération | `["otp"]` ou `["rec"]` | Vérifie un code TOTP à 6 chiffres (fenêtre ±30 s, anti-rejeu atomique par pas) ou un code de récupération à usage unique de 8 caractères |
| `passkey` | Passkey FIDO2 / WebAuthn | `["hwk", "uv"]` | Restreint strictement `allowCredentials` à l'`AuthUser` connecté et vérifie l'assertion liée à cet utilisateur |
| `face_liveness` | Vivacité faciale passive + comparaison 1:1 | `["bio", "face"]` | Exécute un contrôle anti-usurpation en direct et une comparaison faciale 1:1 avec la référence enrôlée de l'utilisateur (échoue si aucun visage n'est inscrit) |
| `human_id` | Preuve Zero-Knowledge HumanAuthn | `["bio", "zkp"]` | Vérifie une preuve HumanID à divulgation nulle inscrite + selfie en direct, une chaîne/QR de preuve HumanID + selfie en direct ou un `biometricValidationId` récent (`<= 15 min`) avec correspondance tenant, projet et sujet et anti-rejeu atomique |
| `kyc` | KYC gouvernemental vérifié | `["kyc", "idv"]` | Confirme un `AppRegistration` d'onboarding récent (`<= 15 min`) `COMPLETED` avec une `DocumentValidation` `ACTIVE` non remplacée (ou validation manuelle explicite) rattachée au même utilisateur et projet, avec anti-rejeu à usage unique (`409:step_up_proof_replayed`, `410:kyc_proof_expired`) |

---

## Flux API étape par étape

### 1. Créer un défi (backend opérateur)

```http
POST https://api.verifik.co/v3/auth/step-up
Authorization: Bearer <OPERATOR_JWT>
Content-Type: application/json
```

```json
{
  "projectId": "YOUR_PROJECT_ID",
  "projectFlowId": "YOUR_PROJECT_FLOW_ID",
  "authUserId": "AUTH_USER_ID",
  "actionType": "wire_transfer",
  "actionMetadata": {
    "amount": 2500,
    "currency": "USD",
    "beneficiary": "acct_99"
  },
  "allowedMethods": ["passkey", "totp", "face_liveness", "human_id", "kyc"],
  "returnUrl": "https://your-app.example.com/smart-access-callback",
  "ttlSeconds": 300
}
```

- La liaison au sujet exige au moins l'un des champs `authUserId`, `externalUserId` ou `email`. Les défis non liés échouent par sécurité (`403:step_up_subject_mismatch`).
- S'il est fourni, `returnUrl` doit utiliser `https://` (ou `http://localhost` / `http://127.0.0.1` en développement local) et son origine doit correspondre à `integrations.redirectUrl` ou `oauth.redirectUris` du `ProjectFlow`.

**Réponse (`201 Created`) :**

```json
{
  "data": {
    "challengeId": "stpu_4f9b0c2e8a1d7c6b5e4a3f21",
    "status": "pending",
    "projectId": "YOUR_PROJECT_ID",
    "projectFlowId": "YOUR_PROJECT_FLOW_ID",
    "authUserId": "AUTH_USER_ID",
    "externalUserId": null,
    "actionType": "wire_transfer",
    "actionHash": "a7c1...",
    "allowedMethods": ["passkey", "totp", "face_liveness", "human_id", "kyc"],
    "returnUrl": "https://your-app.example.com/smart-access-callback",
    "expiresAt": "2026-12-10T20:05:00.000Z",
    "challengeUrl": "https://access.verifik.co/step-up/stpu_4f9b0c2e8a1d7c6b5e4a3f21"
  }
}
```

### 2. Inspecter le défi et les facteurs éligibles (utilisateur final)

```http
GET https://api.verifik.co/v3/auth/step-up/stpu_4f9b0c2e8a1d7c6b5e4a3f21/inspect
Authorization: Bearer <END_USER_JWT>
```

**Réponse (`200 OK`) :**

```json
{
  "data": {
    "challengeId": "stpu_4f9b0c2e8a1d7c6b5e4a3f21",
    "status": "pending",
    "projectId": "YOUR_PROJECT_ID",
    "projectFlowId": "YOUR_PROJECT_FLOW_ID",
    "projectName": "Acme Banking",
    "branding": {},
    "actionType": "wire_transfer",
    "actionHash": "a7c1...",
    "allowedMethods": ["passkey", "totp", "face_liveness", "human_id", "kyc"],
    "returnUrl": "https://your-app.example.com/smart-access-callback",
    "availableForUser": {
      "totp": true,
      "passkey": true,
      "face_liveness": true,
      "human_id": false,
      "kyc": true
    },
    "sandbox": false,
    "expiresAt": "2026-12-10T20:05:00.000Z"
  }
}
```

### 3. Finaliser le défi (5 facteurs)

Redirigez l'utilisateur vers la `challengeUrl` hébergée (`https://access.verifik.co/step-up/<CHALLENGE_ID>?token=<END_USER_JWT>`) ou appelez directement `POST /v3/auth/step-up/:challengeId/complete` via API ou [`@verifik/access`](/verifik-fr/access/sdks/core).

Les 5 méthodes de vérification (`passkey`, `totp`, `face_liveness`, `human_id`, `kyc`), leurs charges utiles exactes, le comportement de l'interface hébergée et les codes d'erreur sont détaillés dans **[Méthodes de vérification Step-Up](/verifik-fr/access/step-up-methods)**.

---

## Vérifier la preuve avant d'exécuter l'action

### Vérification API côté serveur

```http
POST https://api.verifik.co/v3/auth/step-up/verify
Authorization: Bearer <OPERATOR_JWT>
Content-Type: application/json
```

```json
{
  "proofToken": "<ES256_PROOF_JWT>",
  "expectedActionType": "wire_transfer",
  "expectedActionMetadata": {
    "amount": 2500,
    "currency": "USD",
    "beneficiary": "acct_99"
  },
  "expectedSub": "AUTH_USER_ID"
}
```

*(Vous pouvez aussi transmettre directement `expectedActionHash` à la place de `expectedActionMetadata`.)*

**Réponse (`200 OK`) :**

```json
{
  "data": {
    "valid": true,
    "challengeId": "stpu_4f9b0c2e8a1d7c6b5e4a3f21",
    "sub": "AUTH_USER_ID",
    "actionType": "wire_transfer",
    "actionHash": "a7c1...",
    "verifiedMethod": "face_liveness",
    "amr": ["bio", "face"],
    "acr": "aal2",
    "sandbox": false,
    "verifiedAt": "2026-12-10T20:01:00.000Z"
  }
}
```

> **Mode Sandbox / Démo (`sandbox: true | false`) :** `complete`, `inspect`, `getChallenge` (`GET /v3/auth/step-up/:id`), `verify` et les webhooks `auth.step_up_completed` indiquent `sandbox: true | false`. Lorsque `project.demoMode` est activé sur un projet de démonstration en production, les preuves Step-Up émettent `sandbox: true` et ignorent la correspondance faciale en direct et la fraîcheur KYC. Les backends de production doivent rejeter les preuves avec `sandbox === true` (`allowSandbox: false` par défaut dans `@verifik/access` et `@verifik/access-nextjs`).

Si un champ quelconque d'`actionMetadata` a été altéré (par exemple `amount` modifié de `2500` à `25000`), la vérification échoue par sécurité avec **`403` (`step_up_action_hash_mismatch`)**.

### Vérification hors ligne via JWKS ES256 (Node.js)

Utilisez [`verifyStepUpProofToken`](/verifik-fr/access/sdks/core) dans `@verifik/access` ou toute bibliothèque JOSE standard :

```js
import { createRemoteJWKSet, jwtVerify } from "jose";

const JWKS = createRemoteJWKSet(new URL("https://api.verifik.co/.well-known/jwks.json"));

export async function verifyStepUpProof(proofToken, projectId, expectedActionHash) {
  const { payload } = await jwtVerify(proofToken, JWKS, {
    issuer: "https://api.verifik.co",
    audience: projectId,
    algorithms: ["ES256"],
  });

  if (payload.typ !== "verifik.step_up+jwt" || payload.action_hash !== expectedActionHash) {
    throw new Error("Preuve step-up invalide ou non concordante");
  }
  if (payload.sandbox === true) {
    throw new Error("Les preuves step-up sandbox sont rejetées en production");
  }
  return payload;
}
```

---

## Guides connexes et tests Console

- **[Méthodes de vérification Step-Up](/verifik-fr/access/step-up-methods)** — Charges utiles détaillées pour `passkey`, `totp`, `face_liveness`, `human_id` et `kyc`, UX hébergée `/step-up/:challengeId` et codes d'erreur.
- **[Assistant de configuration Console et Playground](/verifik-fr/access/console-setup-and-playground)** — Testez la création de défis, l'inspection de preuve `/smart-access-callback` et `POST /v3/auth/step-up/verify` interactivement dans Project Detail → **Security**.
- **[SDKs SmartAccess (`@verifik/access*`)](/verifik-fr/access/sdks)** — Client `launchStepUp`, React `useStepUp()` / `<StepUpGuard>`, Next.js `requireStepUp()` et Angular `verifikStepUpGuard()`.
