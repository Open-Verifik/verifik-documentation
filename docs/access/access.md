---
id: access
title: Access API
description: Programmatic passwordless authentication using Email OTP, Phone OTP (SMS/WhatsApp), Passkeys, Magic Links, Zero-Knowledge HumanID, Console DX tools, and official npm SDKs
slug: /access
---

# Access API

The **Access API** exposes SmartAccess authentication programmatically so you can build custom login experiences, verify sessions issued by hosted SmartAccess flows, or integrate using our zero-dependency TypeScript and framework SDKs.

## Base URL & Authentication

```text
https://api.verifik.co
```

Public login-initiation and OTP/biometric validation endpoints operate on a **Project** and **ProjectFlow** (`type: "login"`) configured in [Verifik SmartAccess](https://ai.verifik.co/smart-access/projects). Protected endpoints (such as session verification, self-service portal APIs, and server-initiated step-up) require:

```text
Authorization: Bearer <your_token>
```

## Quick Start Setup & Console DX

Configure your project visually in [ai.verifik.co/smart-access/projects](https://ai.verifik.co/smart-access/projects) in under 30 seconds (no mandatory DPO on Step 0, unified **HumanID** login toggle, one-click `/smart-access-callback` Test Callback, **Interactive Step-Up Playground**, and **Login Records Inspector**):

- **[Console Setup Wizard & Playground](/access/console-setup-and-playground)** — Walkthrough of the 30-second setup wizard, test callback, Step-Up Playground, and `AppLogin` record inspector.
- **Create a Project (API)** — [Create Project](/resources/projects/projects-create)
- **Configure a Login Flow (`type: "login"`)** — [Update Project Flow](/resources/project-flows/project-flows-update)
- **Configure Webhooks** — [Webhook Integration](/resources/webhook-integration)
- **Explore App Logins** — [App Logins Overview](/resources/app-logins)

### SmartAccess v3 Guides & SDKs

- **[SmartAccess SDKs (`/access/sdks`)](/access/sdks)** — Modular guides for [`@verifik/access`](/access/sdks/core), [`@verifik/access-react`](/access/sdks/react), [`@verifik/access-nextjs`](/access/sdks/nextjs), and [`@verifik/access-angular`](/access/sdks/angular).
- **[OAuth 2.0 / OIDC & ES256 JWKS](/access/oidc-and-jwks)** — Authorization Code + PKCE (`S256`), rotating ES256 JWKS, refresh token rotation with reuse detection, UserInfo, Revoke, Introspect, and RP-Initiated Logout.
- **[Passkeys, Magic Links & TOTP MFA](/access/passkeys-magic-links-mfa)** — FIDO2/WebAuthn Passkeys, single-use same-browser Magic Links, and RFC 6238 Authenticator App MFA.
- **[Hosted Security Portal & Self-Service APIs](/access/security-portal)** — Hosted `/account/security` end-user portal, self-service Passkeys & AuthSessions, TOTP management, and end-user token boundary isolation.
- **[Auth Users, Sessions & Signed Webhooks](/access/users-sessions-webhooks)** — Unified `AuthUser` directory, GDPR erasure, server-side `AuthSession` policies, and HMAC-SHA256 signed `auth.*` webhooks (`X-Verifik-Signature`).
- **[Bot & Fraud Protection & Attack Mode](/access/bot-protection-and-attack-mode)** — 6-policy auth risk shield, persistent device blocklist, and One-Click Attack Mode (`1h / 6h / 24h`).
- **[GA Step-Up Authentication API](/access/step-up-authentication)** & **[Step-Up Verification Methods](/access/step-up-methods)** — Fail-closed action-bound challenges across 5 factors (`passkey`, `totp`, `face_liveness`, `human_id`, `kyc`) with ES256 JWKS Proof JWTs.
- **[MAU Metering & Sandbox Mode](/access/usage-mau-and-sandbox)** — Deduplicated monthly MAU tracking (`GET /v3/auth/usage`) and how sandbox mode works on `api.verifik.co`.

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

- **HTTP `402` (`insufficient_credits`)**: The project owner's credits do not cover an email, SMS or WhatsApp code. Nothing is sent.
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
  "email": "alex@example.com",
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
  "email": "alex@example.com",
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
  "countryCode": "+1",
  "phone": "5550100",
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
  "countryCode": "+1",
  "phone": "5550100",
  "otp": "123456"
}
```

---

## 3. Biometric Face Liveness Authentication

:::caution Retired
Face sign-in without a HumanID is retired and replaced by [HumanID sign-in](#human-id-login). SmartAccess setup no longer offers it, so don't build new integrations on it. The API still accepts it only in projects that have it switched on. In other projects, creating the liveness session answers `404` (`Project_not_found_or_featured_disabled`). The `face_liveness` factor in [Step-Up Authentication](/access/step-up-authentication) is not affected.
:::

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

## 4. Zero-Knowledge HumanID Login (1:1 Cryptographic Biometrics) {#human-id-login}

When your SmartAccess project has a linked, active HumanID source, users can sign in with 1:1 biometric proof decryption without central biometric template storage. The source is a **SmartEnroll** project for people with HumanID on, which counts once **HumanID sign-in** is switched on in your SmartAccess project, or a **HumanAuthn** project. A project in demo mode can't be the source. See [how to choose it](/access/console-setup-and-playground#human-id-source). A project without one, or with HumanID sign-in switched off, answers `403` (`human_id_login_not_configured`) on the HumanID sign-in endpoints.

### Optional Pre-Auth Session Bootstrap

```http
POST https://api.verifik.co/v2/app-logins/human-id/session
Content-Type: application/json
```

```json
{
  "projectId": "YOUR_SMARTACCESS_PROJECT_ID",
  "identifier": "alex@example.com"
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
  "identifier": "alex@example.com"
}
```

For zero-storage (`storage: "none"`) flows with `allowDirectHumanIdInput: true`, supply `humanId` or `qrImageBase64` (or `sessionCode` from `/human-id/session`) instead of `identifier`.

### HumanID Login Errors

- **HTTP `401` (`biometric_validation_failed`)**: The HumanID could not be opened with this selfie, or no matching registration was found. Not charged.
- **HTTP `402` (`insufficient_credits`)**: The project owner's credits do not cover the sign-in.
- **HTTP `403` (`human_id_login_not_configured`)**: The project has no linked, active HumanID source, or HumanID sign-in is switched off.
- **HTTP `403` (`registration_not_completed`)**: The matching registration is not completed.
- **HTTP `403` (`human_id_contact_not_verified`)**: The matching registration has no email or phone that the person confirmed with a code sent to them. A code confirmed in demo mode, a value that was only collected and a value your staff changed later don't count.
- **HTTP `429` (`human_id_check_limit_reached`)**: In per check mode, the person reached 10 charged checks in an hour.

---

## 5. Verify an Active AppLogin Session

Always verify the returned `token` on your backend before granting user access:

```bash
curl -X GET "https://api.verifik.co/v2/app-logins/session" \
  -H "Authorization: Bearer <APP_LOGIN_TOKEN>"
```

Returns the full `AppLogin` record, provenance (`sourceType`, `sourceProject`, `appRegistration`), and linked validation details. Tokens with `stepUpPending: true` (`status: "pending_biometric"`) are rejected with `403:biometric_step_up_required` until biometric step-up completes.
