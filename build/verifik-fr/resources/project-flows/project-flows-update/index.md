# Mettre à jour un flux de projet

> Mettre à jour la configuration des flux de projet destinés aux particuliers
> Canonical docs: https://docs.verifik.co/verifik-fr/resources/project-flows/project-flows-update/

### Endpoint

**PUT** `https://api.verifik.co/v3/project-flows/{id}`

Mettez à jour la configuration d'un flux de projet existant. Cet endpoint prend en charge les mises à jour partielles et concerne principalement les flux destinés aux particuliers.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Path Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `id` | `string` | Yes | — | Identifiant unique du flux de projet à mettre à jour |

### Example Path Parameters

```json
{
  "id": "id_123456"
}
```

### Example Request Body

```json
{
  "documents": {
    "attemptLimit": 5,
    "criminalHistoryVerification": true,
    "verificationMethods": [
      "SCAN_AGENT"
    ],
    "documentLiveness": {
      "enabled": true,
      "validateScreenReplay": true,
      "validatePrintedCopy": true,
      "validatePortraitSubstitution": true,
      "validateDigitalManipulation": true,
      "screenReplayCalibration": "REGULAR",
      "includeForensicReport": true
    },
    "documentTypes": [
      {
        "country": "United States",
        "configurations": [
          {
            "active": true,
            "documentCategory": "government_id"
          }
        ]
      }
    ]
  },
  "liveness": {
    "attemptLimit": 3,
    "minScore": 0.7,
    "kycType": "standard"
  },
  "humanAuthn": {
    "enabled": true,
    "mode": "human_id",
    "outputFormat": "qr_code",
    "tolerance": "REGULAR",
    "publicDataKeys": [
      "documentType",
      "country"
    ],
    "livenessAtCreation": true
  },
  "storage": {
    "provider": "cloud"
  }
}
```

### Sample Responses

#### 200

```json
{
  "data": {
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
      "showTermsAndConditions": true,
      "showPrivacyNotice": true,
      "additionalFields": [],
      "allowAdditionalFields": false
    },
    "documents": {
      "attemptLimit": 5,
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
            }
          ]
        }
      ]
    },
    "liveness": {
      "attemptLimit": 3,
      "minScore": 0.7,
      "searchMinScore": 0.85,
      "searchMode": "ACCURATE"
    },
    "steps": {
      "document": "mandatory",
      "liveness": "mandatory"
    },
    "integrations": {
      "redirectUrl": "https://example.com/success",
      "webhook": "64a1b2c3d4e5f6789012347",
      "source": "API",
      "strategy": "blacklist",
      "apiUrl": "https://api.example.com/check",
      "apiTestType": "email",
      "apiTestValue": "test@example.com"
    },
    "createdAt": "2023-07-01T10:00:00.000Z",
    "updatedAt": "2023-07-01T16:45:00.000Z"
  }
}
```

#### 400

```json
{
  "message": "Invalid project flow ID format",
  "code": "BadRequest",
  "status": 400,
  "timestamp": "2023-07-01T10:00:00.000Z"
}
```

#### 401/403

```json
{
  "message": "Access forbidden",
  "code": "Forbidden",
  "status": 401,
  "timestamp": "2023-07-01T10:00:00.000Z"
}
```

#### 401/403 (2)

```json
{
  "message": "Access forbidden",
  "code": "Forbidden",
  "status": 403,
  "timestamp": "2023-07-01T10:00:00.000Z"
}
```

#### 404

```json
{
  "message": "Project flow not found",
  "code": "NotFound",
  "status": 404,
  "timestamp": "2023-07-01T10:00:00.000Z"
}
```

### Remarques

- **Mises à jour partielles** : vous pouvez mettre à jour n'importe quelle combinaison de champs. Seuls les champs indiqués sont modifiés ; les autres restent inchangés.
- **Champs modifiables** : `status`, `target`, `type`, `version`, `signUpForm`, `documents` (y compris `documents.documentLiveness`), `liveness` (y compris `kycType`), `humanAuthn`, `storage` (`provider`: `"ipfs" | "cloud" | "none"`), `onboardingSettings`, `steps`, `integrations`.
- **Configuration des documents** : `verificationMethods` est requis lorsque `steps.document` n'est pas "skip". `attemptLimit` doit être compris entre 1 et 5.
- **Configuration de la vivacité** : `minScore` doit être compris entre 0.52 et 0.9 ; `searchMinScore` entre 0.7 et 0.95 ; `attemptLimit` entre 1 et 5.
- **Configuration de l'intégration** : `apiUrl`, `apiTestType` et `apiTestValue` sont requis lorsque `source` vaut "API".
- **Flux actifs** : soyez prudent lorsque vous mettez à jour des flux de projet actifs, car les modifications peuvent affecter les utilisateurs en cours de processus.
- **Validation** : toutes les mises à jour sont validées par rapport à la configuration complète du flux de projet afin d'en garantir la cohérence et le bon fonctionnement.

Référence Markdown en texte brut

### Endpoint

```
PUT https://api.verifik.co/v3/project-flows/{id}
```

- Paramètres de chemin : `id`
