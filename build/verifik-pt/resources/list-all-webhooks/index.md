# Listar todos os Webhooks

> Recupere a lista de todos os seus webhooks com filtros e paginação opcionais.
> Canonical docs: https://docs.verifik.co/verifik-pt/resources/list-all-webhooks/

### Endpoint

**GET** `https://api.verifik.co/v2/webhooks`

Com este serviço, você obtém todos os webhooks criados na sua conta.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `page` | `number` | No | — | Número da página quando houver muitos registros. Example: `1`. |
| `perPage` | `number` | No | — | Quantidade de registros retornados por página. Example: `20`. |
| `like_name` | `string` | No | — | Filtro de substring insensível a maiúsculas/minúsculas no nome do webhook. |

### Example Query

```json
{
  "page": 1,
  "perPage": 20,
  "like_name": "KYC"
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
      "name": "KYC Onboarding Events",
      "url": "https://your-app.example.com/webhooks/verifik",
      "notification": {
        "success": false,
        "fail": true,
        "_id": "66de320d6a5c6ef0e02d4222"
      },
      "updatedAt": "2026-10-30T23:23:57.678Z",
      "createdAt": "2026-10-30T23:23:57.678Z",
      "__v": 0
    }
  ]
}
```

Referência Markdown em texto puro

### Endpoint

```
GET https://api.verifik.co/v2/webhooks
```

- Parâmetros de consulta: `page`, `perPage`, `like_name`
