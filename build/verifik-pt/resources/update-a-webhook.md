# Atualizar um webhook

> Atualize a configuração de um webhook existente
> Canonical docs: https://docs.verifik.co/verifik-pt/resources/update-a-webhook/

### Endpoint

**PUT** `https://api.verifik.co/v2/webhooks/{id}`

Método para atualizar um webhook existente. O parâmetro _id, gerado quando o webhook é criado corretamente, é obrigatório.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Path Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `id` | `string` | Yes | — | Parâmetro de caminho com o id único. |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `name` | `string` | No | — | Novo nome desejado para o webhook. Example: `Updated webhook name`. |
| `url` | `string` | No | — | Você pode atualizar a URL onde deseja receber as chamadas POST. Example: `https://your-app.example.com/webhooks/verifik`. |
| `description` | `string` | No | — | Nova descrição desejada para o webhook. Example: `Updated description`. |
| `link` | `array` | No | — | Array de projectFlows aos quais deseja vincular este webhook. |

### Example Path Parameters

```json
{
  "id": "66de320d6a5c6ef0e02d4223"
}
```

### Example Request Body

```json
{
  "url": "https://your-app.example.com/webhooks/verifik",
  "name": "Updated webhook name",
  "description": "Descrição atualizada"
}
```

### Sample Responses

#### 200 OK

```json
{
  "data": {
    "_id": "66de320d6a5c6ef0e02d4223",
    "client": "613375a1eab2fe08527f81e2",
    "projectFlow": [],
    "isActive": true,
    "name": "Updated webhook name",
    "url": "https://your-app.example.com/webhooks/verifik",
    "notification": {
      "success": false,
      "fail": true,
      "_id": "66de320d6a5c6ef0e02d4222"
    },
    "updatedAt": "2024-09-08T23:23:57.678Z",
    "createdAt": "2024-09-08T23:23:57.678Z",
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
PUT https://api.verifik.co/v2/webhooks/{id}
```

- Parâmetros de caminho: `id`
- Parâmetros do corpo: `name`, `url`, `description`, `link`
