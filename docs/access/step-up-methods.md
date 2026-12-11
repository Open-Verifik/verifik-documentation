---
id: step-up-methods
title: Step-Up Verification Methods
description: Deep dive on all 5 SmartAccess Step-Up verification factors (passkey, totp, face_liveness, human_id, kyc), exact completion payloads, hosted /step-up/:challengeId UX, and error codes
slug: /access/step-up-methods
---

# Step-Up Verification Methods

Every [Step-Up challenge](/access/step-up-authentication) specifies `allowedMethods` (defaulting to `["passkey", "totp"]`) from **5 supported AAL2 verification factors**. All completion calls target:

```http
POST https://api.verifik.co/v3/auth/step-up/:challengeId/complete
Authorization: Bearer <END_USER_JWT>
Content-Type: application/json
```

Rate limit: `10` requests per `60` seconds per challenge + IP.

---

## Factor Overview

| Method | Factor | Resulting `amr` | Subject & Eligibility Rules |
| --- | --- | --- | --- |
| `passkey` | FIDO2 / WebAuthn Passkey | `["hwk", "uv"]` | Asserts an active `PasskeyCredential` belonging strictly to the signed-in `AuthUser` in the challenge project |
| `totp` | RFC 6238 Authenticator App or Recovery Code | `["otp"]` or `["rec"]` | Verifies a 6-digit TOTP code (±30s window, atomic step anti-replay) or an 8-character single-use recovery code |
| `face_liveness` | Passive Face Liveness + 1:1 Comparison | `["bio", "face"]` | Runs live anti-spoofing liveness and 1:1 comparison against the caller's enrolled face reference (fails closed if none enrolled) |
| `human_id` | Zero-Knowledge HumanAuthn Proof | `["bio", "zkp"]` | Verifies an enrolled Zero-Knowledge HumanID proof + live selfie, HumanID proof string/QR + live selfie, or fresh `biometricValidationId` (`<= 15` min) with tenant/subject checks and atomic replay protection |
| `kyc` | Verified Government KYC | `["kyc", "idv"]` | Confirms a fresh (`<= 15` min) `COMPLETED` onboarding `AppRegistration` with an `ACTIVE` non-superseded `DocumentValidation` (or explicit manual KYC approval) scoped to the same user and project, with single-use anti-replay |

---

## 1. `passkey` (WebAuthn Assertion)

First request user-scoped assertion options so `allowCredentials` is strictly constrained to the signed-in user:

```http
POST https://api.verifik.co/v3/auth/step-up/:challengeId/passkey/options
Authorization: Bearer <END_USER_JWT>
Content-Type: application/json
```

Pass the returned `data.options` (always using the server-returned `options.rpId` and `options.allowCredentials`) to `navigator.credentials.get(...)`, then submit:

```json
{
  "method": "passkey",
  "passkeyChallengeId": "RETURNED_PASSKEY_CHALLENGE_ID",
  "credential": { "...": "WebAuthn AuthenticationResponseJSON" }
}
```

- On `404` assertion errors, the hosted UI calls `PublicKeyCredential.signalUnknownCredential({ rpId: serverRpId, credentialId })` inside a `try/catch` so browsers clean up deleted credentials.

---

## 2. `totp` (6-Digit TOTP or 8-Char Recovery Code)

```json
{
  "method": "totp",
  "code": "123456"
}
```

- Accepts a 6-digit TOTP code (`amr: ["otp"]`) or an 8-character single-use recovery code (`amr: ["rec"]`, e.g., `ABCD-EFGH`).
- Reusing a TOTP code within the same 30-second window returns `403:totp_code_replayed`; 5 consecutive failures trigger a 5-minute lockout (`429:mfa_locked_out`).

---

## 3. `face_liveness` (Live Selfie + 1:1 Face Match)

```json
{
  "method": "face_liveness",
  "image": "data:image/jpeg;base64,/9j/4AAQ..."
}
```

*(Also accepts `faceBase64` or `selfie`.)*

- Performs passive liveness PAD and 1:1 facial comparison against the caller's enrolled face reference (resolved from the user's `Person`, `AppRegistration`, or `BiometricValidation` records within the project or linked onboarding projects).
- Fails closed with `403:face_not_enrolled` if no enrolled reference exists, `403:liveness_failed` on presentation attack detection, or `403:face_mismatch` if similarity is below threshold.

---

## 4. `human_id` (Zero-Knowledge HumanAuthn)

Submit any of the three verified HumanID proof modes:

### Mode A: Enrolled HumanID + Live Selfie

Uses the caller's encrypted HumanID proof already linked to their `AuthUser` / `AppRegistration`:

```json
{
  "method": "human_id",
  "image": "data:image/jpeg;base64,/9j/4AAQ...",
  "os": "DESKTOP"
}
```

### Mode B: HumanID Proof String or QR Image + Live Selfie

```json
{
  "method": "human_id",
  "humanIdToken": "<HUMAN_ID_PROOF_STRING>",
  "image": "data:image/jpeg;base64,/9j/4AAQ...",
  "os": "DESKTOP"
}
```

Or supply `"qrImageBase64": "data:image/png;base64,..."` to decode the HumanID proof QR image server-side alongside a live selfie.

> **Biometric Selfie Required:** Submitting a bare `humanIdToken` without a live selfie (`image`, `faceBase64`, or `selfie`) is rejected fail-closed with **`400` (`humanid_proof_requires_biometric`)**.

### Mode C: Fresh `BiometricValidation` ID (`<= 15` minutes)

```json
{
  "method": "human_id",
  "biometricValidationId": "BIOMETRIC_VALIDATION_ID"
}
```

All `human_id` modes enforce tenant/project scope, subject matching, 15-minute proof freshness, and atomic single-use replay prevention (returning `409:step_up_proof_replayed` on reuse).

