---
id: console-setup-and-playground
title: Console Setup Wizard & Playground
description: Launch a SmartAccess project in under 30 seconds with optional DPO fields, unified HumanAuthn toggle, One-Click Test Callback, Interactive Step-Up Playground, and expanded Login Records Inspector
slug: /access/console-setup-and-playground
---

# Console Setup Wizard & Playground

The [Verifik SmartAccess Console](https://ai.verifik.co/smart-access/projects) streamlines initial configuration, interactive Step-Up testing, and authentication audit inspection so developers can go from zero to live testing in under 30 seconds.

---

## 1. 30-Second Setup Wizard

### Step 0 — Fast Basic Configuration (Optional DPO)

Creating a new SmartAccess project requires only **Project Name** and allowed countries:

- **Collapsible Compliance / DPO (Optional):** Data Protection Officer (`dataProtection.name`, `email`, `address`) fields live inside a collapsible `<details>` section (**Compliance / DPO (Optional)**) without `required` validation blockers on Step 0.
- **Draft & Edit Preservation:** The section stays collapsed by default on new projects and automatically expands when editing an existing project that already has saved DPO details.

### Step 1 — Unified Login Methods Grid

Enable any combination of authentication factors in a single Stage 1 grid before tuning liveness thresholds (`livenessMinScore`, `compareMinScore`) and MFA policies:

- **Phone OTP** (`SMS` / `WhatsApp`)
- **Email OTP**
- **Magic Links**
- **Passkeys (FIDO2 / WebAuthn)**
- **Biometric Liveness**
- **HumanAuthn (Zero-Knowledge HumanID)** (`loginSettings.allowDirectHumanIdInput`) — integrated directly into the primary login method grid and live Sign-In Preview.

---

## 2. One-Click Verifik Test Callback

Next to **Redirect URL** (`integrations.redirectUrl`) and **OAuth Redirect URIs** (`projectFlow.oauth.redirectUris`) in both the Setup Wizard (Step 2) and **Project Detail → Integrations / OIDC**, click **Use Verifik Test Callback**:

- Populates `${origin}/smart-access-callback` (for example `https://verifik.app/smart-access-callback`) as your Post-Login Redirect URL and appends it to `oauth.redirectUris` if not already present, showing immediate inline status feedback.
- Opening the hosted callback route inspects returned OIDC `code`/`state` or login tokens and renders a dedicated **Step-Up Proof Received** card with a one-click copy button and decoded JWT claims whenever returning with `?step_up_proof=...&challenge_id=...`.

---

## 3. Interactive Step-Up Playground

Inside **Project Detail → Security**, test end-to-end [Step-Up Authentication](/access/step-up-authentication) without writing backend boilerplate:

1. **Select Subject & Action:** Pick an existing `AuthUser` (or enter `email` / `authUserId`), choose a preset `actionType` (`wire_transfer`, `change_email`, `delete_account`, `export_keys`, or custom), and edit `actionMetadata` JSON.
2. **Choose Allowed Methods:** Toggle any combination of all 5 supported factors (`totp`, `passkey`, `face_liveness`, `human_id`, `kyc`).
3. **Authorize Test Callback & Launch:** Calls `POST /v3/auth/step-up`, displays `challengeId`, `actionHash`, and expiration, and provides a launch/copy link to `https://access.verifik.co/step-up/:challengeId?returnUrl=...`.
4. **Verify Proof Token:** Paste the returned `verifik.step_up+jwt` from `/smart-access-callback` into the **Verify Proof Token** panel to invoke `POST /v3/auth/step-up/verify` and inspect verification status, `verifiedMethod`, `amr`, `actionHash` match, and decoded claims.

---

## 4. Expanded Login Records Inspector

In **Project Detail → Records**, every `AppLogin` event renders in a responsive semantic table (collapsing cleanly into stacked cards on narrow screens) with a native `<dialog>` detail inspector surfacing:

- **IP Address & Geo Location**
- **Device Summary, User-Agent & Fingerprint Hash**
- **Bot & Risk Score Badge** (including triggered risk policies and Attack Mode status from `accessControlLog`)
- **Auth Method, `AMR` & `ACR` Level** (`aal1` / `aal2`)
- **Failure Reason** for blocked or rejected login attempts

---

## Related Guides

- [Access API Overview](/access)
- [SmartAccess SDKs (`@verifik/access*`)](/access/sdks)
- [GA Step-Up Authentication API](/access/step-up-authentication)
- [Hosted Security Portal](/access/security-portal)
