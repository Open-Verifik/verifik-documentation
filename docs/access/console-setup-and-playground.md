---
id: console-setup-and-playground
title: Console Setup Wizard & Playground
description: Launch a SmartAccess project in under 30 seconds with optional DPO fields, unified HumanID toggle, One-Click Test Callback, Interactive Step-Up Playground, and expanded Login Records Inspector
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

Enable any combination of sign-in methods in a single Stage 1 grid before setting MFA policies:

- **Phone OTP** (`SMS` / `WhatsApp`)
- **Email OTP**
- **Magic Links**
- **Passkeys (FIDO2 / WebAuthn)**
- **HumanID sign-in** (`loginSettings.humanId`): the face and liveness option. It needs a project that issues the HumanIDs. See [choose where the HumanIDs come from](#human-id-source).

### HumanID sign-in: choose where the HumanIDs come from {#human-id-source}

HumanID sign-in is the face and liveness option for SmartAccess. People get their HumanID when they enroll, so your SmartAccess project needs to know which project enrolls them.

1. In the login methods, switch on **HumanID sign-in**.
2. Under **Where the HumanIDs come from**, choose the SmartEnroll project that enrolls your people. Only HumanIDs from that project can sign in.
3. If you have no SmartEnroll project yet, select **Create a SmartEnroll project**. It opens in a new tab. Come back and select **Refresh list**.

The SmartEnroll project must be for people, not businesses, and it must:

- Be live.
- Have HumanID on.
- Ask for an email or a phone at sign-up and send a code to it by email, SMS or WhatsApp. Without a code nobody proves the contact is theirs, so it can't decide who signs in.
- Not be in demo mode. Demo mode accepts a fixed test code, so it can't decide who signs in.

Setup doesn't continue until the project you chose meets all of these.

:::caution
Once you link a SmartEnroll project, new HumanIDs from it can only be opened through Verifik sign-in. If you open that project's HumanIDs yourself through the API, don't link it here.
:::

#### Set it through the API

Save the switch and the link on the SmartAccess project flow:

```json
{
  "loginSettings": {
    "humanId": true,
    "humanIdBilling": "active_user"
  },
  "security": {
    "linkedProjects": [
      { "project": "YOUR_SMARTENROLL_PROJECT_ID", "flowType": "onboarding", "target": "personal" }
    ]
  }
}
```

| `loginSettings.humanId` | Meaning |
| --- | --- |
| `true` | HumanID sign-in is on. The flow can't be active without a usable source. |
| `false` | HumanID sign-in is off, even if a source is linked. |
| Not set | A linked SmartEnroll project doesn't count as a source. HumanID sign-in works only with a linked HumanAuthn project. |

- A **HumanAuthn** project can also be the source (`flowType: "humanAuthn"`). It must be active, belong to the same account, have a verifier key and not be in demo mode.
- A SmartEnroll project gets its verifier key automatically when you link it with HumanID sign-in on. The key is never shown.
- A save that leaves out `security.linkedProjects` keeps the links already stored.
- `loginSettings.allowDirectHumanIdInput` is a separate setting. It decides if people can present their HumanID as a QR image or text instead of giving an email or a phone.

Saving the flow can answer:

- **HTTP `400` (`human_id_source_required`)**: The flow is active with HumanID sign-in on, and no usable source is linked.
- **HTTP `400` (`human_id_source_contact_not_verified`)**: The linked SmartEnroll project doesn't send a code to an email or a phone at sign-up.
- **HTTP `400` (`human_id_source_demo_mode`)**: The linked project is in demo mode. Turn demo mode off in that project.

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
