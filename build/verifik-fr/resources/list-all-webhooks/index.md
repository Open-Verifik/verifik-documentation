# Lister tous les Webhooks

> Récupérer la liste de tous vos webhooks avec filtrage et pagination facultatifs.
> Canonical docs: https://docs.verifik.co/verifik-fr/resources/list-all-webhooks/

### Endpoint

**GET** `https://api.verifik.co/v2/webhooks`

Ce service permet de récupérer tous les webhooks créés sur votre compte.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `page` | `number` | No | — | Numéro de page lorsque vous disposez de nombreux enregistrements. Example: `1`. |
| `perPage` | `number` | No | — | Nombre d'enregistrements retournés par page. Example: `20`. |
| `like_name` | `string` | No | — | Filtre par sous-chaîne insensible à la casse sur le nom du webhook. |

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

Référence Markdown texte brut

### Endpoint

```
GET https://api.verifik.co/v2/webhooks
```

- Paramètres de requête: `page`, `perPage`, `like_name`
