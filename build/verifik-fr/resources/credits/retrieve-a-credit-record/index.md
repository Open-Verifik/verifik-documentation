# Récupérer un enregistrement de crédits

> Récupérer un enregistrement de crédits précis à partir de son identifiant unique
> Canonical docs: https://docs.verifik.co/verifik-fr/resources/credits/retrieve-a-credit-record/

### Endpoint

**GET** `https://api.verifik.co/v2/credits/{id}`

Récupérez un enregistrement de crédits précis à partir de son identifiant unique. Cet endpoint renvoie des informations détaillées sur une seule transaction, notamment son statut, son montant et le client associé.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Path Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `id` | `String` | Yes | — | Identifiant unique de l'enregistrement de crédits à récupérer. |

### Example Path Parameters

```json
{
  "id": "credit_123456789"
}
```

### Example Query

```json
{
  "populates[]": [
    "client",
    "superAdmin"
  ]
}
```

### Sample Responses

#### 200

```json
{
  "success": true,
  "data": {
    "_id": "credit_123456789",
    "amount": 1000,
    "status": "approved",
    "category": "purchase",
    "client": {
      "_id": "client_123456789",
      "name": "Example Client",
      "email": "client@example.com"
    },
    "superAdmin": {
      "_id": "admin_123456789",
      "name": "Admin User",
      "email": "admin@verifik.co"
    },
    "description": "Credit purchase for API usage",
    "transactionId": "txn_123456789",
    "paymentMethod": "credit_card",
    "currency": "USD",
    "exchangeRate": 1,
    "createdAt": "2024-01-15T10:30:00Z",
    "updatedAt": "2024-01-15T10:30:00Z"
  }
}
```

#### 404

```json
{
  "error": "Credit record not found",
  "message": "CREDIT_RECORD_NOT_FOUND"
}
```

#### 401

```json
{
  "error": "Unauthorized",
  "message": "UNAUTHORIZED"
}
```

Référence Markdown en texte brut

### Endpoint

```
GET https://api.verifik.co/v2/credits/{id}
```

- Paramètres de chemin : `id`
