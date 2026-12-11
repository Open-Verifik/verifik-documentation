---
id: step-up-methods
title: Méthodes de vérification Step-Up
description: Détail complet des 5 facteurs de vérification SmartAccess Step-Up (passkey, totp, face_liveness, human_id, kyc), charges utiles exactes, UX hébergée /step-up/:challengeId et codes d'erreur
slug: /access/step-up-methods
---

# Méthodes de vérification Step-Up

Chaque [défi Step-Up](/verifik-fr/access/step-up-authentication) spécifie `allowedMethods` (`["passkey", "totp"]` par défaut) parmi **5 facteurs de vérification AAL2 pris en charge**. Tous les appels de finalisation ciblent :

```http
POST https://api.verifik.co/v3/auth/step-up/:challengeId/complete
Authorization: Bearer <END_USER_JWT>
Content-Type: application/json
```

Limite de débit : `10` requêtes par `60` secondes par défi + IP.

---

## Vue d'ensemble des facteurs

| Méthode | Facteur | `amr` résultant | Règles de sujet et d'éligibilité |
| --- | --- | --- | --- |
| `passkey` | Passkey FIDO2 / WebAuthn | `["hwk", "uv"]` | Vérifie un `PasskeyCredential` actif appartenant strictement à l'`AuthUser` connecté dans le projet du défi |
| `totp` | Application RFC 6238 ou code de récupération | `["otp"]` ou `["rec"]` | Vérifie un code TOTP à 6 chiffres (fenêtre ±30 s, anti-rejeu atomique par pas) ou un code de récupération à usage unique de 8 caractères |
| `face_liveness` | Vivacité faciale passive + comparaison 1:1 | `["bio", "face"]` | Exécute un contrôle PAD de vivacité en direct et une comparaison 1:1 avec le visage inscrit de l'appelant (échoue si aucun visage n'est inscrit) |
| `human_id` | Preuve Zero-Knowledge HumanAuthn | `["bio", "zkp"]` | Vérifie une preuve HumanID à divulgation nulle inscrite + selfie en direct, une chaîne/QR de preuve HumanID + selfie en direct ou un `biometricValidationId` récent (`<= 15` min) avec contrôle tenant/sujet et protection anti-rejeu atomique |
| `kyc` | KYC gouvernemental vérifié | `["kyc", "idv"]` | Confirme un `AppRegistration` d'onboarding récent (`<= 15` min) `COMPLETED` avec une `DocumentValidation` `ACTIVE` non remplacée (ou validation manuelle KYC explicite) liée au même utilisateur et projet, avec protection à usage unique |

---

## 1. `passkey` (Assertion WebAuthn)

Demandez d'abord des options d'assertion restreintes à l'utilisateur afin que `allowCredentials` soit limité à l'utilisateur connecté :

```http
POST https://api.verifik.co/v3/auth/step-up/:challengeId/passkey/options
Authorization: Bearer <END_USER_JWT>
Content-Type: application/json
```

Transmettez `data.options` renvoyé (en utilisant toujours `options.rpId` et `options.allowCredentials` fournis par le serveur) à `navigator.credentials.get(...)`, puis envoyez :

```json
{
  "method": "passkey",
  "passkeyChallengeId": "RETURNED_PASSKEY_CHALLENGE_ID",
  "credential": { "...": "WebAuthn AuthenticationResponseJSON" }
}
```

- En cas d'erreur d'assertion `404`, l'interface hébergée appelle `PublicKeyCredential.signalUnknownCredential({ rpId: serverRpId, credentialId })` dans un bloc `try/catch` afin que les navigateurs suppriment les identifiants révoqués.

---

## 2. `totp` (TOTP 6 chiffres ou code de récupération 8 caractères)

```json
{
  "method": "totp",
  "code": "123456"
}
```

- Accepte un code TOTP à 6 chiffres (`amr: ["otp"]`) ou un code de récupération à usage unique de 8 caractères (`amr: ["rec"]`, par ex. `ABCD-EFGH`).
- Réutiliser un code TOTP dans la même fenêtre de 30 secondes renvoie `403:totp_code_replayed` ; 5 échecs consécutifs déclenchent un verrouillage de 5 minutes (`429:mfa_locked_out`).

---

## 3. `face_liveness` (Selfie en direct + correspondance faciale 1:1)

```json
{
  "method": "face_liveness",
  "image": "data:image/jpeg;base64,/9j/4AAQ..."
}
```

*(Accepte également `faceBase64` ou `selfie`.)*

