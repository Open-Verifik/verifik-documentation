---
id: smartaccess
title: SmartAccess
description: A no-code solution to manage access to your platform securely and efficiently
slug: /smartaccess
---

# SmartAccess

**SmartAccess** is a no-code solution designed to provide secure and seamless passwordless logins for users. This platform enables businesses to offer various authentication methods, including email, phone, and biometric verification, ensuring a user-friendly and secure experience. With SmartAccess, companies can easily integrate these authentication methods without the need for complex coding or infrastructure development.

<img src="/img/smartaccess/smartaccess-overview.png" alt="SmartAccess Overview" />

## Key Features

### 1. Passwordless Authentication

SmartAccess supports multiple methods of passwordless authentication to enhance security and user experience:

* **Email Verification:** Once an email address is provided, a one-time password (OTP) is sent to the email provider to authenticate the end user.
* **Phone Verification:** Once a phone number is provided, a one-time password (OTP) is sent via SMS or WhatsApp to authenticate the end user.
* **FIDO2 / WebAuthn Passkeys:** Hardware-backed Face ID, Touch ID, Windows Hello, and security key authentication (`acr: "aal2"`).
* **Real Magic Links:** Single-use cryptographic email sign-in links with optional same-browser cookie binding and configurable TTL.
* **RFC 6238 TOTP Authenticator MFA:** Optional or required authenticator-app second factor (Google Authenticator, 1Password, Authy) with 10 single-use recovery codes and operator MFA reset.
* **Biometric Authentication:** By combining facial recognition (FR) and liveness detection (LD), users can safely verify their identity and give proof of humanity.

### Standards-Based Auth Engine & Developer Guides

SmartAccess includes a full standards-based identity layer and modular SDKs out of the box:

* **[SmartAccess SDKs (`@verifik/access*`)](/access/sdks):** Official packages for [Core JS/TS (`/access/sdks/core`)](/access/sdks/core), [React (`/access/sdks/react`)](/access/sdks/react), [Next.js (`/access/sdks/nextjs`)](/access/sdks/nextjs), and [Angular (`/access/sdks/angular`)](/access/sdks/angular).
* **[Console Setup Wizard & Playground](/access/console-setup-and-playground):** Launch in under 30 seconds with optional DPO, one-click `/smart-access-callback` testing, Step-Up Playground, and expanded Login Records Inspector.
* **[OAuth 2.0 / OIDC Provider & ES256 JWKS](/access/oidc-and-jwks):** Standard discovery (`/.well-known/openid-configuration`), rotating ES256 keys (`/.well-known/jwks.json`), Authorization Code + PKCE (`S256`), and refresh token rotation with automatic reuse detection.
* **[Passkeys, Magic Links & TOTP MFA](/access/passkeys-magic-links-mfa):** End-to-end APIs for WebAuthn passkeys, magic links, and AAL2 TOTP MFA enforcement.
* **[Hosted Security Portal & Self-Service APIs](/access/security-portal):** End-user `/account/security` portal for self-service sessions, passkeys, and TOTP MFA.
* **[GA Step-Up Authentication API](/access/step-up-authentication)** & **[Step-Up Verification Methods](/access/step-up-methods):** Action-bound AAL2 challenges across 5 factors (`passkey`, `totp`, `face_liveness`, `human_id`, `kyc`).
* **[Unified Auth Users, Sessions & Signed Webhooks](/access/users-sessions-webhooks):** Per-project user directory with block/unblock and GDPR erasure, configurable session policies, and HMAC-SHA256 signed `auth.*` webhooks.

### 2. Flexible Configuration

SmartAccess allows businesses to configure the authentication process to their specific needs. Configure the minimum liveness and search scores for biometric verification, choose between fast or accurate search options, and prompt end users to enroll in **Biometric Authentication** for a smoother experience.

### 3. Database Integration

Integrating your existing customer database with SmartAccess is straightforward. Businesses can connect their databases through APIs or upload customer data using CSV files. The platform also provides a testing feature to ensure the API connection is correctly configured.

### 4. Customization Options

SmartAccess offers extensive customization options to match your branding requirements:

* **Logo and Image Upload:** Personalize the project by uploading your company's logo and relevant images.
* **Color Customization:** Adjust the color scheme of the authentication interface to align with your brand's identity.

### 5. Team Management

SmartAccess includes a simple yet effective team management system, allowing project owners to invite and assign roles to team members within the platform. This ensures that the right people have the right access levels to manage and monitor the authentication process.

