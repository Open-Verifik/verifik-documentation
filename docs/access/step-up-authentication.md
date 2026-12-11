---
id: step-up-authentication
title: GA Step-Up Authentication API
description: Gate high-risk user actions (wire transfers, payouts, role changes) with fail-closed AAL2 challenges across 5 factors (Passkey, TOTP, Face Liveness, HumanID, Gov KYC) and ES256 JWKS proof tokens
slug: /access/step-up-authentication
---

# GA Step-Up Authentication API

The **Step-Up Authentication API** lets any backend — even applications that do not use SmartAccess for primary login — gate sensitive actions (wire transfers, payout approvals, email changes, or account deletion) behind a **fail-closed cryptographic challenge** bound to the exact action payload.

---

## How Action-Bound Step-Up Works

1. Your backend calls `POST /v3/auth/step-up` with `actionType` and `actionMetadata` (for example `{ "amount": 2500, "currency": "USD", "beneficiary": "acct_99" }`).
2. Verifik computes a deterministic SHA-256 **`actionHash`** over canonical `{ actionType, actionMetadata }` and returns a short-lived `challengeId` (`60`–`900` seconds, default `300`) and hosted `challengeUrl` (`https://access.verifik.co/step-up/:challengeId`).
3. The end user completes verification on the hosted UI (or via your custom client) using one of **5 supported Step-Up factors**: `passkey`, `totp`, `face_liveness`, `human_id`, or `kyc`.
4. Verifik atomically transitions the challenge from `pending` to `completed` (preventing race double-minting and proof replay), mints a **5-minute ES256 Step-Up Proof JWT** (`typ: "verifik.step_up+jwt"`, signed with the rotating key published at `/.well-known/jwks.json`), and emits a signed **`auth.step_up_completed`** webhook.
5. If a validated `returnUrl` was configured, the hosted UI redirects to `<returnUrl>?step_up_proof=<JWT>&challenge_id=<CHALLENGE_ID>`. Your backend verifies `proofToken` offline via JWKS or via `POST /v3/auth/step-up/verify` — confirming the cryptographic signature, `expectedSub`, and that `action_hash` matches the exact transaction being executed.

---

## Endpoints

| Endpoint | Method | Auth | Purpose |
| --- | --- | --- | --- |
| `/v3/auth/step-up` | `POST` | Operator JWT (`smartAccess:update`) | Create an action-bound step-up challenge |
| `/v3/auth/step-up/self` | `POST` | End-user JWT | Create a self-service step-up challenge (`action_type`: `account.sessions.revoke_all`, `account.passkey.register`, `account.passkey.delete`) |
| `/v3/auth/step-up/:id` | `GET` | Operator JWT (`smartAccess:read`) | Check challenge status (`pending`, `completed`, `expired`, `failed`), `verifiedMethod`, `amr`, and `sandbox` |
| `/v3/auth/step-up/:id/inspect` | `GET` | End-user JWT | Retrieve challenge branding, `allowedMethods`, `availableForUser` factor eligibility, and `sandbox` |
| `/v3/auth/step-up/:id/passkey/options` | `POST` | End-user JWT | Generate user-scoped WebAuthn assertion options (`rpId` and constrained `allowCredentials`) for passkey step-up |
| `/v3/auth/step-up/:id/complete` | `POST` | End-user JWT | Verify one of the 5 allowed factors and mint the ES256 `proofToken` (`10` req / `60s` per challenge + IP) |
| `/v3/auth/step-up/verify` | `POST` | Operator JWT (`smartAccess:read`) | Server-side verification of `proofToken`, `expectedActionType`, `expectedActionMetadata` / `expectedActionHash`, `expectedSub`, and `sandbox` |

---

## Supported Step-Up Methods (`allowedMethods`)

Every challenge specifies `allowedMethods` (defaults to `["passkey", "totp"]`) from the 5 supported methods:

