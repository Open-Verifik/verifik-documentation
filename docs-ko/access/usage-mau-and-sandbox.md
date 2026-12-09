---
id: usage-mau-and-sandbox
title: MAU Metering & Zero-Cost Sandbox Mode
description: Track deduplicated Monthly Active Users (MAU), biometric/step-up add-on usage, and zero-cost Sandbox Mode across SmartAccess
slug: /access/usage-mau-and-sandbox
---

# MAU Metering & Zero-Cost Sandbox Mode

SmartAccess meters usage using a scalable, deduplicated **Monthly Active User (MAU)** engine keyed by `AuthUser._id` per UTC month (`YYYY-MM`), alongside a zero-cost **Sandbox Mode** so teams can integrate and test every auth method before going live.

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
    "sandbox": {
      "totalLogins": 14,
      "stepUpCompleted": 3,
      "biometricAddOnUses": 0
    }
  }
}
```

---

## 2. Zero-Cost Sandbox Mode

Sandbox Mode exists only in the **sandbox environment** (`https://sandbox-api.verifik.co`). The production API (`https://api.verifik.co`) never treats a workspace as being in Sandbox Mode: production always delivers real codes and links and bills normally, and the toggle below returns `403 sandbox_mode_not_available_in_production` there.

Enable Sandbox Mode on your sandbox workspace via the SmartAccess Project Detail card or via API (`ClientSettings.sandboxMode: true`):

```http
POST https://sandbox-api.verifik.co/v3/auth/usage/sandbox-mode
Authorization: Bearer <OPERATOR_JWT>
Content-Type: application/json
```

```json
{
  "enabled": true
}
```

When **Sandbox Mode** is active:

1. **Zero billable MAU:** Logins and Step-Up proofs increment only `sandbox.*` counters and never increment `live.uniqueMau` or `estimatedOverageUsd`.
2. **Fixed OTP, no real delivery:** Email OTP and Phone OTP use the fixed OTP configured on the project and never send an email, SMS or WhatsApp message. A sandbox project without a configured fixed OTP gets `412 sandbox_otp_not_configured` (no fallback send). Magic links are not emailed in Sandbox Mode (`sent: false`, `deliverySkipped: "sandbox_mode"`). Responses are marked `sandbox: true`, and raw OTPs and raw verification URLs are never returned in HTTP responses.
3. **Explicit Sandbox tagging:** Issued session JWTs and Step-Up ES256 Proof JWTs carry `"sandbox": true` so downstream services never confuse sandbox tokens with live production sessions.