- Effectue une détection passive de vivacité (PAD) et une comparaison faciale 1:1 avec la référence faciale inscrite de l'appelant (résolue depuis ses enregistrements `Person`, `AppRegistration` ou `BiometricValidation` dans le projet ou les projets d'onboarding liés).
- Échoue par sécurité avec `403:face_not_enrolled` s'il n'existe aucune référence inscrite, `403:liveness_failed` en cas de détection d'attaque par présentation, ou `403:face_mismatch` si la similarité est inférieure au seuil.

---

## 4. `human_id` (HumanAuthn Zero-Knowledge)

Soumettez l'un des trois modes de preuve HumanID vérifiés :

### Mode A : HumanID inscrit + selfie en direct

Utilise la preuve HumanID chiffrée de l'appelant déjà liée à son `AuthUser` / `AppRegistration` :

```json
{
  "method": "human_id",
  "image": "data:image/jpeg;base64,/9j/4AAQ...",
  "os": "DESKTOP"
}
```

### Mode B : Chaîne ou image QR de preuve HumanID + selfie en direct

```json
{
  "method": "human_id",
  "humanIdToken": "<HUMAN_ID_PROOF_STRING>",
  "image": "data:image/jpeg;base64,/9j/4AAQ...",
  "os": "DESKTOP"
}
```

Ou fournissez `"qrImageBase64": "data:image/png;base64,..."` pour décoder l'image QR de preuve HumanID côté serveur avec un selfie en direct.

> **Selfie biométrique obligatoire :** L'envoi d'un `humanIdToken` sans selfie en direct (`image`, `faceBase64` ou `selfie`) est rejeté par sécurité avec **`400` (`humanid_proof_requires_biometric`)**.

### Mode C : ID `BiometricValidation` récent (`<= 15` minutes)

```json
{
  "method": "human_id",
  "biometricValidationId": "BIOMETRIC_VALIDATION_ID"
}
```

Tous les modes `human_id` imposent le cloisonnement tenant/projet, la correspondance du sujet, une fraîcheur de preuve de 15 minutes et une protection atomique anti-rejeu à usage unique (renvoyant `409:step_up_proof_replayed` en cas de réutilisation).

---

## 5. `kyc` (KYC gouvernemental vérifié)

```json
{
  "method": "kyc",
  "documentNumber": "10000001",
  "appRegistrationId": "OPTIONAL_APP_REGISTRATION_ID",
  "documentValidationId": "OPTIONAL_DOCUMENT_VALIDATION_ID"
}
```