### 6. Real-time Preview

Businesses can preview how their authentication process will look to end-users before finalizing the setup, ensuring that all configurations and customizations meet their expectations.

## Pricing {#pricing}

**The first 50,000 people who sign in each month are free, on every plan and on Pay-as-you-go.** Passkey and magic link sign-ins have no per-sign-in fee. Email, SMS and WhatsApp codes are paid from your credits. Add **HumanID** when you need proof that a real, verified person is signing in, and choose how you pay for it: per active user or per check.

| Plan | Free people / month | Each person above 50,000 | HumanID per active user / month | HumanID per check | HumanID discount |
| --- | ---: | ---: | ---: | ---: | ---: |
| **Pay-as-you-go** | 50,000 | `$0.02` | `$0.20` | `$0.10` | — |
| **SmartBasic** | 50,000 | `$0.015` (25% off) | `$0.19` | `$0.095` | 5% off |
| **SmartPlus** | 50,000 | `$0.012` (40% off) | `$0.17` | `$0.085` | 15% off |
| **SmartBusiness** | 50,000 | `$0.009` (55% off) | `$0.15` | `$0.075` | 25% off |
| **SmartEnterprise** | 50,000 | `$0.005` (75% off) | `$0.14` | `$0.07` | 30% off |

Each paid plan's monthly fee also comes back as credits that you can spend on any Verifik product. See [Plans & Pricing](/plans-and-pricing#smartaccess-pricing) for the plan fees.

### What counts as a person

* A person is counted **once per project per calendar month (UTC)**, however many times they sign in and whichever method they use (email, phone, magic link or passkey).
* The 50,000 free people apply to your whole account each month. Above that, the rate for each extra person is your plan's rate, and the usage page shows the estimated amount.
* People who sign in with HumanID do not count toward the 50,000. They are billed through HumanID only.
* Sandbox sign-ins are never counted.

### HumanID: per active user or per check

| Billing mode | What you pay | Best when |
| --- | --- | --- |
| **Per active user** (recommended, default) | One charge per person per calendar month, with unlimited HumanID sign-ins that month. `$0.20` on Pay-as-you-go, down to `$0.14` on SmartEnterprise. | People sign in with HumanID three or more times a month |
| **Per check** | One charge for each successful HumanID sign-in. `$0.10` on Pay-as-you-go, down to `$0.07` on SmartEnterprise. | People sign in with HumanID once a month or less |

An active user always costs exactly the same as two checks. Two sign-ins in a month cost the same either way, and **from the third sign-in, per active user is cheaper on every plan**.

| HumanID sign-ins per person in a month | Per active user | Per check |
| ---: | ---: | ---: |
| 1 | `$0.20` | `$0.10` |
| 2 | `$0.20` | `$0.20` |
| 3 | `$0.20` | `$0.30` |
| 8 | `$0.20` | `$0.80` |

*Pay-as-you-go prices. The same ratio holds on every plan.*

:::tip Example
1,000 people who each sign in with HumanID 8 times a month cost **$200** per active user or **$800** per check on Pay-as-you-go. On SmartBusiness the same month costs **$150** per active user.
:::

### Choosing the billing mode (`humanIdBilling`)

Each project stores its choice in `loginSettings.humanIdBilling`. Set it in the **Login Methods** step of the project setup, next to the HumanID method.

| Value | Meaning |
| --- | --- |
| `"active_user"` | Default. One charge per person per calendar month. |
| `"per_check"` | One charge for each successful HumanID sign-in. |

```json
{
  "loginSettings": {
    "allowDirectHumanIdInput": true,
    "humanIdBilling": "active_user"
  }
}
```

### Billing rules

* An active user is one HumanID. A person with two HumanIDs counts as two active users.
* HumanID sign-ins are paid from the credits of the account that owns the project.
* Months follow the UTC calendar. An active user is charged at their first HumanID sign-in of the month and again only at their first HumanID sign-in of a later month.
* A person already billed as a HumanID active user through the HumanID API in the same month is not billed a second time.
* Sandbox and demo sign-ins are never charged.
* Only a successful HumanID sign-in is charged. A failed check, including a face that does not match, is never charged.
* If the account's credits cannot cover a HumanID sign-in, the request returns `402 insufficient_credits`. In per active user mode, a person already paid for that month can still sign in. Paid plans can go up to `$2` below zero, and Pay-as-you-go cannot. Passkey and magic link sign-ins are not charged and keep working. Email, SMS and WhatsApp codes also need credits.

