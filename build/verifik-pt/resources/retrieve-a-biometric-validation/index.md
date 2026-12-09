# Retrieve a Biometric Validation

> Retrieve a specific biometric validation record using its unique identifier
> Canonical docs: https://docs.verifik.co/verifik-pt/resources/retrieve-a-biometric-validation/

### Endpoint

**GET** `https://api.verifik.co/v2/biometric-validations/{id}`

A Biometric Validation is an instance within Verifik's system that allows you to process and validate user identities through facial recognition and liveness detection. This endpoint retrieves a specific biometric validation record by its unique identifier, including all associated data and relationships.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Path Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `id` | `string` | Yes | — | Unique id path parameter. |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `populates[]` | `Array` | No | — | Fields to populate with related data. Example: `populates[]=client&populates[]=project`. |
| `sort` | `String` | No | — | Sort order for results. Prefix with - for descending. Example: `-createdAt`. |
| `limit` | `Number` | No | — | Maximum number of results to return. Example: `10`. |
| `whereclient` | `String` | No | — | Filter by client ID. Example: `where_client=507f1f77bcf86cd799439013`. |
| `whereproject` | `String` | No | — | Filter by project ID. Example: `where_project=507f1f77bcf86cd799439011`. |
| `whereprojectFlow` | `String` | No | — | Filter by project flow ID. Example: `where_projectFlow=507f1f77bcf86cd799439015`. |
| `wherestatus` | `String` | No | — | Filter by validation status. Example: `where_status=validated`. |
| `wheretype` | `String` | No | — | Filter by validation type. Example: `where_type=login`. |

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
  ],
  "sort": "-createdAt",
  "limit": 10,
  "whereclient": "where_client=507f1f77bcf86cd799439013",
  "whereproject": "where_project=507f1f77bcf86cd799439011",
  "whereprojectFlow": "where_projectFlow=507f1f77bcf86cd799439015",
  "wherestatus": "where_status=validated",
  "wheretype": "where_type=login"
}
```

### Sample Responses

#### 200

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
      "name": "Example Project",
      "description": "Example project description"
    },
    "projectFlow": {
      "_id": "flow_123456789",
      "name": "Example Flow",
      "type": "onboarding"
    },
    "livenessSession": "liveness_123456789",
    "appRegistration": "reg_123456789",
    "status": "completed",
    "identifier": "user@example.com",
    "type": "validation",
    "expiresAt": "2024-01-15T11:30:00Z",
    "redirectUrl": "https://example.com/success",
    "webhookUrl": "https://example.com/webhook",
    "requires2FA": false,
    "ipAddress": "192.168.1.1",
    "sendViaEmail": true,
    "email": "user@example.com",
    "language": "en",
    "biometricData": {
      "faceImage": "base64_encoded_image",
      "template": "biometric_template_data",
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
    "createdAt": "2024-01-15T10:30:00Z",
    "updatedAt": "2024-01-15T10:32:00Z",
    "completedAt": "2024-01-15T10:32:00Z"
  }
}
```

#### 400

```json
{
  "success": false,
  "error": "Biometric validation not found",
  "code": "BIOMETRIC_VALIDATION_NOT_FOUND"
}
```

Referência Markdown em texto simples

### Endpoint

```
GET https://api.verifik.co/v2/biometric-validations/{id}
```

- Path params: `id`
- Query params: `populates[]`, `sort`, `limit`, `whereclient`, `whereproject`, `whereprojectFlow`, `wherestatus`, `wheretype`