- Tous les champs hormis `"method": "kyc"` sont optionnels.
- Lorsqu'ils sont omis, Verifik recherche le dernier `AppRegistration` `COMPLETED` de l'appelant associé à une `DocumentValidation` `ACTIVE` non remplacée (ou à une approbation manuelle explicite du KYC) dans le projet ou les projets d'onboarding liés.
- **Fenêtre de fraîcheur de 15 minutes et biométrie dédiée au KYC :** La validation KYC sous-jacente doit avoir été complétée au cours des **15 dernières minutes** (les dossiers plus anciens échouent avec `410:kyc_proof_expired`), et seuls les types de validation biométrique liés au KYC (`validation`, `onboarding`, `oneTimeLink`) sont acceptés — les biométries autonomes de `login` ne satisfont pas `kyc`.
- **Anti-rejeu à usage unique :** Chaque preuve KYC ne peut valider qu'un seul défi Step-Up ; réutiliser le même dossier KYC renvoie `409:step_up_proof_replayed`.
- Fournir `documentNumber` impose une correspondance exacte (insensible à la casse) avec la `DocumentValidation` vérifiée (`403:kyc_document_mismatch` en cas d'écart).
- **Mode Démo (`project.demoMode`) :** Lorsque `project.demoMode` est activé en production, les défis et preuves incluent `sandbox: true` et ignorent la correspondance faciale en direct ainsi que la fraîcheur KYC. Les backends de production doivent imposer `sandbox !== true`.

---

## Réponse de finalisation (`200 OK`)

```json
{
  "data": {
    "completed": true,
    "challengeId": "stpu_4f9b0c2e8a1d7c6b5e4a3f21",
    "verifiedMethod": "face_liveness",
    "actionType": "wire_transfer",
    "actionHash": "a7c1...",
    "amr": ["bio", "face"],
    "acr": "aal2",
    "sandbox": false,
    "proofToken": "<ES256_PROOF_JWT>",
    "returnUrl": "https://your-app.example.com/smart-access-callback",
    "expiresAt": "2026-12-10T20:06:00.000Z"
  }
}
```

`sandbox: true | false` est renvoyé sur `complete`, `inspect`, `getChallenge` (`GET /v3/auth/step-up/:id`), `verify` et les webhooks `auth.step_up_completed` (`sandbox: true` lorsque `project.demoMode` est actif).

---

## UX hébergée `/step-up/:challengeId`

Redirigez directement les utilisateurs vers `challengeUrl` :

```text
https://access.verifik.co/step-up/<CHALLENGE_ID>?token=<END_USER_JWT>
```

- **Hygiène des jetons :** Capture `?token=` au chargement et le supprime immédiatement via `history.replaceState` (ou se replie sur `localStorage.getItem("accessToken")`).
- **Sélecteur de méthodes accessible :** Affiche toutes les `allowedMethods` dans un `role="tablist"` navigable au clavier avec indicateurs `border-block-end` indépendants de la couleur, contraste WCAG AA clair/sombre et indications d'éligibilité `availableForUser`.
- **Caméra intégrée, WebAuthn et QR :** Capture caméra WebRTC intégrée (`facingMode: "user"`) avec guide ovale et import de fichier de secours pour `face_liveness` / `human_id`, WebAuthn piloté par `AbortController` pour `passkey` et décodage QR côté client (`zxing-wasm`) pour `human_id`.
- **Redirection / `postMessage` :** Lorsque `returnUrl` est défini, redirige vers `<returnUrl>?step_up_proof=<ES256_PROOF_JWT>&challenge_id=<CHALLENGE_ID>` (ou renvoie à la fenêtre ouvrante via `postMessage` avec `launchStepUp` de `@verifik/access`).

---

## Référence des codes d'erreur

| HTTP | Code | Cause |
| --- | --- | --- |
| `400` | `invalid_return_url` | `returnUrl` n'est pas en HTTPS (ou localhost) ou son origine ne figure pas dans `redirectUrl` / `oauth.redirectUris` |
| `400` | `missing_face_image` / `invalid_face_image` | Selfie base64 manquant ou malformé pour `face_liveness` ou `human_id` |
| `400` | `missing_human_id_proof` | Aucune preuve HumanID inscrite, `humanIdToken`, `qrImageBase64` ni `biometricValidationId` fourni |
| `400` | `humanid_proof_requires_biometric` | `humanIdToken` envoyé sans selfie en direct (`image`, `faceBase64` ou `selfie`) |
| `401` | `end_user_session_required` / `session_invalid` | JWT `AuthSession` utilisateur final manquant, expiré ou révoqué |
| `403` | `step_up_subject_mismatch` / `step_up_tenant_mismatch` | L'utilisateur appelant ou l'enregistrement de preuve appartient à un autre `AuthUser`, projet ou client |
| `403` | `step_up_method_not_allowed` | La `method` soumise ne figure pas dans `allowedMethods` du défi |
| `403` | `invalid_totp_code` / `totp_code_replayed` / `invalid_recovery_code` | Code TOTP ou code de récupération invalide ou déjà utilisé |
| `403` | `face_not_enrolled` / `liveness_failed` / `face_mismatch` | L'utilisateur n'a pas de visage inscrit, a échoué au contrôle PAD de vivacité ou à la comparaison faciale 1:1 |
| `403` | `human_id_not_verified` / `human_id_not_validated` | Le déchiffrement de la preuve HumanID a échoué ou la `BiometricValidation` liée n'est pas validée |
| `403` | `kyc_not_completed` / `kyc_not_validated` / `kyc_document_mismatch` | L'utilisateur n'a aucun `AppRegistration` `COMPLETED` avec `DocumentValidation` `ACTIVE` (ou approbation manuelle), ou `documentNumber` ne correspond pas |
| `403` | `step_up_action_hash_mismatch` / `step_up_action_mismatch` | Le jeton de preuve a été émis pour un autre type d'action ou des `actionMetadata` modifiées |
| `404` | `step_up_not_found` / `mfa_not_enrolled` / `kyc_record_not_found` | Le défi, le facteur TOTP ou le dossier KYC n'existe pas |
| `409` | `step_up_already_completed` / `step_up_proof_replayed` | Défi déjà complété ou `biometricValidationId` / preuve KYC à usage unique rejoué |
| `410` | `step_up_expired` / `human_id_proof_expired` / `kyc_proof_expired` | Délai TTL du défi expiré ou preuve HumanID / KYC vieille de plus de 15 minutes |
| `429` | `mfa_locked_out` | 5 tentatives TOTP erronées consécutives ont déclenché un verrouillage de 5 minutes |

---

## Guides connexes

- [API d'authentification Step-Up GA](/verifik-fr/access/step-up-authentication)
- [Assistant de configuration Console et Playground](/verifik-fr/access/console-setup-and-playground)
- [SDKs SmartAccess (`@verifik/access*`)](/verifik-fr/access/sdks)
