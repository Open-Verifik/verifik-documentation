# Update a Collection

> Update an existing face recognition collection by its unique id. You can change the name, description, project, and optionally sync which people belong to the collection.
> Canonical docs: https://docs.verifik.co/verifik-ko/resources/update-a-collection/

### Endpoint

**PUT** `https://api.verifik.co/v2/face-recognition/collections/{id}`

Update a face recognition collection you own by its unique _id. Supports renaming, updating descriptions or project links, and reconciling collection membership via the optional people array.

- Syncs with Face Engine
- Optional people reconciliation

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Path Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `id` | `string` | Yes | — | Unique identifier of the collection to update (`_id` in responses). Example: `65b9592267cc4f096dbe743d`. |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `name` | `string` | Yes | — | Display name for the collection (required on every update request). Example: `Updated name`. |
| `description` | `string` | No | — | Optional description. Example: `Updated description`. |
| `project` | `string` | No | — | Optional project ObjectId to associate with the collection. |
| `people` | `object[]` | No | — | Optional list of person objects with `_id` or `id`; when sent, collection membership is reconciled. |

### Example Path Parameters

```json
{
  "id": "65b9592267cc4f096dbe743d"
}
```

### Example Request Body

```json
{
  "name": "Updated name",
  "description": "Updated description"
}
```

### Sample Responses

#### 200 OK

Updated collection object.

```json
{
  "data": {
    "__v": 0,
    "_id": "65b9592267cc4f096dbe743d",
    "code": "d96db430-27d2-4f43-bcff-c4b239ac6d2e",
    "name": "Updated name",
    "client": "6158e492dd0767a2b8b3f829",
    "deleted": false,
    "createdAt": "2024-01-30T20:16:34.841Z",
    "updatedAt": "2024-01-30T21:00:00.000Z",
    "description": "Updated description"
  }
}
```

#### 401 / 403

```json
{
  "message": "Access forbidden",
  "code": "Forbidden"
}
```

#### 404 Not Found

```json
{
  "message": "invalid_collection",
  "code": "ERROR"
}
```

#### 409 MissingParameter

```json
{
  "message": "Validation message from server",
  "code": "MissingParameter"
}
```

## Notes

- **`name`**: Required on every update request body.
- **`people`**: When provided, the API reconciles collection membership against the listed person IDs.
- **Face recognition sync**: The server also syncs collection metadata with Verifik's face recognition service when name or description change.

Plaintext Markdown Reference

### Endpoint

```
PUT https://api.verifik.co/v2/face-recognition/collections/{id}
```

- Headers: `Content-Type: application/json`, `Authorization: Bearer <token>`
- Path params: `id` (required). Body: `name` (required), `description`, `project`, `people`.
