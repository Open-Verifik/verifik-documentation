# Listar Todos los Tickets de Soporte

> Recupera una lista de todos los tickets de soporte con filtrado opcional y paginación
> Canonical docs: https://docs.verifik.co/verifik-es/resources/listar-todos-los-tickets-soporte/

### Endpoint

**GET** `https://api.verifik.co/v2/support-tickets`

Recupera una lista de tickets de soporte con filtrado opcional y paginación.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `page` | `number` | No | — | Requerido: No Número de página para paginación. Example: `1`. |
| `limit` | `number` | No | — | Requerido: No Número de elementos por página. Example: `10`. |
| `status` | `string` | No | — | Requerido: No Filtrar por estado del ticket. Example: `open`. |
| `category` | `string` | No | — | Requerido: No Filtrar por categoría del ticket. Example: `technical`. |
| `priority` | `string` | No | — | Requerido: No Filtrar por prioridad del ticket. Example: `high`. |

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
      "title": "Problema de Integración de API",
      "description": "Tengo problemas para integrar la API de validación biométrica...",
      "status": "open",
      "priority": "high",
      "category": "technical",
      "client": "client_123456789",
      "assignedTo": null,
      "tags": [
        "api",
        "autenticación",
        "biométrica"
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
  "error": "Parámetros de consulta inválidos",
  "code": "INVALID_PARAMETERS"
}
```

Referencia Markdown en texto plano

### Endpoint

```
GET https://api.verifik.co/v2/support-tickets
```

- Query params: `page`, `limit`, `status`, `category`, `priority`
