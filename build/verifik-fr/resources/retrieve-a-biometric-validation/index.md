# Récupérer une validation biométrique

> Récupérer une validation biométrique précise à partir de son identifiant unique
> Canonical docs: https://docs.verifik.co/verifik-fr/resources/retrieve-a-biometric-validation/

### Endpoint

**GET** `https://api.verifik.co/v2/biometric-validations/{id}`

Récupérez une validation biométrique précise à partir de son ObjectId unique, avec les scores de vivacité, les résultats de vérification et, en option, les relations développées.

- Lecture gratuite (0 crédit)
- Prend en charge populates[]

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Path Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `id` | `string` | Yes | — | ObjectId unique de la validation biométrique à récupérer. Example: `biometric_validation_123456789`. |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `populates[]` | `string[]` | No | — | Entités associées à développer dans la réponse. Values: `client`, `project`, `projectFlow`, `appRegistration`. |
| `where_status` | `string` | No | — | Filtre de statut facultatif. Values: `new`, `sent`, `validated`, `failed`, `expired`. |
| `where_type` | `string` | No | — | Filtre de type de validation facultatif. Values: `validation`, `login`, `onboarding`, `oneTimeLink`. |

### Example Path Parameters

```json
{
  "id": "biometric_validation_123456789"
}
```

### Example Query

```json
{
  "populates[]": [
    "client",
    "project",
    "projectFlow"
  ]
}
```

### Sample Responses

#### 200 OK

Validation biométrique avec relations développées et scores de vivacité.

```json
{
  "success": true,
  "data": {
    "_id": "biometric_validation_123456789",
    "client": {
      "_id": "client_123456789",
      "name": "Example Client",
      "email": "client@example.com"
    },
    "project": {
      "_id": "project_123456789",
      "name": "Example Project"
    },
    "projectFlow": {
      "_id": "flow_123456789",
      "name": "Example Flow",
      "type": "onboarding"
    },
    "livenessSession": "liveness_123456789",
    "appRegistration": "reg_123456789",
    "status": "validated",
    "identifier": "user@example.com",
    "type": "validation",
    "biometricData": {
      "quality": "good",
      "livenessScore": 0.95
    },
    "verificationResults": {
      "livenessDetection": "passed",
      "identityMatch": "passed",
      "qualityScore": 0.95,
      "antiSpoofing": "passed"
    },
    "riskScore": 0.05,
    "createdAt": "2026-12-09T10:30:00Z",
    "updatedAt": "2026-12-09T10:32:00Z"
  }
}
```

#### 404 Not Found

Validation biométrique introuvable.

```json
{
  "success": false,
  "error": "Biometric validation not found",
  "code": "BIOMETRIC_VALIDATION_NOT_FOUND"
}
```

Référence Markdown en texte brut

### Endpoint

```
GET https://api.verifik.co/v2/biometric-validations/{id}
```

- En-têtes : `Accept: application/json`, `Authorization: Bearer <token>`
- Paramètres de chemin : `id` (requis). Paramètres de requête : `populates[]`, `where_status`, `where_type`.
