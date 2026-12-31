# Excluir um webhook

> Remova permanentemente um webhook específico
> Canonical docs: https://docs.verifik.co/verifik-pt/resources/delete-a-webhook/

### Endpoint

**DELETE** `https://api.verifik.co/v2/webhooks/{id}`

Para excluir um webhook, faça uma requisição DELETE ao endpoint, substituindo {id} pelo identificador único do webhook que deseja excluir.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Path Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `id` | `string` | Yes | — | Parâmetro de caminho com o id único. |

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

#### Erro

```json
{
  "code": "NotFound",
  "message": "Record not found."
}
```

Referência Markdown em texto simples

### Endpoint

```
DELETE https://api.verifik.co/v2/webhooks/{id}
```

- Parâmetros de caminho: `id`
