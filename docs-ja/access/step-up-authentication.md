---
id: step-up-authentication
title: GA Step-Up Authentication API
description: Gate high-risk user actions (wire transfers, payouts, role changes) with fail-closed AAL2 challenges and ES256 JWKS proof tokens
slug: /access/step-up-authentication
---

# GA Step-Up Authentication API

The **Step-Up Authentication API** lets any backend — even applications that do not use SmartAccess for primary login — gate sensitive actions (wire transfers, payout approvals, bank account edits, or privilege escalations) behind a **fail-closed cryptographic challenge** bound to the exact action payload.

---

## How Action-Bound Step-Up Works

1. Your backend calls `POST /v3/auth/step-up` with `actionType` and `actionMetadata` (for example `{ amount: 2500, currency: "USD", beneficiary: "acct_99" }`).
2. Verifik computes a deterministic SHA-256 **`actionHash`** over `{ actionType, actionMetadata }` and returns a short-lived `challengeId` and hosted `challengeUrl` (`https://access.verifik.co/step-up/:challengeId`).
3. The user completes verification with an allowed strong factor (**FIDO2 Passkey** or **RFC 6238 TOTP**).
4. Verifik atomically marks the challenge `completed`, mints a **5-minute ES256 Step-Up Proof JWT** (`typ: "verifik.step_up+jwt"`, signed with the rotating key published at `/.well-known/jwks.json`), and emits a signed **`auth.step_up_completed`** webhook.
5. Your backend verifies the `proofToken` offline via JWKS or via `POST /v3/auth/step-up/verify` — confirming both the cryptographic signature and that `action_hash` matches the exact transaction being executed.

---

## Endpoints

| Endpoint | Method | Auth | Purpose |
| --- | --- | --- | --- |
| `/v3/auth/step-up` | `POST` | Operator JWT | Create an action-bound step-up challenge |
| `/v3/auth/step-up/:id` | `GET` | Operator JWT | Check challenge status (`pending`, `completed`, `expired`, `failed`) |
| `/v3/auth/step-up/:id/inspect` | `GET` | End-user JWT | Retrieve challenge branding and available factors for the user |
| `/v3/auth/step-up/:id/complete` | `POST` | End-user JWT | Verify TOTP or Passkey and mint the ES256 `proofToken` |
| `/v3/auth/step-up/verify` | `POST` | Operator JWT | Server-side verification of `proofToken`, `expectedActionType`, `expectedActionMetadata`, and `expectedSub` |

---

## Example: Gating a Wire Transfer

### 1. Create Challenge

```http
POST https://api.verifik.co/v3/auth/step-up
Authorization: Bearer <OPERATOR_JWT>
Content-Type: application/json
```

```json
{
  "projectId": "YOUR_PROJECT_ID",
  "authUserId": "AUTH_USER_ID",
  "actionType": "wire_transfer",
  "actionMetadata": {
    "amount": 2500,
    "currency": "USD",
    "beneficiary": "acct_99"
  },
  "allowedMethods": ["passkey", "totp"],
  "ttlSeconds": 300
}
```

### 2. Verify Proof Before Executing the Transfer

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

If any field in `actionMetadata` was modified (for example changing `amount` from `2500` to `25000`), verification fails closed with **`403` (`step_up_action_hash_mismatch`)**.

### Offline Verification via ES256 JWKS (Node.js)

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
  return payload;
}
```