---

## 5. `kyc` (Verified Government KYC)

```json
{
  "method": "kyc",
  "documentNumber": "10000001",
  "appRegistrationId": "OPTIONAL_APP_REGISTRATION_ID",
  "documentValidationId": "OPTIONAL_DOCUMENT_VALIDATION_ID"
}
```

- All fields besides `"method": "kyc"` are optional.
- When omitted, Verifik locates the caller's latest `COMPLETED` `AppRegistration` with an `ACTIVE` non-superseded `DocumentValidation` (or explicit manual KYC completion approval) in the project or linked onboarding projects.
- **15-Minute Freshness & KYC-Only Biometrics:** The underlying KYC validation must be completed within the last **15 minutes** (older records fail with `410:kyc_proof_expired`), and only KYC-linked biometric validation types (`validation`, `onboarding`, `oneTimeLink`) are accepted—standalone `login` biometrics do not satisfy `kyc`.
- **Single-Use Anti-Replay:** Each KYC proof can satisfy at most one Step-Up challenge; reusing the same KYC record returns `409:step_up_proof_replayed`.
- Passing `documentNumber` enforces an exact case-insensitive match against the verified `DocumentValidation` (`403:kyc_document_mismatch` on mismatch).
- **Demo Mode (`project.demoMode`):** When `project.demoMode` is enabled in production, challenges and proofs carry `sandbox: true` and skip live face-match and KYC-freshness checks. Production backends must enforce `sandbox !== true`.

---

## Completion Response (`200 OK`)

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

`sandbox: true | false` is returned on `complete`, `inspect`, `getChallenge` (`GET /v3/auth/step-up/:id`), `verify`, and `auth.step_up_completed` webhooks (`sandbox: true` when `project.demoMode` is active).

---

## Hosted `/step-up/:challengeId` UX

Redirect users directly to `challengeUrl`:

```text
https://access.verifik.co/step-up/<CHALLENGE_ID>?token=<END_USER_JWT>
```

- **Token Hygiene:** Captures `?token=` on load and strips it immediately via `history.replaceState` (or falls back to `localStorage.getItem("accessToken")`).
- **Accessible Method Switcher:** Renders all `allowedMethods` in a keyboard-accessible `role="tablist"` with non-color `border-block-end` indicators, light/dark WCAG AA contrast, and `availableForUser` factor eligibility hints.
- **In-Page Camera, WebAuthn & QR:** Built-in WebRTC camera capture (`facingMode: "user"`) with oval framing guide and file upload fallback for `face_liveness` / `human_id`, `AbortController`-managed WebAuthn for `passkey`, and client-side QR decoding (`zxing-wasm`) for `human_id`.
- **Redirect / `postMessage`:** When `returnUrl` is set, redirects to `<returnUrl>?step_up_proof=<ES256_PROOF_JWT>&challenge_id=<CHALLENGE_ID>` (or posts back to popup openers using `@verifik/access` `launchStepUp`).

---

## Error Codes Reference

| HTTP | Code | Cause |
| --- | --- | --- |
| `400` | `invalid_return_url` | `returnUrl` is not HTTPS (or localhost) or its origin is not in `redirectUrl` / `oauth.redirectUris` |
| `400` | `missing_face_image` / `invalid_face_image` | Missing or malformed base64 selfie for `face_liveness` or `human_id` |
| `400` | `missing_human_id_proof` | No enrolled HumanID proof, `humanIdToken`, `qrImageBase64`, or `biometricValidationId` provided |
| `400` | `humanid_proof_requires_biometric` | `humanIdToken` submitted without a live selfie (`image`, `faceBase64`, or `selfie`) |
| `401` | `end_user_session_required` / `session_invalid` | Missing, expired, or revoked end-user `AuthSession` JWT |
| `403` | `step_up_subject_mismatch` / `step_up_tenant_mismatch` | Caller user or proof record belongs to a different `AuthUser`, project, or client |
| `403` | `step_up_method_not_allowed` | Submitted `method` is not in the challenge's `allowedMethods` |
| `403` | `invalid_totp_code` / `totp_code_replayed` / `invalid_recovery_code` | Invalid or already-used TOTP / recovery code |
| `403` | `face_not_enrolled` / `liveness_failed` / `face_mismatch` | User lacks an enrolled face reference, failed liveness PAD, or failed 1:1 face comparison |
| `403` | `human_id_not_verified` / `human_id_not_validated` | HumanID proof decryption failed or linked `BiometricValidation` is not validated |
| `403` | `kyc_not_completed` / `kyc_not_validated` / `kyc_document_mismatch` | User has no `COMPLETED` `AppRegistration` with an `ACTIVE` `DocumentValidation` (or manual approval), or `documentNumber` does not match |
| `403` | `step_up_action_hash_mismatch` / `step_up_action_mismatch` | Proof token was minted for a different action type or modified `actionMetadata` |
| `404` | `step_up_not_found` / `mfa_not_enrolled` / `kyc_record_not_found` | Challenge, TOTP factor, or KYC record does not exist |
| `409` | `step_up_already_completed` / `step_up_proof_replayed` | Challenge already completed or single-use `biometricValidationId` / KYC proof replayed |
| `410` | `step_up_expired` / `human_id_proof_expired` / `kyc_proof_expired` | Challenge TTL elapsed, or HumanID / KYC proof is older than 15 minutes |
| `429` | `mfa_locked_out` | 5 consecutive failed TOTP attempts triggered a 5-minute lockout |

---

## Related Guides

- [GA Step-Up Authentication API](/access/step-up-authentication)
- [Console Setup Wizard & Playground](/access/console-setup-and-playground)
- [SmartAccess SDKs (`@verifik/access*`)](/access/sdks)
