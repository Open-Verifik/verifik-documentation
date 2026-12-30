# Listar centros de custo

> Liste os centros de custo da conta, com filtros de estado, país e página.
> Canonical docs: https://docs.verifik.co/verifik-pt/resources/list-all-cost-centers/

### Endpoint

**GET** `https://api.verifik.co/v2/cost-centers`

Devolve os centros de custo da sua conta, ordenados por país e depois por nome.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `active` | `boolean` | No | — | true devolve só os ativos. false devolve os inativos. Omita para devolver ambos. |
| `country` | `string` | No | — | Código de país ISO-2, por exemplo ES. |
| `page` | `number` | No | — | Número da página, a partir de 1. |

### Example Query

```json
{
  "country": "ES"
}
```

### Sample Responses

#### 200 OK

```json
{
  "data": [
    {
      "_id": "6acfbdda92451bac5d0a7ebe",
      "client": "69c2b824295cd7d276e478ad",
      "name": "Operação Espanha",
      "code": "SPAIN-OPS",
      "country": "ES",
      "active": true,
      "createdAt": "2026-10-14T17:37:30.469Z",
      "updatedAt": "2026-10-14T17:37:30.469Z"
    }
  ],
  "total": 1,
  "page": 1,
  "pages": 1,
  "limit": 50
}
```

Referência Markdown em texto simples

### Endpoint

```
GET https://api.verifik.co/v2/cost-centers
```

- Parâmetros de consulta: `active`, `country`, `page`
