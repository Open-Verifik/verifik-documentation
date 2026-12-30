# Créer un ticket de support

> Créer un nouveau ticket pour le support client
> Canonical docs: https://docs.verifik.co/verifik-fr/resources/create-a-support-ticket/

### Endpoint

**POST** `https://api.verifik.co/v2/support-tickets`

Cet endpoint permet de créer un ticket de support pour l'assistance client et le suivi des problèmes.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer {YOURACCESSTOKEN}` | Yes |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `title` | `string` | Yes | — | Titre ou objet du ticket de support. Example: `API Integration Issue`. |
| `description` | `string` | Yes | — | Description détaillée du problème ou de la demande. |
| `priority` | `string` | Yes | — | Niveau de priorité : low, medium, high, urgent |
| `category` | `string` | Yes | — | Category: technical, billing, account, feature_request, general |
| `tags` | `array of string` | No | — | Tableau d'étiquettes pour classer le ticket. |

### Example Request Body

```json
{
  "title": "Problème d'intégration de l'API",
  "description": "Difficultés à intégrer l'API de validation biométrique. Erreurs 401 lors de l'authentification.",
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

#### Erreur

```json
{
  "error": "Title is required",
  "message": "TITLE_REQUIRED"
}
```

#### Erreur (2)

```json
{
  "error": "Invalid priority level",
  "message": "INVALID_PRIORITY"
}
```

Référence Markdown en texte brut

### Endpoint

```
POST https://api.verifik.co/v2/support-tickets
```

- Paramètres du corps : `title`, `description`, `priority`, `category`, `tags`