| Method | Factor | Resulting `amr` | Verification Rules |
| --- | --- | --- | --- |
| `totp` | RFC 6238 Authenticator App or Recovery Code | `["otp"]` or `["rec"]` | Verifies a 6-digit TOTP code (±30s window, atomic step anti-replay) or an 8-character single-use recovery code |
| `passkey` | FIDO2 / WebAuthn Passkey | `["hwk", "uv"]` | Scopes `allowCredentials` strictly to the signed-in `AuthUser` and verifies assertion bound to that user |
| `face_liveness` | Passive Face Liveness + 1:1 Match | `["bio", "face"]` | Runs live anti-spoofing liveness and 1:1 facial comparison against the user's enrolled face reference (fails closed if no face is enrolled) |
| `human_id` | Zero-Knowledge HumanAuthn Proof | `["bio", "zkp"]` | Verifies an enrolled Zero-Knowledge HumanID proof + live selfie, HumanID proof string/QR + live selfie, or fresh `biometricValidationId` (`<= 15 min`) with tenant, project, and subject matching plus atomic anti-replay |
| `kyc` | Verified Government KYC | `["kyc", "idv"]` | Confirms a fresh (`<= 15 min`) `COMPLETED` onboarding `AppRegistration` with an `ACTIVE` non-superseded `DocumentValidation` (or explicit manual KYC completion approval) scoped to the same user and project, with single-use anti-replay (`409:step_up_proof_replayed`, `410:kyc_proof_expired`) |

---

## Step-by-Step API Flow

### 1. Create Challenge (Operator Backend)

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

- Subject binding requires at least one of `authUserId`, `externalUserId`, or `email`. Unbound challenges fail closed (`403:step_up_subject_mismatch`).
- `returnUrl`, if provided, must be `https://` (or `http://localhost` / `http://127.0.0.1` for local development) and its origin must match the `ProjectFlow` `integrations.redirectUrl` or `oauth.redirectUris`.

**Response (`201 Created`):**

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

### 2. Inspect Challenge & Eligible Factors (End User)

```http
GET https://api.verifik.co/v3/auth/step-up/stpu_4f9b0c2e8a1d7c6b5e4a3f21/inspect
Authorization: Bearer <END_USER_JWT>
```

**Response (`200 OK`):**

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

### 3. Complete Challenge (5 Factors)

Redirect the user to the hosted `challengeUrl` (`https://access.verifik.co/step-up/<CHALLENGE_ID>?token=<END_USER_JWT>`) or call `POST /v3/auth/step-up/:challengeId/complete` directly via API or [`@verifik/access`](/access/sdks/core).

All 5 verification methods (`passkey`, `totp`, `face_liveness`, `human_id`, `kyc`), exact request/response payloads, hosted UI behavior, and error codes are documented in **[Step-Up Verification Methods](/access/step-up-methods)**.

---

## Verify Proof Before Executing the Action

### Server-Side API Verification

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

*(You may also pass `expectedActionHash` directly instead of `expectedActionMetadata`.)*

**Response (`200 OK`):**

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

> **Sandbox / Demo Mode (`sandbox: true | false`):** `complete`, `inspect`, `getChallenge` (`GET /v3/auth/step-up/:id`), `verify`, and `auth.step_up_completed` webhooks all report `sandbox: true | false`. When `project.demoMode` is enabled on a demo project in production, Step-Up proofs emit `sandbox: true` and skip live face-match and KYC-freshness checks. Production backends must reject `sandbox === true` proofs (`allowSandbox: false` by default in `@verifik/access` and `@verifik/access-nextjs`).

If any field in `actionMetadata` was modified (for example changing `amount` from `2500` to `25000`), verification fails closed with **`403` (`step_up_action_hash_mismatch`)**.

### Offline Verification via ES256 JWKS (Node.js)

Use [`verifyStepUpProofToken`](/access/sdks/core) in `@verifik/access` or any standard JOSE library:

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
    throw new Error("Invalid or mismatched step-up proof");
  }
  if (payload.sandbox === true) {
    throw new Error("Sandbox step-up proofs are rejected in production");
  }
  return payload;
}
```

---

## Related Guides & Console Testing

- **[Step-Up Verification Methods](/access/step-up-methods)** — Deep-dive payloads for `passkey`, `totp`, `face_liveness`, `human_id`, and `kyc`, hosted `/step-up/:challengeId` UX, and error codes.
- **[Console Setup Wizard & Playground](/access/console-setup-and-playground)** — Test challenge creation, `/smart-access-callback` proof inspection, and `POST /v3/auth/step-up/verify` interactively in Project Detail → **Security**.
- **[SmartAccess SDKs (`@verifik/access*`)](/access/sdks)** — Client `launchStepUp`, React `useStepUp()` / `<StepUpGuard>`, Next.js `requireStepUp()`, and Angular `verifikStepUpGuard()`.
