# Obtenir un projet

> Récupérer un projet précis par son ID
> Canonical docs: https://docs.verifik.co/verifik-fr/resources/projects/retrieve-a-project/

### Endpoint

**GET** `https://api.verifik.co/v3/projects/{id}`

Récupérez les informations détaillées d'un projet précis à partir de son ID.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Path Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `id` | `string` | Yes | — | Identifiant unique du projet |

### Example Path Parameters

```json
{
  "id": "id_123456"
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "_id": "64a1b2c3d4e5f6789012345",
    "name": "My KYC Project",
    "identifier": "my-kyc-project",
    "contactEmail": "admin@example.com",
    "privacyUrl": "https://example.com/privacy",
    "termsAndConditionsUrl": "https://example.com/terms",
    "status": "active",
    "currentStep": 6,
    "lastStep": 6,
    "demoMode": false,
    "demoOTP": null,
    "allowedCountries": [
      "United States",
      "Canada"
    ],
    "dataProtection": {
      "name": "John Doe",
      "email": "dpo@example.com",
      "address": "123 Main St",
      "address2": "Suite 100",
      "city": "New York",
      "country": "United States",
      "postalCode": "10001"
    },
    "branding": {
      "backgroundColor": "#01236D",
      "buttonColor": "#B2BDD3",
      "buttonTextColor": "#FFFFFF",
      "textColor": "#8091B6",
      "titleColor": "#000000",
      "logo": "https://example.com/logo.png",
      "image": "https://example.com/hero-image.png",
      "imageBackgroundColor": "white",
      "backgroundImage": null,
      "backgroundImageColor": ""
    },
    "projectFlows": [
      {
        "_id": "64a1b2c3d4e5f6789012346",
        "type": "onboarding",
        "target": "personal",
        "status": "active",
        "version": 3,
        "redirectUrl": "https://example.com/success",
        "webhookUrl": "https://example.com/webhook",
        "signUpForm": {
          "fullName": true,
          "fullNameStyle": "separate",
          "email": true,
          "emailGateway": "mailgun",
          "phone": true,
          "phoneGateway": "whatsapp",
          "countryCode": "US",
          "showTermsAndConditions": true,
          "showPrivacyNotice": true,
          "allowAdditionalFields": false,
          "additionalFields": []
        },
        "documents": {
          "attemptLimit": 3,
          "criminalHistoryVerification": true,
          "informationVerification": true,
          "screening": true,
          "verificationMethods": [
            "SCAN_PROMPT"
          ],
          "documentTypes": [
            {
              "country": "United States",
              "configurations": [
                {
                  "active": true,
                  "documentCategory": "government_id",
                  "documentTemplates": []
                },
                {
                  "active": true,
                  "documentCategory": "passport",
                  "documentTemplates": []
                }
              ]
            },
            {
              "country": "Canada",
              "configurations": [
                {
                  "active": true,
                  "documentCategory": "government_id",
                  "documentTemplates": []
                }
              ]
            }
          ]
        },
        "liveness": {
          "attemptLimit": 3,
          "minScore": 0.65,
          "searchMinScore": 0.8,
          "searchMode": "FAST"
        },
        "steps": {
          "document": "mandatory",
          "liveness": "mandatory"
        },
        "integrations": {
          "redirectUrl": "https://example.com/success",
          "webhook": "64a1b2c3d4e5f6789012347",
          "source": "NONE",
          "strategy": "none",
          "apiUrl": "",
          "apiTestType": "email",
          "apiTestValue": ""
        },
        "createdAt": "2023-07-01T10:00:00.000Z",
        "updatedAt": "2023-07-01T15:30:00.000Z"
      }
    ],
    "version": 2,
    "createdAt": "2023-07-01T10:00:00.000Z",
    "updatedAt": "2023-07-01T15:30:00.000Z"
  }
}
```

#### 400

```json
{
  "message": "Invalid project ID format",
  "code": "InvalidParameter"
}
```

#### 401/403

```json
{
  "message": "Access forbidden",
  "code": "Forbidden"
}
```

#### 404

```json
{
  "message": "Project not found",
  "code": "NotFound"
}
```

### Remarques

- **Flux de projet** : le tableau `projectFlows` contient tous les flux associés au projet. Pour les projets destinés aux particuliers, vous y trouverez généralement un seul flux d'onboarding.
- **Mode démo** : lorsque `demoMode` vaut true, le projet est configuré à des fins de test et peut se comporter différemment en production. Le champ `demoOTP` est chiffré, ou null hors mode démo.
- **Valeurs de statut** : le statut du projet peut être `draft`, `active` ou `paused`.
- **Étapes de configuration** : `currentStep` et `lastStep` indiquent l'avancement de la configuration du projet (étapes 0 à 6).
- **Image de marque** : configuration complète de la marque, avec couleurs, logos et images, pour personnaliser l'interface de vérification.
- **Protection des données** : les informations complètes du délégué à la protection des données (DPO) sont incluses pour répondre aux exigences de conformité.

Référence Markdown en texte brut

### Endpoint

```
GET https://api.verifik.co/v3/projects/{id}
```

- Paramètres de chemin : `id`
