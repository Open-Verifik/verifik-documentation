# Supprimer un webhook

> Supprimer définitivement un webhook
> Canonical docs: https://docs.verifik.co/verifik-fr/resources/delete-a-webhook/

### Endpoint

**DELETE** `https://api.verifik.co/v2/webhooks/{id}`

Pour supprimer un webhook, envoyez une requête DELETE à l'endpoint en remplaçant {id} par l'identifiant unique du webhook à supprimer.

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
  "id": "66df1c0ad08b9d244bd1c806"
}
```

### Sample Responses

#### 200 OK

```json
{
  "data": {
    "_id": "66df1c0ad08b9d244bd1c806",
    "client": "613375a1eab2fe08527f81e2",
    "projectFlow": [],
    "isActive": true,
    "name": "Postman sample",
    "url": "https://your-app.example.com/webhooks/verifik",
    "notification": {
      "success": false,
      "fail": true,
      "_id": "66df1c0ad08b9d244bd1c805"
    },
    "updatedAt": "2024-09-09T16:02:18.713Z",
    "createdAt": "2024-09-09T16:02:18.713Z",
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
DELETE https://api.verifik.co/v2/webhooks/{id}
```

- Paramètres de chemin : `id`
