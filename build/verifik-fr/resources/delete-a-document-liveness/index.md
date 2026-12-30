# Supprimer une validation de Vivacité des documents

> Supprimez définitivement une validation de Vivacité des documents enregistrée et effacez l'image associée du stockage d'objets privé.
> Canonical docs: https://docs.verifik.co/verifik-fr/resources/delete-a-document-liveness/

### Endpoint

**DELETE** `https://api.verifik.co/v2/document-liveness/{id}`

Permanently deletes a Document Liveness record owned by your authenticated client. If the validation was created with saveImage: true, Verifik also removes the stored document image object from private storage.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Path Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `id` | `string` | Yes | — | 24-character hexadecimal MongoDB ObjectId of the Document Liveness record to delete. Malformed IDs return 400:invalid_id. |

### Example Path Parameters

```json
{
  "id": "69001b0d3440483cbaae2d68"
}
```

### Sample Responses

#### 200 OK

```json
{
  "data": {
    "_id": "69001b0d3440483cbaae2d68",
    "client": "68f18d25aafc7dbd2a0bd416",
    "imageSaved": true,
    "isLive": true,
    "aggregatedScore": 0.7764,
    "createdAt": "2026-12-08T17:30:00.000Z",
    "updatedAt": "2026-12-08T17:30:00.000Z"
  }
}
```

#### 400 Invalid ID

```json
{
  "code": "BadRequest",
  "message": "invalid_id"
}
```

#### 403 Forbidden

```json
{
  "code": "Forbidden",
  "message": "forbidden"
}
```

#### 404 Not Found

```json
{
  "code": "NotFound",
  "message": "The endpoint does not contain the data requested"
}
```

> **WARNING: Action définitive**
La suppression est irréversible et retire immédiatement l'enregistrement de validation ainsi que tout fichier image associé.

Référence Markdown en texte brut

### Endpoint

```
DELETE https://api.verifik.co/v2/document-liveness/{id}
```

- Paramètres de chemin : `id`
