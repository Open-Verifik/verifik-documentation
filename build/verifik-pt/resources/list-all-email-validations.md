# List All Email Validations

> Retrieve a list of all email validations with optional filtering and pagination
> Canonical docs: https://docs.verifik.co/verifik-pt/resources/list-all-email-validations/

### Endpoint

**GET** `https://api.verifik.co/v2/email-validations`

This service retrieves a list of all email validations with optional filtering and pagination. You can filter by project, status, type, and other parameters to find specific email validations.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `page` | `Number` | No | — | Page number for pagination (default: 1). |
| `limit` | `Number` | No | — | Number of records per page (default: 10, max: 100). |
| `project` | `String` | No | — | Filter by project ID. |
| `status` | `String` | No | — | Filter by status: new, sent, validated, expired, failed. |
| `type` | `String` | No | — | Filter by type: validation, login, onboarding, oneTimeLink. |
| `email` | `String` | No | — | Filter by email address. |

### Example Query

```json
{
  "page": 1,
  "limit": 10,
  "status": "validated",
  "type": "validation",
  "populates[]": [
    "client",
    "project"
  ]
}
```

### Sample Responses

#### 200

```json
{
  "success": true,
  "data": [
    {
      "_id": "email_validation_123456789",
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
      "status": "validated",
      "email": "user@example.com",
      "type": "validation",
      "validationMethod": "verificationCode",
      "expiresAt": "2024-01-15T11:30:00Z",
      "attempts": 1,
      "maxAttempts": 3,
      "createdAt": "2024-01-15T10:30:00Z",
      "updatedAt": "2024-01-15T10:32:00Z",
      "validatedAt": "2024-01-15T10:32:00Z"
    }
  ],
  "pagination": {
    "page": 1,
    "limit": 10,
    "total": 1,
    "pages": 1
  },
  "signature": {
    "dateTime": "April 11, 2023 12:25 PM",
    "message": "Certified by Verifik.co"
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

#### `Content-Type`

**Type:** String
**Required:** Required
**Value:** `application/json`

#### `Authorization`

**Type:** String
**Required:** Required
**Value:** `Bearer {YOUR_ACCESS_TOKEN}`

### Characteristics

- **Complete Listing**: Retrieves all email validations from your account
- **Pagination**: Support for pagination with page and limit control
- **Advanced Filtering**: Filter by project, status, type and email address
- **Data Population**: Includes related information such as client and project data
- **Multiple States**: Filter by status (new, sent, validated, expired, failed)
- **Multiple Languages**: Support for JavaScript, Python, PHP and Swift
- **Detailed Information**: Includes attempts, limits and validation timestamps

Referência Markdown em texto simples

### Endpoint

```
GET https://api.verifik.co/v2/email-validations
```

- Query params: `page`, `limit`, `project`, `status`, `type`, `email`