## Getting Started

### 1. Basic Configuration

<img src="/img/smartaccess/basic-configuration.png" alt="Basic Configuration" />

In the **Basic Configuration** step, you will lay the foundation for your SmartAccess project. This step involves entering crucial project information that will dictate how your authentication processes are managed and what users can expect. Here's what you can customize:

* **Project Name:** Start by giving your project a unique and descriptive name. This will help you identify and manage your projects easily, especially if you plan to run multiple projects through SmartAccess.
* **Allowed Countries:** SmartAccess allows you to specify which countries your project will support. You can choose from a wide range of countries, ensuring that your authentication services are tailored to the geographical regions where your users are located. This feature is particularly useful for businesses with an international presence, as it allows you to comply with local regulations and standards.
* **Contact Information (Optional):** Open the collapsible **Compliance / DPO (Optional)** section if you want to enter your Data Protection Officer (DPO) name, email, and address. DPO fields are optional on new projects so you can complete Step 0 in under 30 seconds and fill compliance details later.
* **Privacy Policy & Terms and Conditions URLs:** SmartAccess gives you the flexibility to link to your existing Privacy Policy and Terms and Conditions. This step ensures that users are fully informed about how their data will be used and the terms under which they can use your services. You can update these links at any time, providing agility to adapt to evolving legal requirements or company policies.

This initial setup provides a solid base, ensuring that all subsequent steps align with your project's specific needs and regulatory obligations.

### 2. Configure Login Methods

<img src="/img/smartaccess/login-methods.png" alt="Configure Login Methods" />

The **Login Methods** step is where you define how your users will authenticate themselves. SmartAccess offers a robust range of options that you can customize extensively to meet your business requirements:

