---
id: security-portal
title: Hosted Security Portal & Self-Service APIs
description: End-user self-service portal (/account/security) and APIs for AuthSessions, Passkeys (with AAGUID metadata & rename), TOTP MFA, and end-user token boundary isolation
slug: /access/security-portal
---

# Hosted Security Portal & Self-Service APIs

SmartAccess ships a hosted **End-User Security Portal** at `https://access.verifik.co/account/security` so end users can inspect active sessions, manage FIDO2 Passkeys, and configure TOTP Authenticator MFA without requiring custom frontend settings pages. Every capability is also exposed via self-service `/v3/*` APIs and [`@verifik/access`](/access/sdks/core).

---

## 1. Hosted Portal (`/account/security`)

Redirect signed-in end users directly to:

```text
https://access.verifik.co/account/security?token=<END_USER_SESSION_JWT>&tab=passkeys
```

- **Query Parameters & Token Hygiene:** Accepts `?token=<END_USER_SESSION_JWT>` (immediately removed from the browser address bar via `history.replaceState`, or falls back to `localStorage.getItem("accessToken")`) and optional `?tab=sessions|passkeys|mfa`.
- **Accessible & Theme-Aware UI:** Keyboard-accessible tablist (`sessions`, `passkeys`, `mfa`), responsive session table (`@container` stacked cards on narrow screens), native `<dialog>` confirmation modals, and full light/dark theme support.

---

## 2. Active Sessions Tab & Self-Service Session APIs

End-user session tokens can inspect and revoke only their own `AuthSession`s within the same `{ authUser, project }`:

| Endpoint | Method | Auth | Behavior |
| --- | --- | --- | --- |
| `/v3/auth/sessions` | `GET` | End-user or Operator JWT | Lists sessions (`status=active\|revoked\|expired\|all`, `page`, `perPage`). End-user tokens are strictly scoped to their own `{ authUser, project }` and return `isCurrent: true` on the active session |
| `/v3/auth/sessions/:id/revoke` | `POST` | End-user or Operator JWT | Revokes one session (`{ "reason": "user_revoked" }`). End-user calls fail closed (`404`) for sessions belonging to another user or project |
| `/v3/auth/sessions/revoke-all` | `POST` | End-user or Operator JWT | Bulk revokes caller's active sessions; supports `{ "excludeCurrent": true, "excludeSessionId": "..." }` (default keeps current session active). May require a `stepUpProof` (`x-step-up-proof` header or body) for `account.sessions.revoke_all` |

- Any `client`, `project`, or `authUser` query/body override supplied with an end-user token is ignored.
- Every call validates the caller's active `jti` / `sid` against MongoDB (`401:session_invalid` if revoked or expired; `403:auth_user_blocked` if blocked).
- For operator-level user directory, session policy settings, and GDPR erasure, see [Auth Users, Sessions & Signed Webhooks](/access/users-sessions-webhooks).

---

## 3. Passkeys Tab & Self-Service Passkey APIs

Protected passkey registration and management endpoints (`register/{options,verify}`, `GET`, `PATCH`, `DELETE`) are mounted under both `/v3/passkeys/*` and `/v3/auth/passkeys/*`:

- **Capability Detection:** The portal checks `PublicKeyCredential.getClientCapabilities()` before rendering the **Add Passkey** flow.
- **Provider Identification (`aaguid`):** Maps FIDO `aaguid` values to recognizable provider names and icons (iCloud Keychain, Google Password Manager, Windows Hello, 1Password, Bitwarden, YubiKey, etc.), with graceful fallback for zero AAGUID (`00000000-0000-0000-0000-000000000000`).
- **Inline Rename & Revoke:** Rename credentials (`1`–`120` chars) via `PATCH /v3/auth/passkeys/:id` with `{ "deviceName": "Work MacBook Pro" }` (or `{ "nickname": "..." }`) and revoke via `DELETE /v3/auth/passkeys/:id` (protected against removing the last remaining authentication factor with `409:last_factor_cannot_be_removed`).
- **Password Manager Sync:** Calls `PublicKeyCredential.signalAllAcceptedCredentials({ rpId, userId, allAcceptedCredentialIds })` on load and after deletion using the server-provided `rpId` and validated **unpadded Base64URL** IDs (`^[A-Za-z0-9_-]+$`).

### Self-Service List Response (`GET /v3/auth/passkeys`)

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
        "aaguid": "fbfc3007-154e-4ecc-8c0b-6e020557d7bd",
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

## 4. Authenticator (TOTP MFA) Tab

Inside the **Authenticator** tab (backed by `/v3/auth/mfa/*`):

