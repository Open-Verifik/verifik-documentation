---
id: passkeys-magic-links-mfa
title: Passkeys, Magic Links & TOTP MFA
description: Passwordless FIDO2/WebAuthn Passkeys, same-browser Magic Links, RFC 6238 Authenticator App MFA, and the hosted /account/security End-User Security Portal
slug: /access/passkeys-magic-links-mfa
---

# Passkeys, Magic Links & TOTP MFA

SmartAccess expands passwordless authentication beyond Email/Phone OTP and Biometric Face Liveness with three standards-based methods plus a hosted self-service security portal:

1. **FIDO2 / WebAuthn Passkeys** (`amr: ["hwk", "uv"]`, `acr: "aal2"`)
2. **Real Magic Links** (`amr: ["ema", "mlk"]`, single-use cryptographic tokens with optional same-browser binding)
3. **RFC 6238 TOTP Authenticator MFA** (`amr: [..., "otp"]`, `acr: "aal2"`, plus 10 single-use recovery codes)
4. **Hosted End-User Security Portal** (`https://access.verifik.co/account/security`) for self-service session, passkey, and TOTP MFA management

---

## 1. FIDO2 / WebAuthn Passkeys

Enable `loginSettings.allowPasskeys: true` on your SmartAccess `ProjectFlow` to let end users register and sign in with platform authenticators (Face ID, Touch ID, Windows Hello, Android Passkeys) or roaming security keys.

### Endpoints

Protected passkey registration and management endpoints (`register/{options,verify}`, `GET`, `PATCH`, `DELETE`) are mounted under both `/v3/passkeys/*` and `/v3/auth/passkeys/*`. Public assertion routes (`authenticate/{options,verify}`) are mounted under `/v3/passkeys/*`:

| Endpoint | Method | Auth | Purpose |
| --- | --- | --- | --- |
| `/v3/passkeys/register/options` · `/v3/auth/passkeys/register/options` | `POST` | End-user JWT | Generate WebAuthn registration options (`PublicKeyCredentialCreationOptions`) and a single-use `challengeId`; binds `stepUpProof` / `x-step-up-proof` when `account.passkey.register` Step-Up is required |
| `/v3/passkeys/register/verify` · `/v3/auth/passkeys/register/verify` | `POST` | End-user JWT | Verify attestation, validate the bound single-use `stepUpProof` / `x-step-up-proof`, and store credential public key, `aaguid`, & sign counter on the `AuthUser` |
| `/v3/passkeys/authenticate/options` | `POST` | Public (or End-user JWT for step-up) | Generate WebAuthn assertion options (`projectId`, optional `email`/`phone` hint, or user-constrained `allowCredentials` for valid active session tokens; invalid, revoked, cross-project, `mfaPending`, or `stepUpPending` bearer tokens are ignored and fall back safely to anonymous discoverable sign-in) |
| `/v3/passkeys/authenticate/verify` | `POST` | Public | Verify WebAuthn assertion, enforce sign-counter clone protection, and issue an `acr: "aal2"` session JWT |
| `/v3/passkeys` · `/v3/auth/passkeys` | `GET` | End-user or Operator JWT | List registered passkeys with `{ rpId, userId, credentials }` (`userId` and `credentialId` are unpadded Base64URL) |
| `/v3/passkeys/:id` · `/v3/auth/passkeys/:id` | `PATCH` | End-user or Operator JWT | Rename a passkey (`{ "deviceName": "..." }` or `{ "nickname": "..." }`, `1`–`120` characters) |
| `/v3/passkeys/:id` · `/v3/auth/passkeys/:id` | `DELETE` | End-user or Operator JWT | Revoke a passkey credential (`403:step_up_required` with `action_type: "account.passkey.delete"`, `409:last_factor_cannot_be_removed`, `401:session_invalid`) |

### Sign-In Flow Example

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

Pass the returned `data.options` (always using the server-provided `options.rpId`) to `navigator.credentials.get(...)`, then submit the assertion to `/v3/passkeys/authenticate/verify`:

