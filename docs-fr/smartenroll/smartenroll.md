---
id: smartenroll
title: "SmartEnroll"
description: "A no-code solution designed to provide secure and seamless user onboarding"
slug: /smartenroll
---

import { Mail, Phone, ScanFace, FileText, Database, Palette } from 'lucide-react';

# SmartEnroll

**SmartEnroll** is a no-code solution designed to provide secure and seamless user onboarding. The platform enables businesses to combine email, phone, and biometric verification, document validation, AML screening, document tampering checks, and more in one branded flow—without complex custom UI development.

:::tip Hébergé ou auto-hébergé
Use this guide to configure a **hosted SmartEnroll flow** in [Smart-Agent](https://ai.verifik.co/smart-enroll/projects). Need full backend control or custom frontend UI? See [SmartEnroll API Companion](/smartenroll/api-companion) and [SmartEnroll Self-Hosted](/verifik-fr/smart-enroll-self-hosted).
:::

## Présentation

SmartEnroll provides a comprehensive KYC (Know Your Customer) solution that streamlines the user onboarding process while maintaining the highest security standards. The platform offers a complete suite of verification tools — including **Document Liveness** in Step 2 and integrated **HumanID (HumanAuthn)** zero-knowledge biometric credentials — that can be customized via the dashboard, REST API, or [Verifik MCP](/verifik-fr/ai/mcp).

:::info HumanID (HumanAuthn) Is Now Unified Inside SmartEnroll
**HumanAuthn** is now built directly into SmartEnroll ProjectFlows (`projectFlow.humanAuthn`, `projectFlow.liveness.kycType`, and `projectFlow.storage.provider: "ipfs" | "cloud" | "none"`). When enabled, completing a SmartEnroll flow automatically mints a privacy-preserving **HumanID** credential (attached to `AppRegistration.zelfKey` and emitted on `onboarding_app_registration_completed`) without running a separate product flow.
:::

:::tip Step 2 Automatic Document Liveness
Enable `projectFlow.documents.documentLiveness` to run 4-pipeline presentation attack detection (Screen Replay, Printed Copy, Portrait Substitution, Digital Manipulation) automatically during document capture. Failed checks emit `onboarding_document_liveness_failed` before returning HTTP `409 document_liveness_failed`; passing checks attach the `documentLiveness` forensic summary directly to the `DocumentValidation` record.
:::

## Fonctionnalités principales

<div className="row">
  <div className="col col--4">
    <div className="card">
      <div className="card__header">
        <h3><Mail size={20} style={{display: 'inline', marginRight: '8px'}} />Email Verification</h3>
      </div>
      <div className="card__body">
        <p>Validate email addresses with OTP verification to ensure authentic user registration.</p>
      </div>
    </div>
  </div>
  <div className="col col--4">
    <div className="card">
      <div className="card__header">
        <h3><Phone size={20} style={{display: 'inline', marginRight: '8px'}} />Phone Verification</h3>
      </div>
      <div className="card__body">
        <p>Verify phone numbers via SMS and WhatsApp for secure user authentication.</p>
      </div>
    </div>
  </div>
  <div className="col col--4">
    <div className="card">
      <div className="card__header">
        <h3><ScanFace size={20} style={{display: 'inline', marginRight: '8px'}} />Biometric Verification</h3>
      </div>
      <div className="card__body">
        <p>Advanced facial recognition and liveness detection for secure identity verification.</p>
      </div>
    </div>
  </div>
</div>

<div className="row">
  <div className="col col--4">
    <div className="card">
      <div className="card__header">
        <h3><FileText size={20} style={{display: 'inline', marginRight: '8px'}} />Document Scanning &amp; Liveness</h3>
      </div>
      <div className="card__body">
        <p>Scan government-issued documents and detect screen replays, printed copies, portrait swaps, and digital edits with <a href="/verifik-fr/resources/document-liveness">Document Liveness</a>.</p>
      </div>
    </div>
  </div>
  <div className="col col--4">
    <div className="card">
      <div className="card__header">
        <h3><Database size={20} style={{display: 'inline', marginRight: '8px'}} />Database Screening</h3>
      </div>
      <div className="card__body">
        <p>Comprehensive background checks against government databases and blacklists.</p>
      </div>
    </div>
  </div>
  <div className="col col--4">
    <div className="card">
      <div className="card__header">
        <h3><Palette size={20} style={{display: 'inline', marginRight: '8px'}} />Custom Branding</h3>
      </div>
      <div className="card__body">
        <p>Fully customizable interface to match your brand identity and requirements.</p>
      </div>
    </div>
  </div>
</div>

---

## Guide de configuration

Follow these 7 steps to configure your SmartEnroll project:

### 1. Configuration de base

<img src="/img/smartenroll/smart-enroll-basic-setup.png" alt="Configuration de base" />

#### Project Information

This section is where the core project settings are configured. Each field serves a specific purpose:

-   **Project Name**: This is a required field where the user enters the name of their project. It will be used across all references to the project within the Verifik ecosystem.
-   **Allowed Countries**: This is where users specify which countries their KYC process will be applicable to. You can select specific countries or choose **All** (World) to allow enrollment from every country. This allow-list is separate from document acceptance (configured in the Documents step).
-   **Email**: The email address associated with the project. This is the contact point for all correspondence related to this project.
-   **Privacy Policy (URL)**: A mandatory field where users provide a link to their Privacy Policy document. This ensures compliance with local and international data protection laws.
-   **Terms and Conditions (URL)**: A field where the user provides a URL to their Terms and Conditions, which will be shown to the end users during the KYC process.

#### Data Protection Officer (DPO) Contact Information:

-   **Owner's Name**: The legal representative of the project or the designated Data Protection Officer's name.
-   **Email**: The email address of the person responsible for data protection and compliance.
-   **Address**: The primary address (optional).
-   **Country, City, Postal Code**: Location details for the Data Protection Officer, which might be required for regulatory purposes.

:::tip Remarque importante
This setup phase ensures all legal and basic configurations are aligned before the project can proceed to the next step.
:::

---

### 2. Formulaire d'inscription

<img src="/img/smartenroll/smart-enroll-signup.png" alt="Configuration du formulaire d'inscription" />

In this step, users configure the fields they want to collect from end-users during the signup process.

-   **Full Name**: The system allows for flexibility in how names are captured. Users can choose between:
    -   First and last names together (a single input field).
    -   First and last names separated (two distinct input fields for each part of the name).
-   **Email**: You can opt to validate the email address by toggling between "Validate" or "Don't validate."
-   **Phone**: Users can decide if phone verification will be done via:
    -   WhatsApp
    -   SMS
    -   Both (WhatsApp and SMS)
    -   Don't validate (skip phone number validation).
-   **Show Terms and Conditions**: A toggle to display Terms and Conditions to the end-users during the signup process.
-   **Show Privacy Policies**: Similar to the Terms and Conditions, this toggle will show privacy policies at the signup stage.
-   **Role and Company**: The platform allows users to ask for additional optional fields like Role and Company information. These fields are toggled on or off based on the business's needs.

:::tip Remarque importante
This step provides flexibility in data collection while ensuring necessary legal agreements (Terms & Privacy Policies) are presented to the user.
:::

---

### 3. Document Scanning

<img src="/img/smartenroll/smart-enroll-documents.png" alt="Document Scanning Configuration" />

In this step, the user can configure document verification for identity validation.

-   **Valid Documents**: The platform supports scanning and verifying various government-issued documents. Users can select which types of documents are acceptable for their KYC process. Options typically include:
    -   Government Identity Document
    -   Passeport
    -   Permis de conduire
-   **Set an Attempt Limit**: This allows users to define how many failed document scans are permitted before the process is locked. The range is customizable, from 3 up to 10 attempts. This is critical for controlling potential fraudulent attempts and ensuring efficient resource use.

<img src="/img/smartenroll/smart-enroll-documents-verification-methods.png" alt="Document Verification Methods" />

-   **ID Verification Methods**:
    -   **Option 1**: Upload a digital copy of an ID document.
    -   **Option 2**: Use the device's camera to scan the physical ID for real-time verification.
-   **Filtrage de bases de données** : des contrôles supplémentaires peuvent être effectués dans les bases de données publiques. Vous pouvez ajouter :
    -   **ID Verification with Government Sources**: Compares the extracted information with official records to verify the authenticity of the document.
    -   **Criminal Record Check**: Queries databases to see if the individual has a criminal record.

:::tip Remarque importante
This step is where the user sets up verification methods to authenticate documents with an additional layer of security via external checks.
:::

:::info Allowed countries vs document countries
**Allowed countries** (Basic setup) control who can enroll. **Document countries** (this step) control which countries and document categories you accept. There is no single toggle that auto-creates document configurations for every country—add one country block at a time and enable only categories that have catalog templates.
:::

:::warning Empty catalog is per category
“No documents found for this country in the catalog” applies to a **specific category** (Government ID, License, or Passport), not necessarily the whole country. For example, the **United States** may show no Government ID templates while many **state driver licenses** are available under **License**. Leave empty categories inactive; enable License (or Passport) when those templates appear. If a country row is incomplete or the country dropdown is blank, the setup form will block save until you pick a country and keep at least one valid active category.
:::

---

### 4. Enregistrement biométrique

<img src="/img/smartenroll/smart-enroll-liveness.png" alt="Configuration de l'enregistrement biométrique" />

**Biometric Registration:** This is the biometric verification part of the flow, where a user's face is checked to confirm their presence during the onboarding process.

-   **Set an Attempt Limit**: Specifies how many times a user can fail liveness detection before being blocked from continuing. The allowed attempts can be customized from 3 to 10.
-   **Liveness Score:** Customize the threshold for liveness detection. This score determines how stringent the system is in verifying that the biometric input is from a live person, not a static image or video. The default recommendation is 50%, which ensures the liveness check works optimally on most devices.
-   **Compare Score:** This score sets the accuracy of comparing (1:1) the face of the end user to the document provided. A higher score means more security, stricter matching criteria, and demands a higher resemblance to the user in order to gain access. The hosted default / recommended value is **85% (`0.85`)**. Hosted SmartEnroll allows **`0.65`–`0.95`**. The direct face-recognition API accepts **`0.67`–`0.95`**. Printed ID portraits are often faded, scratched, or low-resolution — some Colombian cédulas are especially poor, and the same document-quality problem can appear in other countries. Live selfie vs printed photo scores lower than live-vs-live. Lowering toward **65% (`0.65`)** reduces false rejects of genuine users with bad document photos; it also raises false-accept risk. Keep `0.85` unless you see real users failing.

:::warning Avis de sécurité
Higher scores provide better security but may increase false rejection rates. Test with your user base to find the optimal balance. Server-side `cropFace` is not supported on face-recognition compare APIs—send face-focused images or crop client-side.
:::

For reading scores programmatically after enrollment (populates, webhooks, thresholds), see the [SmartEnroll API Companion](/smartenroll/api-companion).

---

### 5. Connecter une base de données

This step is critical for integrating your KYC process with external databases or using CSV files for lists, such as blacklists. This step offers flexibility based on the size, type, and frequency of updates to your data.

#### Blacklist Management: Uploading a CSV or Connecting via API

##### 1. Upload a Blacklist (CSV)

<img src="/img/smartenroll/csv-blacklist.png" alt="Import d'une liste noire CSV" />

-   **When to Use a CSV**:

    -   **Static or Small Lists**: CSV files are ideal when you have a fixed, smaller blacklist that doesn't change frequently. This can include cases where your blacklist is composed of a few hundred entries, such as known fraudulent individuals, or blocked entities, whose data will not change over time.
    -   **No Database or Simple System**: If your organization does not maintain a dynamic database or prefers not to deal with the complexity of database integration, a CSV upload provides an easy-to-use alternative. This is especially useful for small businesses or those with limited technical resources.
    -   **Offline Maintenance**: In environments where internet access may be limited, or for businesses that manually track their lists (e.g., using Excel or other offline tools), uploading a CSV allows for periodic updates without the need for a connected, always-online solution.

-   **Fonctionnement** :

    -   Users can upload a CSV file containing up to **500 entries per load**. These entries represent the individuals or entities you want to block from accessing your system.
    -   Once uploaded, the platform uses this blacklist to **restrict access** to anyone on the list, preventing them from completing the KYC process.

-   **Principaux avantages** :
    -   **Simplicity**: No need for API setup or a constantly updated database. Users can manage and upload CSVs as needed.
    -   **Low Maintenance**: Suitable for organizations that do not expect frequent changes or updates to their blacklists.
    -   **Cost-Effective**: No need for investing in additional infrastructure or services to manage databases dynamically.

##### 2. Connect with API: Dynamic Blacklist Management

<img src="/img/smartenroll/api-blacklist.png" alt="Connexion d'une liste noire par API" />

-   **When to Use an API**:

    -   **Dynamic and Frequently Updated Lists**: APIs are ideal for larger, dynamic blacklists that are constantly changing or need real-time updates. This could be the case for organizations that deal with a large volume of customer data or want to automatically sync with third-party systems to ensure their blacklist is always up to date.
    -   **Centralized Database**: For businesses that already maintain a centralized database or wish to connect their systems for real-time validation, API integration ensures that blacklist data is pulled and applied in real-time during the KYC process.
    -   **Multiple Sources**: If the blacklist needs to be compiled from multiple external sources or databases, an API allows you to integrate those systems seamlessly.

-   **Fonctionnement** :

    -   Users provide an **API endpoint** that the system will use to dynamically pull blacklist data.
    -   This ensures that every time a user attempts to sign up or complete the KYC process, the system queries the API to check whether that individual is on the blacklist.
    -   The API connection ensures that any changes made to your blacklist (additions or removals) are immediately reflected in the KYC process without requiring manual intervention.

-   **Principaux avantages** :
    -   **Real-Time Updates**: API connections ensure that your blacklist is always up to date, reflecting any changes or new entries as soon as they happen.
    -   **Efficiency**: For businesses that need to manage large-scale or frequently changing blacklists, APIs streamline the process, reducing manual work and potential errors.
    -   **Scalability**: As your business grows, the API connection can scale to accommodate larger datasets and integrate with other systems, making it ideal for more complex environments.

#### Intégrations

<img src="/img/smartenroll/smart-enroll-integrations.png" alt="Configuration des connexions du projet" />

**Intégration webhook :**

-   Users can also configure a **Webhook** to receive notifications every time a new entry is added, or someone attempts to access the system who is on the blacklist. This enhances the system's capability for real-time alerts and monitoring.

**URL de redirection :**

-   After completing the KYC process, users will be redirected to a specific URL that you configure. This URL can be customized based on your flow (e.g., redirection to a dashboard, further actions, or simply a thank-you page).

---

### 6. Customize the Style

<img src="/img/smartenroll/smart-enroll-user-interface.png" alt="Personnalisation du style" />

This section enables full customization of the KYC flow's visual elements:

-   **Logo**: Users can upload their company logo, which will be displayed throughout the KYC process.
-   **Image**: Users can upload additional images to accompany the KYC flow for a more personalized experience.
-   **Colors**: The interface allows users to select a color scheme to match their brand identity. Customizations include:
    -   Couleur du titre
    -   Couleur du texte
    -   Couleur des boutons
    -   Couleur d'arrière-plan
    -   Right Background Color (for specific UI components).
-   **Verification look**: Choose a design for the pages. The newest one is **Pass**, which works out the other colors from your button color. See [its screens](/verifik-fr/smartenroll/new-screens).

:::tip Remarque importante
Customization ensures that the Verifik Client App seamlessly aligns with the user's branding guidelines.
:::

---

### 7. Invite Your Staff

<img src="/img/smartenroll/smart-enroll-invite-members.png" alt="Invitation du personnel" />

-   **Project Members**: Users can manage their team by inviting team members to collaborate on the project. Each member can be assigned a specific role, such as "editor," allowing them certain permissions within the project.
-   **Invite Members**: This field enables users to search and invite new members from their workspace to join the project.

:::tip Remarque importante
This feature provides team collaboration and role management to enhance project efficiency.
:::

---

## Language and emails

### Langue de l'interface du participant

In **Basic setup**, set **Default language** on the project (for example Spanish). New enrollees who have not chosen a language yet open SmartEnroll / SmartAccess in that locale. Users can still switch anytime with the **language selector**; the choice is stored in the browser.

Priority: saved browser preference → project default language → browser locale → English.

### Langue des OTP / e-mails Verifik

Selecting **Español** (or another language) in the email template editor lets you **customize copy for that locale**. It does **not** by itself force all emails to Spanish.

En production, les e-mails d'OTP utilisent :

1. The `language` from the enrollee session / API request (SDK sends the active UI language), or
2. The project **Default language** when `language` is omitted, or
3. `en` as a last resort.

System Spanish defaults exist when the resolved language is `es`; custom Spanish copy under the Español tab is optional. Use **Send Test** on the Español tab to preview—that does not change production send language by itself.

:::note Langue du compte client
Changing the client account language in the Verifik admin does **not** drive SmartEnroll OTP email language.
:::

---

## Resume an incomplete enrollment

If a user starts hosted SmartEnroll and leaves before finishing, store the App Registration `_id` and later call `POST /v2/app-registrations/{id}/resend-link`. Redirect them to `data.link`. Do not reuse an expired create token or submit the sign-up form again with the same email — that shows **already registered**.

Full guide: [Resume an Incomplete Enrollment](/verifik-fr/smartenroll/resume). API: [Resend an App Registration Link](/verifik-fr/resources/app-registrations/resend-an-app-registration-link).

---

## Bonnes pratiques

### Recommandations de sécurité

1. **Set Appropriate Attempt Limits**: Configure attempt limits based on your security requirements and user experience needs.
2. **Use Recommended Scores**: Start with the recommended biometric scores and adjust based on your testing results.
3. **Regular Blacklist Updates**: Keep your blacklists current to maintain security effectiveness.
4. **Monitor Webhook Alerts**: Set up proper monitoring for webhook notifications to respond quickly to security events.

### Conseils pour l'expérience utilisateur

1. **Clear Instructions**: Provide clear instructions to users about what documents are acceptable.
2. **Mobile Optimization**: Ensure your KYC flow works well on mobile devices since many users complete onboarding on their phones.
3. **Brand Consistency**: Use customization options to maintain your brand identity throughout the process.
4. **Test Thoroughly**: Test the complete flow with different user scenarios before going live.

### Points de conformité à prendre en compte

1. **Data Protection**: Ensure your privacy policy and terms are comprehensive and compliant with local regulations.
2. **Documentation**: Keep records of your KYC process configuration for audit purposes.
3. **Regular Reviews**: Periodically review and update your KYC process to maintain compliance.

---

## Assistance

For technical support and implementation assistance, contact our support team or visit our developer portal.

:::tip Astuce
Start with the basic configuration and gradually add more verification steps as you become familiar with the platform.
:::

:::warning Important
Always test your KYC flow thoroughly in a sandbox environment before deploying to production.
:::
