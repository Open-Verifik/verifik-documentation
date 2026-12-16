# Listar Todos los Webhooks

> Recupera una lista de todos los webhooks con filtrado y paginación opcionales
> Canonical docs: https://docs.verifik.co/verifik-es/resources/listar-todos-los-webhooks/

### Endpoint

**GET** `https://api.verifik.co/v2/webhooks`

Con este servicio, puedes traer todos los Webhooks que has creado.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `page` | `number` | No | — | Requerido: No Puedes definir el número de página si tienes demasiados registros. Example: `1`. |
| `perPage` | `number` | No | — | Requerido: No Cuántos registros necesitas por página. Example: `20`. |
| `like_name` | `string` | No | — | Filtro por coincidencia parcial (insensible a mayúsculas) sobre el nombre del webhook. |

### Example Query

```json
{
  "page": 1,
  "perPage": 20,
  "like_name": "Postman"
}
```

### Sample Responses

#### 200 OK

```json
{
  "data": [
    {
      "_id": "66de320d6a5c6ef0e02d4223",
      "client": "613375a1eab2fe08527f81e2",
      "projectFlow": [],
      "isActive": true,
      "name": "Postman sample",
      "url": "https://your-app.example.com/webhooks/verifik",
      "notification": {
        "success": false,
        "fail": true,
        "_id": "66de320d6a5c6ef0e02d4222"
      },
      "updatedAt": "2024-09-08T23:23:57.678Z",
      "createdAt": "2024-09-08T23:23:57.678Z",
      "__v": 0
    },
    {
      "_id": "66de30d20be3dcde0bf1defb",
      "client": "613375a1eab2fe08527f81e2",
      "projectFlow": [],
      "isActive": true,
      "name": "Postman sample",
      "url": "https://your-app.example.com/webhooks/verifik",
      "notification": {
        "success": false,
        "fail": true,
        "_id": "66de30d20be3dcde0bf1defa"
      },
      "updatedAt": "2024-09-08T23:18:42.142Z",
      "createdAt": "2024-09-08T23:18:42.142Z",
      "__v": 0
    }
  ]
}
```

Referencia Markdown en texto plano

### Endpoint

```
GET https://api.verifik.co/v2/webhooks
```

- Query params: `page`, `perPage`, `like_name`
