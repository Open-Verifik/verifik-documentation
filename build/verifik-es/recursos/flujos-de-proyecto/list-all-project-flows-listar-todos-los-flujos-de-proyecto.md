# Listar Todos los Flujos de Proyecto

> Recupera una lista de todos los flujos de proyecto con filtrado y paginación opcionales
> Canonical docs: https://docs.verifik.co/verifik-es/recursos/flujos-de-proyecto/list-all-project-flows-listar-todos-los-flujos-de-proyecto/

### Endpoint

**GET** `https://api.verifik.co/v3/project-flows`

Recupera una lista de todos los flujos de proyecto con filtrado y paginación opcionales.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `page` | `number` | No | — | Número de página para paginación Example: `1`. |
| `perPage` | `number` | No | — | Número de registros por página Example: `20`. |
| `type` | `string` | No | — | Filtrar por tipo: onboarding o login |
| `status` | `string` | No | — | Filtrar por estado: draft, active, paused, deleted |

### Example Query

```json
{
  "page": 1,
  "perPage": 20
}
```

### Sample Responses

#### 200

```json
{
  "data": [
    {
      "_id": "64a1b2c3d4e5f6789012346",
      "project": "64a1b2c3d4e5f6789012345",
      "type": "onboarding",
      "status": "active",
      "version": 3,
      "name": "Onboarding Estándar",
      "createdAt": "2023-07-01T10:00:00.000Z",
      "updatedAt": "2023-07-01T16:45:00.000Z"
    }
  ],
  "pagination": {
    "page": 1,
    "perPage": 20,
    "total": 1
  }
}
```

Referencia Markdown en texto plano

### Endpoint

```
GET https://api.verifik.co/v3/project-flows
```

- Query params: `page`, `perPage`, `type`, `status`
