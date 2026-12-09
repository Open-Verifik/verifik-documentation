# List All Biometric Validations

> Retrieve a list of biometric validation records based on specified filters and parameters
> Canonical docs: https://docs.verifik.co/resources/list-all-biometric-validations/

### Endpoint

**GET** `https://api.verifik.co/v2/biometric-validations`

Retrieve a paginated, filterable list of biometric validation records owned by your authenticated client.

- Free read call (0 credits)
- Paginated & filterable

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `page` | `number` | No | `1` | Page number (starts at `1`). |
| `perPage` | `number` | No | `20` | Items per page. Example: `10`. |
| `offset` | `number` | No | — | Alternative to `page` for skipping records. |
| `populates[]` | `string[]` | No | — | Related entities to populate. Values: `client`, `project`, `projectFlow`. |
| `where_status` | `string` | No | — | Filter by validation status. Values: `new`, `sent`, `validated`, `failed`, `expired`. Example: `validated`. |
| `where_type` | `string` | No | — | Filter by validation type. Values: `validation`, `login`, `onboarding`, `oneTimeLink`. Example: `login`. |
| `where_livenessSession` | `string` | No | — | Filter by liveness session ObjectId. |
| `in_status` | `string[]` | No | — | Filter by multiple statuses (e.g. `in_status[]=validated&in_status[]=failed`). |
| `where>_createdAt` | `string` | No | — | Filter records created after an ISO date (e.g. `2026-12-01`). |
| `sort` | `string` | No | `-createdAt` | Sort order (prefix with `-` for descending). Example: `-createdAt`. |

### Example Query

```json
{
  "page": 1,
  "perPage": 10,
  "where_status": "validated",
  "where_type": "login",
  "sort": "-createdAt"
}
```

### Sample Responses

#### 200 OK

Paginated biometric validation list.

```json
{
  "success": true,
  "data": [
    {
      "_id": "biometric_validation_123456789",
      "status": "validated",
      "identifier": "user@example.com",
      "type": "login",
      "livenessScore": 0.95,
      "riskScore": 0.05,
      "createdAt": "2026-12-09T10:30:00Z",
      "updatedAt": "2026-12-09T10:32:00Z"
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

#### 401 Unauthorized

Missing or invalid Bearer token.

```json
{
  "code": "UNAUTHORIZED",
  "message": "Authentication required"
}
```

Plaintext Markdown Reference

### Endpoint

```
GET https://api.verifik.co/v2/biometric-validations
```

- Headers: `Accept: application/json`, `Authorization: Bearer <token>`
- Query params: `page`, `perPage`, `offset`, `populates[]`, `where_status`, `where_type`, `where_livenessSession`, `in_status`, `where>_createdAt`, `sort`.
