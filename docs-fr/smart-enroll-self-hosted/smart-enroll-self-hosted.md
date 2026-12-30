---
id: smart-enroll-self-hosted
title: "SmartEnroll: Self Hosted"
sidebar_label: "SmartEnroll : auto-hébergé"
description: "Programmatic access to SmartEnroll functionality for custom KYC and onboarding flows"
slug: /smart-enroll-self-hosted
---

import { ClipboardList, Workflow, Palette, Link as LinkIcon, BarChart3, Shield } from 'lucide-react';
import CodeExamples from '@site/src/components/CodeExamples';
import ThemeToggle from '@site/src/components/ThemeToggle';

# SmartEnroll: Self-Hosted

The **SmartEnroll API** provides programmatic access to all SmartEnroll functionality, allowing you to build custom KYC and onboarding flows that integrate seamlessly with your existing systems. This solution is perfect for businesses that need more control over the user experience or want to integrate onboarding into their existing applications.

## Présentation

The SmartEnroll API enables you to create and manage KYC (Know Your Customer) projects programmatically, offering the same powerful verification capabilities as the SmartEnroll interface but with complete API control. Version 3 introduces a streamlined, step-by-step configuration process that makes it easier to build custom onboarding flows while maintaining flexibility and control.

Whether you're onboarding individuals (personal KYC) or businesses (business KYB), the SmartEnroll API provides a structured approach to collecting user information, verifying documents, performing biometric checks, and integrating with your existing systems.

## Fonctionnalités principales

<div className="features-grid">
  <div className="feature-card">
    <div className="card">
      <div className="card__header">
        <h3><ClipboardList size={20} style={{display: 'inline', marginRight: '8px'}} />Project Management</h3>
      </div>
      <div className="card__body">
        <p>Create and manage KYC projects with full control over configuration, branding, and verification steps.</p>
      </div>
    </div>
  </div>
  <div className="feature-card">
    <div className="card">
      <div className="card__header">
        <h3><Workflow size={20} style={{display: 'inline', marginRight: '8px'}} />Project Flows</h3>
      </div>
      <div className="card__body">
        <p>Configure verification flows with document scanning, biometric verification, and background checks.</p>
      </div>
    </div>
  </div>
  <div className="feature-card">
    <div className="card">
      <div className="card__header">
        <h3><Palette size={20} style={{display: 'inline', marginRight: '8px'}} />Custom Branding</h3>
      </div>
      <div className="card__body">
        <p>Fully customizable project branding to match your brand identity and user experience requirements.</p>
      </div>
    </div>
  </div>
  <div className="feature-card">
    <div className="card">
      <div className="card__header">
        <h3><LinkIcon size={20} style={{display: 'inline', marginRight: '8px'}} />API Integration</h3>
      </div>
      <div className="card__body">
        <p>Seamless integration with your existing systems through RESTful APIs and webhook notifications.</p>
      </div>
    </div>
  </div>
  <div className="feature-card">
    <div className="card">
      <div className="card__header">
        <h3><BarChart3 size={20} style={{display: 'inline', marginRight: '8px'}} />Real-time Updates</h3>
      </div>
      <div className="card__body">
        <p>Step-by-step project configuration with real-time updates and validation feedback.</p>
      </div>
    </div>
  </div>
  <div className="feature-card">
    <div className="card">
      <div className="card__header">
        <h3><Shield size={20} style={{display: 'inline', marginRight: '8px'}} />Security First</h3>
      </div>
      <div className="card__body">
        <p>Enterprise-grade security with JWT authentication and comprehensive data protection compliance.</p>
      </div>
    </div>
  </div>
</div>

---

## Premiers pas

### Authentification

All API requests require a valid JWT token. Include the token in the Authorization header:

```http
Authorization: Bearer <your_jwt_token>
```

### URL de base

-   **Production et mode sandbox** : `https://api.verifik.co`

:::tip Mode sandbox
There is no separate staging or sandbox host. All SmartEnroll API calls target `https://api.verifik.co`—toggle **Sandbox Mode** on your account in Smart-Agent to test without spending credits. See [MAU Metering & Sandbox Mode](/verifik-fr/access/usage-mau-and-sandbox).
:::

### Quick Start Example

Here's a simple example of how to list all projects using the API:

