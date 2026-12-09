# List All Credit Records

> Retrieve a list of all credit records with optional filtering and pagination
> Canonical docs: https://docs.verifik.co/verifik-pt/resources/list-all-credit-records/

### Endpoint

**GET** `https://api.verifik.co/v2/credits`

Retrieve a list of Credit records in Verifik's system. This endpoint returns an array of credit objects, each containing detailed information about credit transactions, balances, and associated client accounts.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `page` | `Number` | No | — | Specifies the page number for pagination, starting from 1. |
| `perPage` | `Number` | No | — | Defines the number of items per page for pagination. Example: `20`. |
| `populates[]` | `String` | No | — | Populates the specified field, transforming identifier references into full objects. Available options: client, superAdmin Values: `client`, `superAdmin`. |
| `wherestatus` | `String` | No | — | Where condition to filter by status. Options: approved, pending, failed, postPaid Values: `approved`, `pending`, `failed`, `postPaid`. |
| `wherecategory` | `String` | No | — | Where condition to filter by category. Options: purchase, usage Values: `purchase`, `usage`. |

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

- Query params: `page`, `perPage`, `populates[]`, `wherestatus`, `wherecategory`
