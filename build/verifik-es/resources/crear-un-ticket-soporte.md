# Crear un Ticket de Soporte

> Crea un nuevo ticket de soporte para atención al cliente
> Canonical docs: https://docs.verifik.co/verifik-es/resources/crear-un-ticket-soporte/

### Endpoint

**POST** `https://api.verifik.co/v2/support-tickets`

Este endpoint te permite crear un nuevo ticket de soporte para atención al cliente y seguimiento de problemas.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer {YOURACCESSTOKEN}` | Yes |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `title` | `string` | No | — | Requerido: Sí Título o asunto del ticket de soporte. Example: `Problema de Integración de API`. |
| `description` | `string` | No | — | Requerido: Sí Descripción detallada del problema o solicitud. |
| `priority` | `string` | No | — | Requerido: Sí Nivel de prioridad: low, medium, high, urgent |
| `category` | `string` | No | — | Requerido: Sí Categoría: technical, billing, account, feature_request, general |
| `tags` | `array of string` | No | — | Requerido: No Arreglo de etiquetas para categorizar el ticket. |

### Example Request Body

```json
{
  "title": "Problema de Integración de API",
  "description": "Tengo problemas para integrar la API de validación biométrica. Obtengo errores 401 al intentar autenticarme.",
  "priority": "high",
  "category": "technical",
  "tags": [
    "api",
    "autenticación",
    "biométrica"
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
    "title": "Problema de Integración de API",
    "description": "Tengo problemas para integrar la API de validación biométrica. Obtengo errores 401 al intentar autenticarme.",
    "status": "open",
    "priority": "high",
    "category": "technical",
    "client": "client_123456789",
    "assignedTo": null,
    "threads": [
      {
        "author": "client_123456789",
        "message": "Tengo problemas para integrar la API de validación biométrica. Obtengo errores 401 al intentar autenticarme.",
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
      "autenticación",
      "biométrica"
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
  "error": "El título es requerido",
  "message": "TITLE_REQUIRED"
}
```

#### Error (2)

```json
{
  "error": "Nivel de prioridad inválido",
  "message": "INVALID_PRIORITY"
}
```

Referencia Markdown en texto plano

### Endpoint

```
POST https://api.verifik.co/v2/support-tickets
```

- Body params: `title`, `description`, `priority`, `category`, `tags`
