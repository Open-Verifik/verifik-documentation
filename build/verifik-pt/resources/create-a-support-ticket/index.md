# Criar um chamado de suporte

> Crie um novo chamado para o suporte ao cliente
> Canonical docs: https://docs.verifik.co/verifik-pt/resources/create-a-support-ticket/

### Endpoint

**POST** `https://api.verifik.co/v2/support-tickets`

Este endpoint permite criar um novo chamado de suporte para atendimento ao cliente e acompanhamento de problemas.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer {YOURACCESSTOKEN}` | Yes |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `title` | `string` | Yes | — | Título ou assunto do chamado de suporte. Example: `API Integration Issue`. |
| `description` | `string` | Yes | — | Descrição detalhada do problema ou da solicitação. |
| `priority` | `string` | Yes | — | Nível de prioridade: low, medium, high, urgent |
| `category` | `string` | Yes | — | Category: technical, billing, account, feature_request, general |
| `tags` | `array of string` | No | — | Array de tags para categorizar o chamado. |

### Example Request Body

```json
{
  "title": "Problema de integração da API",
  "description": "Problemas para integrar a API de validação biométrica. Recebo erros 401 ao tentar autenticar.",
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

#### Erro

```json
{
  "error": "Title is required",
  "message": "TITLE_REQUIRED"
}
```

#### Erro (2)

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

- Parâmetros do corpo: `title`, `description`, `priority`, `category`, `tags`
