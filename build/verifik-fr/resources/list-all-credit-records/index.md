# Lister tous les enregistrements de crédits

> Récupérer la liste de tous les enregistrements de crédits, avec filtrage et pagination facultatifs
> Canonical docs: https://docs.verifik.co/verifik-fr/resources/list-all-credit-records/

### Endpoint

**GET** `https://api.verifik.co/v2/credits`

Récupérez la liste des enregistrements de crédits du système Verifik. Cet endpoint renvoie un tableau d'objets de crédit, chacun contenant des informations détaillées sur les transactions, les soldes et les comptes clients associés.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `page` | `Number` | No | — | Indique le numéro de page pour la pagination, à partir de 1. |
| `perPage` | `Number` | No | — | Définit le nombre d'éléments par page pour la pagination. Example: `20`. |
| `populates[]` | `String` | No | — | Développe le champ indiqué en remplaçant les références par les objets complets. Options disponibles : client, superAdmin Values: `client`, `superAdmin`. |
| `wherestatus` | `String` | No | — | Condition where pour filtrer par statut. Options : approved, pending, failed, postPaid Values: `approved`, `pending`, `failed`, `postPaid`. |
| `wherecategory` | `String` | No | — | Condition where pour filtrer par catégorie. Options : purchase, usage Values: `purchase`, `usage`. |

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

Référence Markdown en texte brut

### Endpoint

```
GET https://api.verifik.co/v2/credits
```

- Paramètres de requête : `page`, `perPage`, `populates[]`, `wherestatus`, `wherecategory`
