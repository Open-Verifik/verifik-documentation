# Retrieve a Biometric Validation

> Retrieve a specific biometric validation record using its unique identifier
> Canonical docs: https://docs.verifik.co/resources/retrieve-a-biometric-validation/

### Endpoint

**GET** `https://api.verifik.co/v2/biometric-validations/{id}`

Retrieve a specific biometric validation record by its unique ObjectId, including liveness scores, verification results, and optional populated relationships.

- Free read call (0 credits)
- Supports populates[]

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Path Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `id` | `string` | Yes | — | Unique ObjectId of the biometric validation to retrieve. Example: `biometric_validation_123456789`. |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `populates[]` | `string[]` | No | — | Related entities to expand in the response. Values: `client`, `project`, `projectFlow`, `appRegistration`. |
| `where_status` | `string` | No | — | Optional status filter. Values: `new`, `sent`, `validated`, `failed`, `expired`. |
| `where_type` | `string` | No | — | Optional validation type filter. Values: `validation`, `login`, `onboarding`, `oneTimeLink`. |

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

Biometric validation record with populated relations and liveness scores.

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

Biometric validation record not found.

```json
{
  "success": false,
  "error": "Biometric validation not found",
  "code": "BIOMETRIC_VALIDATION_NOT_FOUND"
}
```

Plaintext Markdown Reference

### Endpoint

```
GET https://api.verifik.co/v2/biometric-validations/{id}
```

- Headers: `Accept: application/json`, `Authorization: Bearer <token>`
- Path params: `id` (required). Query params: `populates[]`, `where_status`, `where_type`.
