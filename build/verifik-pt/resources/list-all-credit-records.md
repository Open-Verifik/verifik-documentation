# Listar todos os registros de crédito

> Obtenha uma lista de todos os registros de crédito, com filtragem e paginação opcionais
> Canonical docs: https://docs.verifik.co/verifik-pt/resources/list-all-credit-records/

### Endpoint

**GET** `https://api.verifik.co/v2/credits`

Obtenha uma lista de registros de crédito no sistema da Verifik. Este endpoint retorna um array de objetos de crédito, cada um com informações detalhadas sobre transações, saldos e contas de cliente associadas.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `page` | `Number` | No | — | Especifica o número da página para a paginação, começando em 1. |
| `perPage` | `Number` | No | — | Define a quantidade de itens por página na paginação. Example: `20`. |
| `populates[]` | `String` | No | — | Popula o campo especificado, transformando referências de identificador em objetos completos. Opções disponíveis: client, superAdmin Values: `client`, `superAdmin`. |
| `wherestatus` | `String` | No | — | Condição where para filtrar por status. Opções: approved, pending, failed, postPaid Values: `approved`, `pending`, `failed`, `postPaid`. |
| `wherecategory` | `String` | No | — | Condição where para filtrar por categoria. Opções: purchase, usage Values: `purchase`, `usage`. |

### Example Query

```json
{
  "page": 1,
  "perPage": 20,
  "populates[]": [
    "client"
  ],
  "where_status": "approved",
  "where_category": "purchase"
}
```

### Sample Responses

#### 200

```json
{
  "success": true,
  "data": [
    {
      "_id": "credit_123456789",
      "amount": 1000,
      "status": "approved",
      "category": "purchase",
      "client": {
        "_id": "client_123456789",
        "name": "Example Client",
        "email": "client@example.com"
      },
      "description": "Credit purchase for API usage",
      "transactionId": "txn_123456789",
      "paymentMethod": "credit_card",
      "currency": "USD",
      "exchangeRate": 1,
      "createdAt": "2024-01-15T10:30:00Z",
      "updatedAt": "2024-01-15T10:30:00Z"
    }
  ],
  "pagination": {
    "page": 1,
    "perPage": 20,
    "total": 1,
    "pages": 1
  }
}
```

#### 400

```json
{
  "success": false,
  "error": "Invalid query parameters",
  "code": "INVALID_PARAMETERS"
}
```

Referência Markdown em texto simples

### Endpoint

```
GET https://api.verifik.co/v2/credits
```

- Parâmetros de consulta: `page`, `perPage`, `populates[]`, `wherestatus`, `wherecategory`
