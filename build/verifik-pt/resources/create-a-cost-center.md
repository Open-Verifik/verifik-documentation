# Criar um centro de custo

> Crie um centro de custo com um nome exibido, um código único e um país ISO-2.
> Canonical docs: https://docs.verifik.co/verifik-pt/resources/create-a-cost-center/

### Endpoint

**POST** `https://api.verifik.co/v2/cost-centers`

Cria um centro de custo na sua conta. Gerir centros de custo não consome créditos.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `name` | `string` | Yes | — | Nome exibido, até 120 caracteres. Example: `<name>`. |
| `code` | `string` | Yes | — | Valor que você enviará em x-cost-center. Letras, números, ., - e _, até 60 caracteres. Único por conta. Example: `<code>`. |
| `country` | `string` | Yes | — | Código de país ISO-2, por exemplo ES. |

### Example Request Body

```json
{
  "name": "<name>",
  "code": "<code>",
  "country": "ES"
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

Referência Markdown em texto simples

### Endpoint

```
POST https://api.verifik.co/v2/cost-centers
```

- Parâmetros do corpo: `name`, `code`, `country`
