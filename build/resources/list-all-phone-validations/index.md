# List All Phone Validations

> Retrieve a list of all phone validations with optional filtering and pagination
> Canonical docs: https://docs.verifik.co/resources/list-all-phone-validations/

### Endpoint

**GET** `https://api.verifik.co/v2/phone-validations`

This service retrieves a list of all phone validations with optional filtering and pagination. You can filter by project, status, type, and other parameters to find specific phone validations.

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
| `status` | `String` | No | — | Filter by status: new, sent, validated, failed. |
| `type` | `String` | No | — | Filter by type: validation, login, onboarding. |
| `countryCode` | `String` | No | — | Filter by country code. Example: `+1`. |
| `phone` | `String` | No | — | Filter by phone number. |

### Example Query

```json
{
  "page": 1,
  "limit": 10,
  "status": "validated",
  "type": "validation",
  "countryCode": "+1",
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
      "_id": "phone_validation_123456789",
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
      "countryCode": "+1",
      "phone": "1234567890",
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

## Features

- **Complete Listing**: Retrieves all phone validations from your account
- **Pagination**: Support for pagination with page and limit control
- **Advanced Filtering**: Filter by project, status, type, country code and phone number
- **Data Population**: Include related information such as client and project data
- **Multiple States**: Filter by status (new, sent, validated, failed)
- **Country Codes**: Specific filtering by international country code
- **Multiple Languages**: Support for JavaScript, Python, PHP and Swift
- **Detailed Information**: Includes attempts, limits and validation timestamps

Plaintext Markdown Reference

### Endpoint

```
GET https://api.verifik.co/v2/phone-validations
```

- Query params: `page`, `limit`, `project`, `status`, `type`, `countryCode`, `phone`
