# Récupérer un ticket de support

> Récupérer un ticket de support à partir de son identifiant unique
> Canonical docs: https://docs.verifik.co/verifik-fr/resources/retrieve-a-support-ticket/

### Endpoint

**GET** `https://api.verifik.co/v2/support-tickets/{id}`

Cet endpoint permet de récupérer un ticket de support à partir de son identifiant unique, avec tous ses fils de discussion et pièces jointes.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Path Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `id` | `string` | Yes | — | Paramètre de chemin avec l'identifiant unique. |

### Example Path Parameters

```json
{
  "id": "support_ticket_123456789"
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
    "status": "in_progress",
    "priority": "high",
    "category": "technical",
    "client": "client_123456789",
    "assignedTo": "agent_123456789",
    "threads": [
      {
        "author": "client_123456789",
        "message": "Having trouble integrating the biometric validation API. Getting 401 errors when trying to authenticate.",
        "timestamp": "2024-01-15T10:30:00Z",
        "type": "user"
      },
      {
        "author": "agent_123456789",
        "message": "I've reviewed your API key and it appears to be valid. Let me check the logs and get back to you.",
        "timestamp": "2024-01-15T11:00:00Z",
        "type": "agent"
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
    "updatedAt": "2024-01-15T11:00:00Z",
    "resolvedAt": null
  }
}
```

Référence Markdown en texte brut

### Endpoint

```
GET https://api.verifik.co/v2/support-tickets/{id}
```

- Paramètres de chemin : `id`