```json
{
  "challengeId": "RETURNED_CHALLENGE_ID",
  "projectId": "YOUR_PROJECT_ID",
  "credential": { "...": "WebAuthn AuthenticationResponseJSON" }
}
```

- **Safe Anonymous Fallback on `authenticate/options`:** If `POST /v3/passkeys/authenticate/options` receives an invalid, expired, revoked, cross-project, `mfaPending`, or `stepUpPending` `Authorization: Bearer` token, the endpoint ignores the token and falls back safely to anonymous discoverable sign-in options instead of failing or leaking user-scoped credentials.
- **Self-Service Passkey Step-Up Guards:** Registering or deleting a passkey may return **`403` (`step_up_required`)** with `action_type` (`account.passkey.register` or `account.passkey.delete`). Create a self-service challenge via `POST /v3/auth/step-up/self`, complete it, and pass the proof in `x-step-up-proof` or `stepUpProof`. For registration, `register/options` and `register/verify` bind the same single-use `stepUpProof` across both calls (`409:step_up_proof_replayed` on reuse). Deleting the last remaining authentication factor returns `409:last_factor_cannot_be_removed`, and invalid/revoked sessions return `401:session_invalid`.

### Self-Service Passkey List & Rename Response

`GET /v3/auth/passkeys` returns `{ data: { rpId, userId, credentials }, rpId, userId, credentials, total, limit, page, pages }` (while `GET /v3/passkeys` preserves `data` as the credentials array alongside top-level `rpId`, `userId`, and `credentials`). Never expose raw `publicKey` bytes; sanitized credential records include:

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

- `userId` and every `credentials[].credentialId` are validated **unpadded Base64URL** strings (`^[A-Za-z0-9_-]+$`), ready for `PublicKeyCredential.signalAllAcceptedCredentials({ rpId, userId, allAcceptedCredentialIds })` password-manager synchronization.
- Rename via `PATCH https://api.verifik.co/v3/auth/passkeys/:id` with `{ "deviceName": "Work MacBook Pro" }` (or `{ "nickname": "Work MacBook Pro" }`).

---

## 2. Real Magic Links

Enable `loginSettings.magicLink: true` on your SmartAccess `ProjectFlow`. Optional settings:

- `loginSettings.magicLinkTtlSeconds`: Token expiry in seconds (`120`–`3600`, default `600`).
- `loginSettings.magicLinkSameBrowser`: Default `true`. When enabled, `/send` sets a signed `HttpOnly; SameSite=Lax` cookie (`verifik_ml_bind`) so links opened in a different browser require confirmation or fail cross-browser verification.

### Send Magic Link

```http
POST https://api.verifik.co/v3/auth/magic-link/send
Content-Type: application/json
```

```json
{
  "project": "YOUR_PROJECT_ID",
  "projectFlow": "YOUR_PROJECT_FLOW_ID",
  "email": "alex@example.com",
  "language": "en"
}
```

- Generates a 256-bit cryptographically random token and stores **only its SHA-256 hash** in MongoDB.
- Sends a branded email linking to `https://access.verifik.co/magic-link/verify?token=<RAW_TOKEN>`.
- Enforces per-email resend cooldown (`429:magic_link_cooldown`) and project whitelist rules.

### Inspect & Verify Magic Link

```http
POST https://api.verifik.co/v3/auth/magic-link/inspect
Content-Type: application/json
```

```json
{
  "token": "<RAW_TOKEN_FROM_URL>"
}
```

Returns project branding, masked email, expiration, and `sameBrowserMatch` without consuming the token (so email security scanners prefetching the URL do not burn the link).

When the user clicks **Continue** (or auto-verifies in the same browser):

```http
POST https://api.verifik.co/v3/auth/magic-link/verify
Content-Type: application/json
```

```json
{
  "token": "<RAW_TOKEN_FROM_URL>"
}
```

Atomically consumes the token (single-use; replay returns `409:magic_link_already_used`), creates/updates the `AuthUser` + `AuthSession`, and returns `{ token, appLogin, authUser, redirectUrl }`.

---

## 3. RFC 6238 TOTP Authenticator MFA & Recovery Codes

