# Mettre à jour un webhook

> Mettre à jour la configuration d'un webhook existant
> Canonical docs: https://docs.verifik.co/verifik-fr/resources/update-a-webhook/

### Endpoint

**PUT** `https://api.verifik.co/v2/webhooks/{id}`

Méthode de mise à jour d'un webhook existant. Le paramètre _id, généré à la création du webhook, est requis.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Path Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `id` | `string` | Yes | — | Paramètre de chemin avec l'identifiant unique. |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `name` | `string` | No | — | Nouveau nom du webhook. Example: `Updated webhook name`. |
| `url` | `string` | No | — | Vous pouvez modifier l'URL à laquelle vous souhaitez recevoir les appels POST. Example: `https://your-app.example.com/webhooks/verifik`. |
| `description` | `string` | No | — | Nouvelle description du webhook. Example: `Updated description`. |
| `link` | `array` | No | — | Tableau des projectFlows auxquels associer ce webhook. |

### Example Path Parameters

```json
{
  "id": "66de320d6a5c6ef0e02d4223"
}
```

### Example Request Body

```json
{
  "url": "https://your-app.example.com/webhooks/verifik",
  "name": "Updated webhook name",
  "description": "Description mise à jour"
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
    "name": "Updated webhook name",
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
PUT https://api.verifik.co/v2/webhooks/{id}
```

- Paramètres de chemin : `id`
- Paramètres du corps : `name`, `url`, `description`, `link`
