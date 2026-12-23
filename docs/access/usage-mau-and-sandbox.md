---
id: usage-mau-and-sandbox
title: MAU Metering & Sandbox Mode
description: Track deduplicated Monthly Active Users (MAU), biometric/step-up add-on usage, and how sandbox mode works on api.verifik.co
slug: /access/usage-mau-and-sandbox
---

# MAU Metering & Sandbox Mode

SmartAccess meters usage using a scalable, deduplicated **Monthly Active User (MAU)** engine keyed by `AuthUser._id` per UTC month (`YYYY-MM`). Section 2 explains what sandbox mode does, and does not do, on `https://api.verifik.co`.

---

## 1. Deduplicated MAU Metering

- **Zero double-counting:** Whether an end user signs in via Email OTP, Phone OTP, Magic Link, FIDO2 Passkey, OIDC, Face Liveness, or Zero-Knowledge HumanID in the same billing month, they are counted as **1 unique MAU** (`AuthActiveUserPeriod`).
- **Returning MAU tracking:** SmartAccess separately tracks **Returning MAU** (users who return on a later UTC calendar day after account creation) alongside total unique MAU.
- **Biometric & Step-Up add-on counters:** Face Liveness / HumanID authentications and GA Step-Up proofs are metered transparently in `live.biometricAddOnUses` and `live.stepUpCompleted`.

### Retrieve Usage Summary

```http
GET https://api.verifik.co/v3/auth/usage?project=YOUR_PROJECT_ID&period=2026-11
Authorization: Bearer <OPERATOR_JWT>
```

**Response:**

```json
{
  "data": {
    "period": "2026-11",
    "projectId": "YOUR_PROJECT_ID",
    "sandboxMode": false,
    "plan": {
      "name": "SmartAccess Free Tier (50k MAU)",
      "code": "smart_access_mau_free",
      "billingModel": "mau",
      "mauIncluded": 50000,
      "mauOveragePrice": 0.015,
      "biometricStepUpPrice": 0.07
    },
    "live": {
      "totalLogins": 42,
      "uniqueMau": 18,
      "returningMau": 11,
      "stepUpCompleted": 5,
      "biometricAddOnUses": 2,
      "overageMau": 0,
      "mauUtilizationPct": 0.04,
      "estimatedOverageUsd": 0.14
    },
    "humanId": {
      "activeUsers": 3,
      "checks": 0,
      "amount": 0.6
    },
    "sandbox": {
      "totalLogins": 14,
      "stepUpCompleted": 3,
      "biometricAddOnUses": 0
    }
  }
}
```

`humanId` reports HumanID charged by SmartAccess sign-ins in the period: `activeUsers` charged per active user, `checks` charged one by one, and `amount` in credits. All three are `0` when nothing was charged.

---

## 2. Sandbox mode

### SmartAccess logins & Demo Projects (`project.demoMode`)

On `https://api.verifik.co`, SmartAccess logins and Step-Up proofs always deliver real codes and links and count toward live MAU. The SmartAccess sandbox toggle (`POST /v3/auth/usage/sandbox-mode`) is not available on the public API: it returns `403 sandbox_mode_not_available_in_production`. Expect the `sandbox.*` counters in the usage response above to stay at `0`.

> **Demo Projects & Step-Up `sandbox: true` Proofs:** Projects configured with `project.demoMode: true` in production emit **`sandbox: true`** on Step-Up challenges, proof JWTs, `verify` responses, and `auth.step_up_completed` webhook payloads, and **skip live face-match and KYC-freshness checks**. Production backends must enforce **`sandbox !== true`** (using the fail-closed `allowSandbox: false` default in `@verifik/access` and `@verifik/access-nextjs`) so demo/sandbox proofs are never accepted for live production actions.

### Verification APIs

To test verification APIs without spending credits, put your account in **sandbox mode** on `https://api.verifik.co`. There is no separate host.

- Sandbox mode is the `sandboxMode` flag in your account settings (`/v2/client-settings`). Only the account owner or a team member allowed to manage API keys can change it. Your existing token follows the flag on the next request.
- While it is on, endpoints with sandbox support return synthetic data instead of querying the official source, and **no credits are deducted**. OCR Scan Studio, Scan Pro and Scan Agent are the exception and are billed normally.
- Test document numbers: `10000001` to `10000010` return fixed synthetic people (for example `10000001` is MARIA ELENA LOPEZ GARCIA on the Colombia cédula endpoint). `90040401` returns `404 Record not found.` and `90050001` returns `500 Server error.`. Some endpoints list their own test values on their page.
- Turn sandbox mode off before going live. Live requests query the official sources and are billed.

