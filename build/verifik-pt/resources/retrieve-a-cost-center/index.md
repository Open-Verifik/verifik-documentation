# Consultar um centro de custo

> Consulte um centro de custo pelo id.
> Canonical docs: https://docs.verifik.co/verifik-pt/resources/retrieve-a-cost-center/

### Endpoint

**GET** `https://api.verifik.co/v2/cost-centers/{id}`

Devolve um centro de custo da sua conta, com o código, o país e se está ativo.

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
  "id": "id_123456"
}
```

### Sample Responses

#### 200 OK

```json
{
  "data": {
    "_id": "6acfbdda92451bac5d0a7ebe",
    "client": "69c2b824295cd7d276e478ad",
    "name": "Operação Espanha",
    "code": "SPAIN-OPS",
    "country": "ES",
    "active": true,
    "createdAt": "2026-10-14T17:37:30.469Z",
    "updatedAt": "2026-10-14T17:37:30.469Z"
  }
}
```

#### parâmetros de rota

#### `id`

**Tipo:** string
**Obrigatório:** Sim

O id do centro de custo devolvido na criação.

Referência Markdown em texto simples

### Endpoint

```
GET https://api.verifik.co/v2/cost-centers/{id}
```

- Parâmetros de caminho: `id`