* **Email Verification:** Enable or disable email OTP authentication and customize per-language OTP email templates (copy, colors, or custom HTML) to match your brand.
* **Phone Verification:** SmartAccess supports phone-based verification via SMS and WhatsApp. Choose SMS, WhatsApp, or both depending on your user base, with automatic WhatsApp-to-SMS fallback when enabled on your project.
* **Zero-Knowledge HumanID / HumanAuthn:** Enable **HumanAuthn (Zero-Knowledge HumanID)** directly from the unified Login Methods grid (`loginSettings.allowDirectHumanIdInput`) or link a HumanAuthn project to authenticate users via 1:1 cryptographic face verification without storing central biometric templates (supports `cloud`, `ipfs`, or zero-storage `none` QR/proof modes). HumanID sign-in requires a linked, active HumanID source on the project.
* **HumanID billing:** When HumanID is on, choose **Per active user** (recommended and preselected) or **Per check**. The choice is saved as `loginSettings.humanIdBilling`. See [Pricing](#pricing) to compare the two.
* **Biometric Step-Up:** Enable `requireBiometricStepUp` to require a live facial liveness verification after Email or Phone OTP before a full session is unlocked.
* **Linked SmartEnroll KYC/KYB Projects:** Resolve identities directly against completed SmartEnroll onboarding or business registrations across linked projects.

#### Biometric Authentication

<img src="/img/smartaccess/biometric-authentication.png" alt="Biometric Authentication" />

* **Biometric Authentication:** The platform's biometric capabilities allow users to log in using facial recognition. You have significant control over how this process works:
  * **Liveness Score:** Customize the threshold for liveness detection. This score determines how stringent the system is in verifying that the biometric input is from a live person, not a static image or video.
  * **Search Score:** This score sets the accuracy in search criteria (1:N) of facial recognition. A higher score means higher security, stricter matching criteria, and demands a higher resemblance to the user in order to gain access. The recommended score for optimal performance is 85%.

<img src="/img/smartaccess/biometric-scores.png" alt="Biometric Scores Configuration" />

SmartAccess also includes an option to **Recommend Face Registration** every time a user accesses the project without prior biometric registration. This ensures that users are consistently encouraged to enroll in the most secure authentication method available.

### 3. Connect to Your Database

<img src="/img/smartaccess/connect-database.png" alt="Connect to Your Database" />

The **Connect Database** step is crucial for integrating SmartAccess with your existing user data. This step offers considerable flexibility, allowing you to connect your project to different data sources and ensure seamless operation:

* **API Integration:** Link your customer database with SmartAccess via an API. You'll need to provide the API URL and specify the data type you wish to query (e.g. email, phone number). SmartAccess offers a built-in test feature that allows you to check if the API is correctly linked. This test function is highly customizable—you can simulate different data queries to ensure your system is prepared for real-world use.
* **CSV Upload:** For those who prefer or require it, SmartAccess also supports the bulk upload of customer data through CSV files. This method is ideal for companies transitioning from older systems or those without a readily available API. Once uploaded, the system processes the CSV data, making it instantly accessible for authentication purposes.

<img src="/img/smartaccess/csv-template.png" alt="CSV Template Download" />

**Download/Upload Template.** After downloading the template, fill out the CSV file with the correct criteria and then upload and make final edits.

<img src="/img/smartaccess/csv-upload.png" alt="CSV Upload Process" />

<img src="/img/smartaccess/csv-data.png" alt="CSV Data Processing" />

* **Webhook Configuration:** Establish a webhook that will handle real-time communication between SmartAccess and your backend. This step is customizable based on the specific events you want to monitor (e.g. successful logins, failed attempts, etc.). You can link the webhook to your alert system, enabling immediate responses to critical security events.

<img src="/img/smartaccess/webhook-configuration.png" alt="Webhook Configuration" />

* **Redirect URL & One-Click Test Callback:** Set a redirection URL (and OAuth Redirect URIs) for your project to guide users back to your app after authentication. For instant testing, click **Use Verifik Test Callback** to populate `${origin}/smart-access-callback` (for example `https://verifik.app/smart-access-callback`) with one click.

<img src="/img/smartaccess/redirect-url.png" alt="Redirect URL Configuration" />

### 4. Customize the Interface

In the **Customize** step, you can fine-tune the appearance of your SmartAccess project to ensure it aligns perfectly with your brand's identity. This step offers a wide range of customization options:

* **Logo Upload:** Upload your company's logo to personalize the project interface. This logo will be prominently displayed across all user-facing pages, reinforcing brand recognition. SmartAccess accepts various image formats, ensuring compatibility with your branding assets.

<img src="/img/smartaccess/logo-upload.png" alt="Logo Upload" />

* **Image Customization:** Besides the logo, you can upload additional images to further enhance the visual appeal of your authentication pages. These images can be used to provide contextual information, showcase your products, or create a more engaging user experience.

<img src="/img/smartaccess/image-customization.png" alt="Image Customization" />

* **Color Scheme & Visual Presets:** Tailor the color scheme of your project (logo, cover image, background, buttons, title, and body colors with custom HEX codes) and choose from 6 hosted visual layout presets (`a`–`f`).

<img src="/img/smartaccess/color-scheme.png" alt="Color Scheme Customization" />

This step ensures that your authentication process is not only secure and efficient but also visually appealing and consistent with your overall brand presentation.

### 5. Team Management

In the **Team Management** step, SmartAccess provides a user-friendly interface for managing who can access and control various aspects of your project. This step is particularly important for ensuring that your team is aligned with their roles and responsibilities:

* **Invite Team Members:** You can easily invite team members to join the project. SmartAccess allows you to assign specific roles to each team member, such as Admin, Viewer, or Editor. Each role comes with its own set of permissions, ensuring that users only have access to the functionalities they need.
* **Manage Roles:** SmartAccess provides granular control over role assignments. For example, you can grant viewing rights to certain users who only need to monitor project performance, while giving full administrative rights to those who will manage configurations and integrations.
* **Project Ownership:** Define the project owner, who will have the highest level of control over the project. This person can make critical decisions, including adding or removing team members and changing fundamental project settings.

<img src="/img/smartaccess/team-management.png" alt="Team Management" />

This step ensures that your team is empowered to manage the authentication process effectively, while also maintaining strict control over who has access to sensitive project configurations.

### 6. Finalize and Publish

The **Finalize and Publish** step is where all your configurations and customizations come together. SmartAccess provides a final preview feature, allowing you to see exactly how the project will look and function from the user's perspective:

* **Project Preview:** Before publishing, you can walk through the entire authentication process as an end-user would experience it. This helps identify any last-minute changes or adjustments needed to optimize the user experience.
* **Publishing:** Once satisfied with the setup, simply click the "Publish" button to make the project live. SmartAccess immediately deploys your configurations, making the authentication services available to your users. If needed, you can unpublish the project later for additional adjustments.

This final step emphasizes the ease of use and flexibility that SmartAccess offers, allowing you to launch a fully customized, secure, and brand-consistent authentication solution with confidence.