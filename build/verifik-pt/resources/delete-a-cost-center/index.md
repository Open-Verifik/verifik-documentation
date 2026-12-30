# Desativar um centro de custo

> Desative um centro de custo para que ele não seja atribuído a novas solicitações. O histórico de uso é mantido.
> Canonical docs: https://docs.verifik.co/verifik-pt/resources/delete-a-cost-center/

### Endpoint

**DELETE** `https://api.verifik.co/v2/cost-centers/{id}`

Desativa um centro de custo. O registro não é apagado: active passa a false e o histórico de uso continua ligado a ele. Novas solicitações não podem mais usar este centro.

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
    "active": false,
    "createdAt": "2026-10-14T17:37:30.469Z",
    "updatedAt": "2026-10-14T18:05:44.010Z"
  }
}
```

#### parâmetros de rota

#### `id`

**Tipo:** string
**Obrigatório:** Sim

O id do centro de custo a desativar.

Referência Markdown em texto simples

### Endpoint

```
DELETE https://api.verifik.co/v2/cost-centers/{id}
```

- Parâmetros de caminho: `id`