<CodeExamples
url="/v3/projects"
method="GET"
query={{
  page: 1,
  limit: 10
}}
/>

### Ressources de l'API

The SmartEnroll API provides two main resources:

#### Projets

Manage your KYC projects with complete control over configuration, branding, and verification settings.

-   **[List Projects](/verifik-fr/resources/projects/list-all-projects)** - Retrieve all projects
-   **[Get Project](/verifik-fr/resources/projects/retrieve-a-project)** - Get project details
-   **[Créer un projet](/verifik-fr/resources/projects/projects-create)** - Créez de nouveaux projets
-   **[Update Project](/verifik-fr/resources/projects/update-a-project)** - Update project configuration
-   **[Supprimer un projet](/verifik-fr/resources/projects/projects-delete)** - Supprimez des projets

#### Flux de projet

Configure verification flows and manage project-specific settings.

-   **[Update Project Flow](../resources/project-flows/project-flows-update)** - Update verification flow settings
-   **[Supprimer un flux de projet](../resources/project-flows/project-flows-delete)** - Supprimez des flux de projet

---

## Response Format

All API responses follow a consistent format:

### Success Response

```json
{
    "data": {
        // Response data
    },
    "total": 0,
    "limit": 0,
    "page": 0,
    "pages": 0
}
```

### Error Response

```json
{
    "message": "Error description",
    "code": "ERROR_CODE"
}
```

---

## Limites de débit

-   **Opérations sur les projets** : 100 requêtes par minute et par utilisateur
-   **Opérations sur les flux de projet** : 50 requêtes par minute et par utilisateur
-   **Document Verification**: 20 requests per minute per user
-   **Biometric Verification**: 10 requests per minute per user
-   **Vérifications d'antécédents** : 5 requêtes par minute et par utilisateur

---

## Building a KYC Project

SmartEnroll Version 3 provides a structured, 6-step workflow for creating personal KYC (Know Your Customer) projects. Each step builds upon the previous one, allowing you to configure your onboarding flow progressively.

### Comprendre les publics cibles des projets

Before you begin, it's important to understand the two types of projects:

-   **Personal (KYC)** - For onboarding individual users
-   **Business (KYB)** - For onboarding companies and their legal representatives _(covered in separate documentation)_

This guide focuses on **Personal KYC projects**.

---

## Étape 1 : configuration de base

The first step establishes the foundation of your KYC project. This includes basic project information, compliance details, and data protection settings required by privacy regulations.

### Ce que vous allez configurer

-   **Project Name** - A descriptive name for your KYC project
-   **Allowed Countries** - Countries where users can complete onboarding. Use specific country names or `"All"` to allow every country. This allow-list is separate from document acceptance (Step 3).
-   **Contact Email** - Email address for project-related communications
-   **Privacy & Terms URLs** - Links to your privacy policy and terms of service
-   **Data Protection Information** - Details about your Data Protection Officer (required for GDPR compliance)

### Example: Create a Basic Project

<CodeExamples
url="/projects"
method="POST"
body={{
    name: "Customer Onboarding - North America",
    allowedCountries: ["All"],
    contactEmail: "compliance@example.com",
    privacyUrl: "https://example.com/privacy",
    termsAndConditionsUrl: "https://example.com/terms",
    dataProtection: {
      name: "Jane Smith",
      email: "dpo@example.com",
      address: "123 Business Plaza",
      city: "New York",
      country: "United States",
      postalCode: "10001"
    },
    target: "personal"
  }}
/>

:::tip Data Protection Information
The `dataProtection` field is required for compliance with privacy regulations like GDPR. Ensure you provide accurate information about your Data Protection Officer or privacy contact.
:::

---

## Étape 2 : formulaire d'inscription

Configure what information to collect from users when they begin the onboarding process. This step determines the initial data collection before document verification.

### Ce que vous allez configurer

-   **Full Name Collection** - Whether to collect user's full name (required)
-   **Name Format** - Collect name as one field or separate first/last name fields
-   **Email Collection** - Whether to collect and verify email addresses
-   **Email Gateway** - How to send verification emails (Mailgun or none)
-   **Phone Collection** - Whether to collect and verify phone numbers
-   **Phone Gateway** - How to send verification codes (SMS, WhatsApp, both, or none)
-   **Additional Fields** - Custom fields specific to your business needs
-   **Privacy & Terms Display** - Whether to show consent checkboxes