Configure per-project MFA enforcement in `ProjectFlow.loginSettings`:

| Field | Values | Description |
| --- | --- | --- |
| `loginSettings.mfaPolicy` | `"off"` (default), `"optional"`, `"required"` | Controls whether AAL1 logins (Email OTP, Phone OTP, Magic Link) prompt for optional setup or require TOTP verification before unlocking OIDC / app access |
| `loginSettings.mfaIssuer` | String (max 64 chars) | Issuer label shown in Google Authenticator, 1Password, Authy, or Microsoft Authenticator (defaults to project name) |

> **AAL2 Enforcement:** When `mfaPolicy` is `"required"` or the user already has TOTP enrolled, AAL1 login tokens include `mfaPending: true` (`mfaAction: "enroll" | "challenge"`). Both `/oauth2/authorize/complete` and `/v2/auth/project-login` reject `mfaPending` tokens with **`403` (`mfa_required`)** until TOTP verification upgrades the `AuthSession` to `acr: "aal2"`.

### End-User MFA Endpoints

All end-user MFA routes require `Authorization: Bearer <END_USER_SESSION_JWT>`:

| Endpoint | Method | Body | Description |
| --- | --- | --- | --- |
| `/v3/auth/mfa/status` | `GET` | — | Returns `{ mfaPolicy, mfaEnabled, mfaVerifiedInSession, requiresEnrollment, requiresChallenge, canOptionalEnroll, recoveryCodesRemaining, enrolledAt, lastUsedAt }` |
| `/v3/auth/mfa/totp/enroll` | `POST` | — | Generates a 20-byte RFC 4648 Base32 secret (encrypted with AES-256-GCM at rest) and `otpauth://totp/...` URI for QR rendering |
| `/v3/auth/mfa/totp/confirm` | `POST` | `{ "code": "123456" }` | Verifies the first 6-digit code, activates TOTP, upgrades the session to `aal2`, returns a refreshed `token` and **10 one-time recovery codes** (`XXXX-XXXX`, stored SHA-256 hashed) |
| `/v3/auth/mfa/totp/verify` | `POST` | `{ "code": "123456" }` or `{ "code": "ABCD-EFGH" }` | Verifies a 6-digit TOTP code (±30s window, atomic step anti-replay) or a single-use recovery code; returns upgraded `aal2` `token` |
| `/v3/auth/mfa/recovery-codes/regenerate` | `POST` | `{ "code": "123456" }` | Replaces existing recovery codes with 10 fresh codes after verifying a current TOTP code |
| `/v3/auth/mfa/totp/disable` | `POST` | `{ "code": "123456" }` | Disables TOTP for the user (rejected with `403:mfa_required_by_policy` when `mfaPolicy === "required"`) |

### Lockout & Replay Protection

- **Replay protection:** Every verified 30-second TOTP time step is atomically recorded (`lastUsedStep`); reusing the same code within the step returns **`403` (`totp_code_replayed`)**.
- **Brute-force lockout:** 5 consecutive invalid codes lock the factor for 5 minutes and return **`429` (`mfa_locked_out`)**.

### Operator MFA Reset

If a user loses both their authenticator device and recovery codes, an authorized workspace operator (`smartAccess:update`) can reset their MFA factor:

```http
DELETE https://api.verifik.co/v3/auth/users/:userId/mfa
Authorization: Bearer <OPERATOR_JWT>
```

Deletes the user's `MfaFactor` records, clears `mfaEnabled: false`, and emits an `auth.mfa.reset` signed webhook.

---

## 4. Hosted End-User Security Portal (`/account/security`)

Send authenticated users to `https://access.verifik.co/account/security?token=<END_USER_SESSION_JWT>` so they can manage active sessions, rename or revoke Passkeys (with `aaguid` provider recognition and password-manager sync), and enroll or manage TOTP MFA out of the box.

See **[Hosted Security Portal & Self-Service APIs](/access/security-portal)** for query parameters, token hygiene, end-user token boundary isolation, self-service Step-Up guards (`POST /v3/auth/step-up/self`), and management details.
