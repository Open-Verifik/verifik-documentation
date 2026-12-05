---
id: passkeys-magic-links-mfa
title: Passkeys, Magic Links & TOTP MFA
description: Passwordless FIDO2/WebAuthn Passkeys, same-browser Magic Links, and RFC 6238 Authenticator App MFA with single-use recovery codes
slug: /access/passkeys-magic-links-mfa
---

# Passkeys, Magic Links & TOTP MFA

SmartAccess Phase 1 expands passwordless authentication beyond Email/Phone OTP and Biometric Face Liveness with three standards-based methods:

1. **FIDO2 / WebAuthn Passkeys** (`amr: ["hwk", "uv"]`, `acr: "aal2"`)
2. **Real Magic Links** (`amr: ["ema", "mlk"]`, single-use cryptographic tokens with optional same-browser binding)
3. **RFC 6238 TOTP Authenticator MFA** (`amr: [..., "otp"]`, `acr: "aal2"`, plus 10 single-use recovery codes)

---

## 1. FIDO2 / WebAuthn Passkeys

Enable `loginSettings.allowPasskeys: true` on your SmartAccess `ProjectFlow` to let end users register and sign in with platform authenticators (Face ID, Touch ID, Windows Hello, Android Passkeys) or roaming security keys.

### Endpoints

| Endpoint | Method | Auth | Purpose |
| --- | --- | --- | --- |
| `/v3/passkeys/register/options` | `POST` | End-user JWT | Generate WebAuthn registration options (`PublicKeyCredentialCreationOptions`) and a single-use `challengeId` |
| `/v3/passkeys/register/verify` | `POST` | End-user JWT | Verify attestation, store credential public key & sign counter on the `AuthUser` |
| `/v3/passkeys/authenticate/options` | `POST` | Public | Generate WebAuthn assertion options (`projectId`, optional `email`/`phone` hint or discoverable resident key) |
| `/v3/passkeys/authenticate/verify` | `POST` | Public | Verify WebAuthn assertion, enforce sign-counter clone protection, and issue an `acr: "aal2"` session JWT |
| `/v3/passkeys` | `GET` | End-user or Operator JWT | List registered passkeys (scoped to the user or tenant project) |
| `/v3/passkeys/:id` | `DELETE` | End-user or Operator JWT | Revoke a passkey credential |

### Sign-In Flow Example

```http
POST https://api.verifik.co/v3/passkeys/authenticate/options
Content-Type: application/json
```

```json
{
  "projectId": "YOUR_PROJECT_ID",
  "email": "user@example.com"
}
```

Pass the returned `data.options` to `navigator.credentials.get(...)` (or `@simplewebauthn/browser`), then submit the assertion to `/v3/passkeys/authenticate/verify`:

```json
{
  "challengeId": "RETURNED_CHALLENGE_ID",
  "projectId": "YOUR_PROJECT_ID",
  "credential": { "...": "WebAuthn AuthenticationResponseJSON" }
}
```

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
  "email": "user@example.com",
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
| `/v3/auth/mfa/status` | `GET` | — | Returns `{ mfaPolicy, enrolled, mfaPending, recoveryCodesRemaining, issuer }` |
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
