# List All Support Tickets

> Retrieve a list of all support tickets with optional filtering and pagination
> Canonical docs: https://docs.verifik.co/verifik-pt/resources/list-all-support-tickets/

### Endpoint

**GET** `https://api.verifik.co/v2/support-tickets`

Retrieve a list of support tickets with optional filtering and pagination.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `page` | `number` | No | — | Page number for pagination. Example: `1`. |
| `limit` | `number` | No | — | Number of items per page. Example: `10`. |
| `status` | `string` | No | — | Filter by ticket status. Example: `open`. |
| `category` | `string` | No | — | Filter by ticket category. Example: `technical`. |
| `priority` | `string` | No | — | Filter by ticket priority. Example: `high`. |

### Example Query

```json
{
  "page": 1,
  "limit": 10,
  "status": "open",
  "category": "technical",
  "priority": "high",
  "countByStatus": true
}
```

### Sample Responses

#### 200 OK

```json
{
  "success": true,
  "data": [
    {
      "_id": "support_ticket_123456789",
      "title": "API Integration Issue",
      "description": "Having trouble integrating the biometric validation API...",
      "status": "open",
      "priority": "high",
      "category": "technical",
      "client": "client_123456789",
      "assignedTo": null,
      "tags": [
        "api",
        "authentication",
        "biometric"
      ],
      "createdAt": "2024-01-15T10:30:00Z",
      "updatedAt": "2024-01-15T10:30:00Z"
    }
  ],
  "pagination": {
    "page": 1,
    "limit": 10,
    "total": 1,
    "pages": 1
  },
  "counts": {
    "open": 5,
    "pending": 3,
    "in_progress": 2,
    "resolved": 10,
    "closed": 8
  }
}
```

#### Error

```json
{
  "success": false,
  "error": "Invalid query parameters",
  "code": "INVALID_PARAMETERS"
}
```

Referência Markdown em texto simples

### Endpoint

```
GET https://api.verifik.co/v2/support-tickets
```

- Query params: `page`, `limit`, `status`, `category`, `priority`
