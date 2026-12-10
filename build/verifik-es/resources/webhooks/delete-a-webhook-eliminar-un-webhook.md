# Eliminar un Webhook

> Elimina permanentemente un webhook específico
> Canonical docs: https://docs.verifik.co/verifik-es/resources/webhooks/delete-a-webhook-eliminar-un-webhook/

### Endpoint

**DELETE** `https://api.verifik.co/v2/webhooks/{id}`

Para eliminar un webhook específico, haz una solicitud DELETE al endpoint donde {id} debe reemplazarse con el identificador único del webhook que deseas eliminar.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Path Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `id` | `string` | Yes | — | Unique id path parameter. |

### Example Path Parameters

```json
{
  "id": "66df1c0ad08b9d244bd1c806"
}
```

### Sample Responses

#### 200 OK

```json
{
  "data": {
    "_id": "66df1c0ad08b9d244bd1c806",
    "client": "613375a1eab2fe08527f81e2",
    "projectFlow": [],
    "isActive": true,
    "name": "Postman sample",
    "url": "https://your-app.example.com/webhooks/verifik",
    "notification": {
      "success": false,
      "fail": true,
      "_id": "66df1c0ad08b9d244bd1c805"
    },
    "updatedAt": "2024-09-09T16:02:18.713Z",
    "createdAt": "2024-09-09T16:02:18.713Z",
    "__v": 0
  }
}
```

#### Error

```json
{
  "code": "NotFound",
  "message": "Record not found."
}
```

Referencia Markdown en texto plano

### Endpoint

```
DELETE https://api.verifik.co/v2/webhooks/{id}
```

- Path params: `id`
