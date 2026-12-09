# Create a Support Ticket

> Create a new support ticket for customer support
> Canonical docs: https://docs.verifik.co/verifik-pt/resources/create-a-support-ticket/

### Endpoint

**POST** `https://api.verifik.co/v2/support-tickets`

This endpoint allows you to create a new support ticket for customer support and issue tracking.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer {YOURACCESSTOKEN}` | Yes |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `title` | `string` | Yes | — | The title or subject of the support ticket. Example: `API Integration Issue`. |
| `description` | `string` | Yes | — | Detailed description of the issue or request. |
| `priority` | `string` | Yes | — | Priority level: low, medium, high, urgent |
| `category` | `string` | Yes | — | Category: technical, billing, account, feature_request, general |
| `tags` | `array of string` | No | — | Array of tags for categorizing the ticket. |

### Example Request Body

```json
{
  "title": "API Integration Issue",
  "description": "Having trouble integrating the biometric validation API. Getting 401 errors when trying to authenticate.",
  "priority": "high",
  "category": "technical",
  "tags": [
    "api",
    "authentication",
    "biometric"
  ],
  "attachments": [
    {
      "filename": "error_logs.txt",
      "url": "https://storage.verifik.co/attachments/error_logs.txt",
      "size": 1024,
      "type": "text/plain"
    }
  ]
}
```

### Sample Responses

#### 200 OK

```json
{
  "success": true,
  "data": {
    "_id": "support_ticket_123456789",
    "title": "API Integration Issue",
    "description": "Having trouble integrating the biometric validation API. Getting 401 errors when trying to authenticate.",
    "status": "open",
    "priority": "high",
    "category": "technical",
    "client": "client_123456789",
    "assignedTo": null,
    "threads": [
      {
        "author": "client_123456789",
        "message": "Having trouble integrating the biometric validation API. Getting 401 errors when trying to authenticate.",
        "timestamp": "2024-01-15T10:30:00Z",
        "type": "user"
      }
    ],
    "attachments": [
      {
        "filename": "error_logs.txt",
        "url": "https://storage.verifik.co/attachments/error_logs.txt",
        "size": 1024,
        "type": "text/plain"
      }
    ],
    "tags": [
      "api",
      "authentication",
      "biometric"
    ],
    "resolution": null,
    "createdAt": "2024-01-15T10:30:00Z",
    "updatedAt": "2024-01-15T10:30:00Z",
    "resolvedAt": null
  }
}
```

#### Error

```json
{
  "error": "Title is required",
  "message": "TITLE_REQUIRED"
}
```

#### Error (2)

```json
{
  "error": "Invalid priority level",
  "message": "INVALID_PRIORITY"
}
```

Referência Markdown em texto simples

### Endpoint

```
POST https://api.verifik.co/v2/support-tickets
```

- Body params: `title`, `description`, `priority`, `category`, `tags`
