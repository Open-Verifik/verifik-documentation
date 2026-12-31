# Récupérer un webhook

> Récupérer un webhook à partir de son identifiant unique
> Canonical docs: https://docs.verifik.co/verifik-fr/resources/retrieve-a-webhook/

### Endpoint

**GET** `https://api.verifik.co/v2/webhooks/{id}`

Recherche par identifiant tout webhook enregistré dans notre base de données.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Path Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `id` | `string` | Yes | — | Paramètre de chemin avec l'identifiant unique. |

### Example Path Parameters

```json
{
  "id": "66de320d6a5c6ef0e02d4223"
}
```

### Sample Responses

#### 200 OK

```json
{
  "data": {
    "_id": "66de320d6a5c6ef0e02d4223",
    "client": "613375a1eab2fe08527f81e2",
    "projectFlow": [],
    "isActive": true,
    "name": "Postman sample",
    "url": "https://your-app.example.com/webhooks/verifik",
    "notification": {
      "success": false,
      "fail": true,
      "_id": "66de320d6a5c6ef0e02d4222"
    },
    "updatedAt": "2024-09-08T23:23:57.678Z",
    "createdAt": "2024-09-08T23:23:57.678Z",
    "__v": 0
  }
}
```

#### Erreur

```json
{
  "code": "NotFound",
  "message": "Record not found."
}
```

Référence Markdown en texte brut

### Endpoint

```
GET https://api.verifik.co/v2/webhooks/{id}
```

- Paramètres de chemin : `id`