- **Enroll & Confirm:** Renders a QR code + copyable Base32 manual secret (`POST /v3/auth/mfa/totp/enroll`) and activates TOTP upon verifying the first 6-digit code (`POST /v3/auth/mfa/totp/confirm`), revealing **10 one-time recovery codes**.
- **Regenerate & Disable:** Displays remaining recovery codes (`GET /v3/auth/mfa/status`), supports regenerating 10 fresh codes with copy/`.txt` download (`POST /v3/auth/mfa/recovery-codes/regenerate`), and allows disabling TOTP inside a native `<dialog>` confirmation (`POST /v3/auth/mfa/totp/disable`, blocked with `403:mfa_required_by_policy` when `mfaPolicy === "required"`).

---

## 5. Self-Service Step-Up Guards (`POST /v3/auth/step-up/self`)

Sensitive account mutations in the Security Portal and self-service APIs are protected by fail-closed Step-Up guards:

- **Creating a Self-Service Challenge:** Call `POST /v3/auth/step-up/self` with `Authorization: Bearer <END_USER_SESSION_JWT>` and `{ "actionType": "<ACTION_TYPE>" }` (`action_type` is also accepted) for:
  - `account.sessions.revoke_all` — revoking all active sessions (`POST /v3/auth/sessions/revoke-all`)
  - `account.passkey.register` — registering a new passkey (`POST /v3/passkeys/register/options` + `POST /v3/passkeys/register/verify` and `/v3/auth/passkeys/register/*`)
  - `account.passkey.delete` — deleting an existing passkey (`DELETE /v3/passkeys/:id` and `DELETE /v3/auth/passkeys/:id`)
- **Step-Up Required (`403 step_up_required`):** When Step-Up verification is required and no valid proof is attached, the endpoint returns `403` with `code: "step_up_required"` and `action_type` indicating which self-service action must be verified.
- **Passing the Proof (`stepUpProof` / `x-step-up-proof`):** After completing the challenge, send the `proofToken` in either the `x-step-up-proof` request header or the `stepUpProof` JSON body field.
- **Single-Proof Registration Binding:** `register/options` and `register/verify` bind the same single-use `stepUpProof` across both steps of the WebAuthn registration ceremony. Reusing a consumed proof across another registration or mutation fails closed with **`409` (`step_up_proof_replayed`)**.
- **Last-Factor & Session Protections:** Removing a user's last remaining authentication factor fails with **`409` (`last_factor_cannot_be_removed`)**; expired, revoked, or missing sessions fail with **`401` (`session_invalid`)**.

---

## 6. End-User Token Boundary Scope

When an end-user flow JWT is presented on protected routes instead of an operator JWT, Verifik enforces an explicit default-deny end-user route allowlist:

- **Login Session Principals (`sub` required):** Only authenticated SmartAccess login tokens (`accessType: login_*` or `biometric_step_up` carrying `sub`) can access self-service Step-Up, Passkeys, Sessions, and MFA endpoints. Onboarding/capture tokens (AppRegistration, LivenessSession, Lead, Guest, KYB, SmartLink) are rejected with `403`.
- **MFA-Pending Gate (`mfaPending: true`):** While TOTP enrollment or verification is pending, only `GET /v3/auth/mfa/status` and `POST /v3/auth/mfa/totp/{enroll,confirm,verify}` are permitted. Management MFA routes (`disable`, `recovery-codes/regenerate`), Step-Up, Passkeys, Sessions, `GET /v2/app-logins/:id`, and `POST /oauth2/authorize/complete` fail closed until MFA finishes.
- **Biometric Step-Up Pending Gate (`stepUpPending: true`):** Tokens awaiting mandatory post-OTP biometric step-up are blocked from Passkeys, Sessions, and `GET /v2/app-logins/:id` until biometric verification completes.
- **Permitted Self-Service Routes:**
  - Step-Up: `POST /v3/auth/step-up/self`, `GET /v3/auth/step-up/:id/inspect`, `POST /v3/auth/step-up/:id/passkey/options`, `POST /v3/auth/step-up/:id/complete`
  - Passkeys: `POST /v3/passkeys/register/{options,verify}`, `GET /v3/passkeys`, `PATCH /v3/passkeys/:id`, `DELETE /v3/passkeys/:id` (plus `/v3/auth/passkeys*` aliases)
  - Sessions: `GET /v3/auth/sessions`, `POST /v3/auth/sessions/:id/revoke`, `POST /v3/auth/sessions/revoke-all`
  - MFA: `GET /v3/auth/mfa/status`, `POST /v3/auth/mfa/totp/{enroll,confirm,verify,disable}`, `POST /v3/auth/mfa/recovery-codes/regenerate`, `DELETE /v3/auth/mfa/totp`
  - OIDC Completion: `POST /oauth2/authorize/complete` (and `/v3/oauth2/authorize/complete`)

---

## Related Guides

- [Passkeys, Magic Links & TOTP MFA](/access/passkeys-magic-links-mfa)
- [Auth Users, Sessions & Signed Webhooks](/access/users-sessions-webhooks)
- [SmartAccess SDKs (`@verifik/access*`)](/access/sdks)
