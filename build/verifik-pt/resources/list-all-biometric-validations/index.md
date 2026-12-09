# List All Biometric Validations

> Retrieve a list of biometric validation records based on specified filters and parameters
> Canonical docs: https://docs.verifik.co/verifik-pt/resources/list-all-biometric-validations/

### Endpoint

**GET** `https://api.verifik.co/v2/biometric-validations`

Retrieves a list of biometric validation records based on specified filters and parameters.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `page` | `Number` | No | — | Page number (starts at 1). |
| `perPage` | `Number` | No | — | Items per page (default: 20). Example: `10`. |
| `offset` | `Number` | No | — | Alternative to page for skipping records. Example: `20`. |
| `populates[]` | `Array` | No | — | Fields to populate with related data. Example: `populates[]=client&populates[]=project`. |
| `whereclient` | `String` | No | — | Filter by client ID. Example: `where_client=507f1f77bcf86cd799439013`. |
| `wherestatus` | `String` | No | — | Filter by validation status. Example: `where_status=validated`. |
| `wheretype` | `String` | No | — | Filter by validation type. Example: `where_type=login`. |
| `wherelivenessSession` | `String` | No | — | Filter by liveness session ID. Example: `where_livenessSession=674de8df21c72be3cc42b8a7`. |

### Example Query

```json
{
  "page": 1,
  "perPage": 10,
  "populates[]": [
    "client",
    "project"
  ],
  "where_status": "validated",
  "where_type": "login",
  "sort": "-createdAt",
  "offset": "20",
  "whereclient": "where_client=507f1f77bcf86cd799439013",
  "wherestatus": "where_status=validated",
  "wheretype": "where_type=login",
  "wherelivenessSession": "where_livenessSession=674de8df21c72be3cc42b8a7"
}
```

### Sample Responses

#### 200

```json
{
  "success": true,
  "data": [
    {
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
      "status": "completed",
      "identifier": "user@example.com",
      "type": "login",
      "expiresAt": "2024-01-15T11:30:00Z",
      "requires2FA": false,
      "ipAddress": "192.168.1.1",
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
      "createdAt": "2024-01-15T10:30:00Z",
      "updatedAt": "2024-01-15T10:32:00Z",
      "completedAt": "2024-01-15T10:32:00Z"
    }
  ],
  "pagination": {
    "page": 1,
    "perPage": 10,
    "total": 1,
    "pages": 1
  }
}
```

#### 400

```json
{
  "success": false,
  "error": "Invalid query parameters",
  "code": "INVALID_PARAMETERS"
}
```

#### `where>_createdAt`

Type: String
Required: No

Filter records created after date.

Example: `where>_createdAt=2024-12-01`

#### `sort`

Type: String
Required: No

Sort order (prefix with `-` for descending).

Example: `sort=-createdAt`

Referência Markdown em texto simples

### Endpoint

```
GET https://api.verifik.co/v2/biometric-validations
```

- Query params: `page`, `perPage`, `offset`, `populates[]`, `whereclient`, `wherestatus`, `wheretype`, `wherelivenessSession`