### Example: Configure Sign-Up Form

<CodeExamples
url="/projects/{id}"
method="PUT"
params={{ id: "64a1b2c3d4e5f6789012345" }}
body={{
    projectFlow: {
      target: "personal",
      type: "onboarding",
      signUpForm: {
        fullName: true,
        fullNameStyle: "together",
        email: true,
        emailGateway: "mailgun",
        phone: true,
        phoneGateway: "sms",
        allowAdditionalFields: false,
        additionalFields: [],
        showPrivacyNotice: true,
        showTermsAndConditions: true
      }
    },
    projectFlowType: "onboarding"
  }}
/>

:::info Name Format Options

-   **together** - Single field for full name (e.g., "John Doe")
-   **separate** - Separate fields for first and last name

Choose based on your regional requirements and user experience preferences.
:::

---

## Step 3: Document Verification

Configure how users will verify their identity documents. This step is crucial for KYC compliance and identity verification.

### Ce que vous allez configurer

-   **Document Step Requirement** - Whether document verification is mandatory, optional, or skipped
-   **Attempt Limit** - Maximum number of upload attempts (1-5)
-   **Document Types** - Which documents to accept per country (government ID, passport, driver's license)
-   **Verification Methods** - How documents will be validated (scanning, upload, or both)
-   **Advanced Verification** - Additional checks like information verification, screening, or criminal history

### Document Categories

For personal KYC, you can configure these document types:

-   **government_id** - Cartes d'identité officielles
-   **passport** - Passeports internationaux
-   **license** - Permis de conduire

### Example: Configure Document Verification

<CodeExamples
url="/projects/{id}"
method="PUT"
params={{ id: "64a1b2c3d4e5f6789012345" }}
body={{
    projectFlow: {
      target: "personal",
      type: "onboarding",
      steps: {
        document: "mandatory"
      },
      documents: {
        attemptLimit: 3,
        verificationMethods: ["scan", "upload"],
        documentTypes: [
          {
            country: "United States",
            configurations: [
              {
                active: true,
                documentCategory: "government_id",
                documentTemplates: []
              },
              {
                active: true,
                documentCategory: "license",
                documentTemplates: []
              }
            ]
          },
          {
            country: "Canada",
            configurations: [
              {
                active: true,
                documentCategory: "government_id",
                documentTemplates: []
              }
            ]
          }
        ],
        screening: false,
        informationVerification: false,
        criminalHistoryVerification: false
      }
    },
    projectFlowType: "onboarding"
  }}
/>

:::warning Document Types Per Country
Each country must have at least one active document configuration when the document step is not skipped. Configure document types based on what's commonly used in each country. `"All"` in `allowedCountries` does **not** auto-create `documentTypes` rows—add one country block at a time.
:::

:::info Catalogue vide ou configuration incomplète
An empty catalog message means there are no approved prompt templates for that **country + category** (including global `World` templates). For example, **United States** often has no `government_id` templates but many state driver licenses under `license`. Incomplete configuration errors mean a country row has an empty `country` value or an active category with no valid templates—pick a country on every row and leave empty categories inactive.
:::

:::tip Languages and OTP emails
Set `defaultLanguage` on the project (for example `"es"`) so new enrollees and OTP emails use that locale when `language` is omitted. When creating an app registration or email validation via API, you can still pass `language: "es"` explicitly. The hosted SmartEnroll SDK uses project default language, then sends the enrollee’s active UI language on OTP requests. Customizing Spanish copy in the email template editor only stores overrides.
:::

### Exigences des étapes

-   **mandatory** - Users must complete document verification to proceed
-   **optional** - Users can choose to skip document verification
-   **skip** - Document verification is not included in the flow

---

## Étape 4 : détection de vivacité

Configure biometric verification to ensure users are physically present during onboarding. This step uses facial recognition and liveness detection to prevent fraud.

### Ce que vous allez configurer

-   **Liveness Step Requirement** - Whether biometric verification is mandatory, optional, or skipped
-   **Attempt Limit** - Maximum number of liveness verification attempts (1-5)
-   **Liveness Score** - Minimum score to confirm the user is live (0.52 - 0.90)
-   **Comparison Score** - Minimum score to match face with document photo (`0.65`–`0.95`; default `0.85`). Printed ID portraits (worn Colombian cédulas and similar documents in other countries) often score lower against a live selfie; `0.65` is the lowest hosted floor after you accept more false-accept risk.
-   **Search Mode** - Speed vs accuracy trade-off (FAST or ACCURATE)

### Example: Configure Liveness Detection

<CodeExamples
url="/projects/{id}"
method="PUT"
params={{ id: "64a1b2c3d4e5f6789012345" }}
body={{
    projectFlow: {
      target: "personal",
      type: "onboarding",
      steps: {
        liveness: "mandatory"
      },
      liveness: {
        attemptLimit: 3,
        minScore: 0.65,
        searchMinScore: 0.80,
        searchMode: "FAST"
      }
    },
    projectFlowType: "onboarding"
  }}
/>

:::tip Scores de vivacité

-   **minScore (0.65 recommended)** - Lower scores work with low-quality cameras but may increase false positives
-   **searchMinScore (0.80 recommended)** - Higher scores provide better face-to-document matching but require better image quality

Start with recommended values and adjust based on your security requirements and user experience feedback.
:::

### Modes de recherche

-   **FAST** - Optimized for speed, suitable for most use cases
-   **ACCURATE** - Slower but more precise, recommended for high-security applications

---

## Étape 5 : intégrations

Connect your KYC project to external systems, configure webhooks for real-time notifications, and set up post-onboarding redirects.

### Ce que vous allez configurer

-   **Redirect URL** - Where to send users after completing onboarding (required)
-   **Webhook** - Endpoint to receive real-time onboarding events
-   **Blacklist Integration** - Connect to external databases to prevent enrollment
-   **API Integration** - Link to your customer database for data validation

### Example: Configure Integrations

<CodeExamples
url="/projects/{id}"
method="PUT"
params={{ id: "64a1b2c3d4e5f6789012345" }}
body={{
    projectFlow: {
      target: "personal",
      type: "onboarding",
      integrations: {
        redirectUrl: "https://example.com/onboarding-complete",
        webhook: "64b2c3d4e5f678901234567",
        source: "NONE",
        strategy: "none",
        apiUrl: "",
        apiTestType: "email",
        apiTestValue: ""
      }
    },
    projectFlowType: "onboarding"
  }}
/>

:::info Intégration des listes noires
The blacklist feature allows you to connect an external database. Users found in this database will be prevented from completing onboarding. Set `source` to "API" or "CSV" and configure the appropriate connection details.
:::

### Sources d'intégration

-   **NONE** - Aucune intégration externe
-   **API** - Connect to a RESTful API endpoint
-   **CSV** - Upload a CSV file (coming soon)

### Stratégies d'intégration

-   **none** - Allow all users to enroll
-   **blacklist** - Prevent users found in external database from enrolling

---

## Étape 6 : personnalisation de l'interface utilisateur

Customize the visual appearance of your onboarding flow to match your brand identity. This step is optional but recommended for a seamless user experience.

### Ce que vous allez configurer

-   **Logo** - Your company logo (displayed at the top)
-   **Couleur d'arrière-plan** - Couleur principale de l'arrière-plan
-   **Couleur des boutons** - Couleur du bouton principal
-   **Button Text Color** - Text color for buttons
-   **Title Color** - Color for headings and titles
-   **Text Color** - Color for body text
-   **Image** - Background or decorative image
-   **Image Background Color** - Background color for the image area

### Example: Configure Branding

<CodeExamples
url="/projects/{id}"
method="PUT"
params={{ id: "64a1b2c3d4e5f6789012345" }}
body={{
    branding: {
      backgroundColor: "#ffffff",
      buttonColor: "#2563eb",
      buttonTextColor: "#ffffff",
      titleColor: "#1e293b",
      textColor: "#475569",
      imageBackgroundColor: "#f1f5f9",
      logo: "https://example.com/logo.png",
      image: "https://example.com/background.jpg"
    }
  }}
/>

:::tip Recommandations sur les couleurs

-   Use high contrast between text and backgrounds for accessibility
-   Test your color scheme on both desktop and mobile devices
-   Ensure button colors stand out from the background
-   Consider your brand guidelines when choosing colors
    :::

---

## Complete Project Example

Here's a complete example showing how to create a fully configured KYC project in a single request:

<CodeExamples
url="/projects"
method="POST"
body={{
    name: "Customer Onboarding - North America",
    allowedCountries: ["United States", "Canada"],
    contactEmail: "compliance@example.com",
    privacyUrl: "https://example.com/privacy",
    termsAndConditionsUrl: "https://example.com/terms",
    target: "personal",
    dataProtection: {
      name: "Jane Smith",
      email: "dpo@example.com",
      address: "123 Business Plaza",
      city: "New York",
      country: "United States",
      postalCode: "10001"
    },
    branding: {
      backgroundColor: "#ffffff",
      buttonColor: "#2563eb",
      buttonTextColor: "#ffffff",
      titleColor: "#1e293b",
      textColor: "#475569",
      imageBackgroundColor: "#f1f5f9",
      logo: "https://example.com/logo.png",
      image: ""
    },
    projectFlow: {
      target: "personal",
      type: "onboarding",
      status: "draft",
      version: 3,
      signUpForm: {
        fullName: true,
        fullNameStyle: "together",
        email: true,
        emailGateway: "mailgun",
        phone: true,
        phoneGateway: "sms",
        allowAdditionalFields: false,
        additionalFields: [],
        showPrivacyNotice: true,
        showTermsAndConditions: true
      },
      steps: {
        document: "mandatory",
        liveness: "mandatory"
      },
      documents: {
        attemptLimit: 3,
        verificationMethods: ["scan", "upload"],
        documentTypes: [
          {
            country: "United States",
            configurations: [
              {
                active: true,
                documentCategory: "government_id",
                documentTemplates: []
              }
            ]
          }
        ],
        screening: false,
        informationVerification: false,
        criminalHistoryVerification: false
      },
      liveness: {
        attemptLimit: 3,
        minScore: 0.65,
        searchMinScore: 0.80,
        searchMode: "FAST"
      },
      integrations: {
        redirectUrl: "https://example.com/onboarding-complete",
        webhook: null,
        source: "NONE",
        strategy: "none",
        apiUrl: "",
        apiTestType: "email",
        apiTestValue: ""
      }
    },
    projectFlowType: "onboarding"
  }}
/>

---

## Gestion du cycle de vie des projets

### Activating Your Project

Once you've configured all steps, change the project status to make it live:

<CodeExamples
url="/projects/{id}"
method="PUT"
params={{ id: "64a1b2c3d4e5f6789012345" }}
body={{
    status: "active",
    projectFlow: {
      status: "active"
    }
  }}
/>

### Project Status Values

-   **draft** - Project is being configured, not accessible to end users
-   **active** - Project is live and accepting user enrollments
-   **paused** - Project is temporarily disabled, no new enrollments accepted

:::warning Avant l'activation
Ensure all required steps are properly configured and tested before setting status to "active". Users will not be able to complete onboarding if required steps are missing or misconfigured.
:::

---

## Modèles d'intégration

### Configuration progressive

Build your project step-by-step, matching the SmartEnroll interface workflow:

1. **Create** the project with basic information
2. **Configurez** les champs du formulaire d'inscription
3. **Set up** document verification
4. **Activez** la détection de vivacité
5. **Connect** integrations and webhooks
6. **Customize** branding and appearance
7. **Activate** the project

This approach provides better error handling and validation at each step.

### Single-Request Configuration

Create a complete project in one API call if you have all configuration details prepared. This is ideal for:

-   Création automatisée de projets
-   Déploiements à partir de modèles
-   Migration from other systems

:::tip Bonne pratique
Use the progressive approach when building projects manually or through a user interface. Use the single-request approach for automation and templates.
:::

---

## Assistance

Pour obtenir une assistance technique et de l'aide sur la documentation de l'API :

-   **Documentation** : consultez notre [portail développeurs](https://docs.verifik.co)
-   **Assistance** : contactez notre équipe d'assistance
-   **Status**: Check our [API status page](https://ai.verifik.co/smart-monitor/status-check)

:::tip Obtenir de l'aide
When contacting support, include your project ID, API endpoint, and request/response details for faster assistance.
:::

:::warning Important
Always test your integration thoroughly in the development environment before deploying to production.
:::
