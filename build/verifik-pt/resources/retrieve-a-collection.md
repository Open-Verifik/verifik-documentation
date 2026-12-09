# Retrieve a Collection

> Fetch a collection generated using its specific _id, not to be confused with the code parameter.
> Canonical docs: https://docs.verifik.co/verifik-pt/resources/retrieve-a-collection/

### Endpoint

**GET** `https://api.verifik.co/v2/face-recognition/collections/{id}`

Fetch a collection using its unique _id. Do not confuse this with the collection code (UUID) used in some other APIs.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Path Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `id` | `string` | Yes | — | Unique identifier of the collection (_id in responses) |

### Example Path Parameters

```json
{
  "id": "id_123456"
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "_id": "65b9592267cc4f096dbe743d",
    "deleted": false,
    "name": "Ejemplo Ene 30",
    "project": "65b955fe0577440932c77481",
    "description": "default collection for project 65b955fe0577440932c77481",
    "client": "6158e492dd0767a2b8b3f829",
    "code": "d96db430-27d2-4f43-bcff-c4b239ac6d2e",
    "updatedAt": "2024-01-30T20:16:34.841Z",
    "createdAt": "2024-01-30T20:16:34.841Z",
    "__v": 0
  }
}
```

#### 401/403

```json
{
  "message": "Access forbidden",
  "code": "Forbidden"
}
```

#### 404

```json
{
  "message": "invalid_collection",
  "code": "ERROR"
}
```

#### 400

```json
{
  "error": "Invalid request"
}
```

### Notes

- **`id` vs `code`**: This route uses the `_id` from the collection document, not the `code` field.
- **Single object**: The response wraps one collection in `data`.

Referência Markdown em texto simples

### Endpoint

```
GET https://api.verifik.co/v2/face-recognition/collections/{id}
```

- Path params: `id`
