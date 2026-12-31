# Listar todos os chamados de suporte

> Obtenha a lista de todos os chamados de suporte, com filtros e paginação opcionais
> Canonical docs: https://docs.verifik.co/verifik-pt/resources/list-all-support-tickets/

### Endpoint

**GET** `https://api.verifik.co/v2/support-tickets`

Obtém a lista de chamados de suporte, com filtros e paginação opcionais.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `page` | `number` | No | — | Número da página para paginação. Example: `1`. |
| `limit` | `number` | No | — | Número de itens por página. Example: `10`. |
| `status` | `string` | No | — | Filtrar por status do chamado. Example: `open`. |
| `category` | `string` | No | — | Filtrar por categoria do chamado. Example: `technical`. |
| `priority` | `string` | No | — | Filtrar por prioridade do chamado. Example: `high`. |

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

#### Erro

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

- Parâmetros de consulta: `page`, `limit`, `status`, `category`, `priority`
