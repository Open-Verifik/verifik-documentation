---
id: access
title: Access API
description: Programmatic passwordless authentication using Email OTP, Phone OTP (SMS/WhatsApp), Face Liveness, and Zero-Knowledge HumanID
slug: /access
---

# Access API

The **Access API** exposes SmartAccess authentication programmatically so you can build custom login experiences or verify sessions issued by hosted SmartAccess flows.

## Base URL & Authentication

```
https://api.verifik.co
```

Public login-initiation and OTP/biometric validation endpoints operate on a **Project** and **ProjectFlow** (`type: "login"`) configured in [Verifik SmartAccess](https://ai.verifik.co/smart-access/projects). Protected endpoints (such as session verification and server-initiated step-up) require:

```
Authorization: Bearer <your_token>
```

## Quick Start Setup

You can configure your project visually in [ai.verifik.co/smart-access/projects](https://ai.verifik.co/smart-access/projects) or manage resources via API:

1. **Create a Project** — [Create Project](/resources/projects/projects-create)
2. **Configure a Login Flow (`type: "login"`)** — [Update Project Flow](/resources/project-flows/project-flows-update)
3. **Configure Webhooks** — [Webhook Integration](/resources/webhook-integration)
4. **Explore App Logins** — [App Logins Overview](/resources/app-logins)

### Standards-Based Auth Guides (SmartAccess v3)

- **[OAuth 2.0 / OIDC & ES256 JWKS](/access/oidc-and-jwks)** — Authorization Code + PKCE (`S256`), rotating ES256 JWKS, refresh token rotation with reuse detection, UserInfo, Revoke, Introspect, and RP-Initiated Logout.
- **[Passkeys, Magic Links & TOTP MFA](/access/passkeys-magic-links-mfa)** — FIDO2/WebAuthn Passkeys, single-use same-browser Magic Links, and RFC 6238 Authenticator App MFA with 10 single-use recovery codes.
- **[Auth Users, Sessions & Signed Webhooks](/access/users-sessions-webhooks)** — Unified `AuthUser` directory, GDPR erasure, server-side `AuthSession` policies, and HMAC-SHA256 signed `auth.*` webhooks (`X-Verifik-Signature`).
- **[Bot & Fraud Protection & Attack Mode](/access/bot-protection-and-attack-mode)** — 6-policy auth risk shield, persistent device blocklist, and One-Click Attack Mode (`1h / 6h / 24h`).
- **[GA Step-Up Authentication API](/access/step-up-authentication)** — Fail-closed action-bound challenges with ES256 JWKS Proof JWTs (`POST /v3/auth/step-up`).
- **[MAU Metering & Zero-Cost Sandbox Mode](/access/usage-mau-and-sandbox)** — Deduplicated monthly MAU tracking (`GET /v3/auth/usage`) and zero-quota Sandbox Mode (`POST /v3/auth/usage/sandbox-mode`).

---

## Response Envelope & Error Semantics

Verifik API responses return a standard envelope containing `data`, `signature`, and `id`:

```json
{
  "id": "VERIFIK_REQUEST_ID",
  "data": { "...": "..." },
  "signature": {
    "dateTime": "November 29, 2026 8:00 PM",
    "message": "Certified by Verifik.com"
  }
}
```

### Rate Limits & Brute-Force Protection

Public authentication endpoints enforce sliding-window rate limits and OTP attempt lockouts:

- **HTTP `403` (`otp_does_not_match`)**: Invalid OTP code submitted (attempts 1–4).
- **HTTP `429` (`Too many requests. Try again later.`)**: Validation record locked (`status: "failed"`) and identifier locked for 1 hour after 5 consecutive incorrect OTP attempts.
- **HTTP `429` (`otp_resend_cooldown`)**: Email OTP resend requested before the 60-second cooldown elapses.
- **HTTP `429` (`RATE_LIMIT_EXCEEDED`)**: Request rate threshold exceeded; check the `Retry-After` response header.

---

## 1. Email OTP Authentication

Full step-by-step tutorial: [Email Access Example](/resources/email-access-example).

### Send Email OTP

```http
POST https://api.verifik.co/v2/email-validations
Content-Type: application/json
```

```json
{
  "project": "YOUR_PROJECT_ID",
  "projectFlow": "YOUR_PROJECT_FLOW_ID",
  "email": "user@example.com",
  "type": "login",
  "validationMethod": "verificationCode",
  "language": "en"
}
```

### Validate Email OTP

```http
POST https://api.verifik.co/v2/email-validations/validate
Content-Type: application/json
```

```json
{
  "project": "YOUR_PROJECT_ID",
  "projectFlow": "YOUR_PROJECT_FLOW_ID",
  "email": "user@example.com",
  "otp": "123456"
}
```

On success, `data` returns `{ emailValidation, appLogin, token, showFaceLivenessRecommendation }`. If `requireBiometricStepUp` is enabled on the flow, `data.stepUpRequired` is `true` and `data.token` is scoped exclusively to completing biometric step-up via `POST /v2/biometric-validations/app-login`.

---

## 2. Phone OTP Authentication (SMS & WhatsApp)

### Send Phone OTP

```http
POST https://api.verifik.co/v2/phone-validations
Content-Type: application/json
```

```json
{
  "project": "YOUR_PROJECT_ID",
  "projectFlow": "YOUR_PROJECT_FLOW_ID",
  "countryCode": "+57",
  "phone": "3001234567",
  "type": "login",
  "validationMethod": "verificationCode",
  "phoneGateway": "whatsapp",
  "language": "en"
}
```

`phoneGateway` accepts `"sms"`, `"whatsapp"`, or `"both"` (depending on your project flow configuration).

### Validate Phone OTP

```http
POST https://api.verifik.co/v2/phone-validations/validate
Content-Type: application/json
```

```json
{
  "project": "YOUR_PROJECT_ID",
  "projectFlow": "YOUR_PROJECT_FLOW_ID",
  "countryCode": "+57",
  "phone": "3001234567",
  "otp": "123456"
}
```

---

## 3. Biometric Face Liveness Authentication

Face Liveness login performs passive liveness detection and 1:N facial recognition across the project's linked collections.

### Step 1: Create Liveness Session

- **Standalone biometric login (public):** `POST https://api.verifik.co/v2/biometric-validations`
- **Biometric step-up after OTP (requires step-up/login JWT):** `POST https://api.verifik.co/v2/biometric-validations/app-login` — [Create App Login Biometric Validation](/resources/create-an-app-login-biometric-validation)

```json
{
  "project": "YOUR_PROJECT_ID",
  "projectFlow": "YOUR_PROJECT_FLOW_ID",
  "type": "login"
}
```

Returns a short-lived liveness session `token` used in Step 2.

### Step 2: Validate Live Selfie

`POST https://api.verifik.co/v2/biometric-validations/validate` (with `Authorization: Bearer <liveness_session_token>`) — [Validate App Login Biometric Validation](/resources/validate-an-app-login-biometric-validation).

```json
{
  "image": "<BASE64_SELFIE_IMAGE>",
  "os": "WEB"
}
```

---

## 4. Zero-Knowledge HumanID Login (1:1 Cryptographic Biometrics)

When your SmartAccess flow links a **HumanAuthn** project, users can sign in with 1:1 biometric proof decryption without central biometric template storage.

### Optional Pre-Auth Session Bootstrap

```http
POST https://api.verifik.co/v2/app-logins/human-id/session
Content-Type: application/json
```

```json
{
  "projectId": "YOUR_SMARTACCESS_PROJECT_ID",
  "identifier": "user@example.com"
}
```

Returns a single-use 5-minute `sessionCode` for host-app handoff.

### Authenticate with HumanID Proof + Live Selfie

```http
POST https://api.verifik.co/v2/app-logins/human-id
Content-Type: application/json
```

```json
{
  "projectId": "YOUR_SMARTACCESS_PROJECT_ID",
  "faceBase64": "<BASE64_SELFIE_IMAGE>",
  "identifier": "user@example.com"
}
```

For zero-storage (`storage: "none"`) flows with `allowDirectHumanIdInput: true`, supply `humanId` or `qrImageBase64` (or `sessionCode` from `/human-id/session`) instead of `identifier`.

---

## 5. Verify an Active AppLogin Session

Always verify the returned `token` on your backend before granting user access:

```bash
curl -X GET "https://api.verifik.co/v2/app-logins/session" \
  -H "Authorization: Bearer <APP_LOGIN_TOKEN>"
```

Returns the full `AppLogin` record, provenance (`sourceType`, `sourceProject`, `appRegistration`), and linked validation details. Tokens with `stepUpPending: true` (`status: "pending_biometric"`) are rejected with `403:biometric_step_up_required` until biometric step-up completes.
