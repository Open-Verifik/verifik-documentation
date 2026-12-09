# Retrieve a Collection

> Fetch a collection generated using its specific _id, not to be confused with the code parameter.
> Canonical docs: https://docs.verifik.co/resources/retrieve-a-collection/

### Endpoint

**GET** `https://api.verifik.co/v2/face-recognition/collections/{id}`

Fetch a single face recognition collection using its unique MongoDB _id (not the UUID code parameter).

- Free read call (0 credits)
- Uses _id (not UUID code)

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Path Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `id` | `string` | Yes | — | Unique identifier of the collection (`_id` in responses, not `code`). Example: `65b9592267cc4f096dbe743d`. |

### Example Path Parameters

```json
{
  "id": "65b9592267cc4f096dbe743d"
}
```

### Sample Responses

#### 200 OK

Single collection object wrapped in data.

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

## Notes

- **`id` vs `code`**: This route uses the `_id` from the collection document, not the `code` field.
- **Single object**: The response wraps one collection in `data`.

Plaintext Markdown Reference

### Endpoint

```
GET https://api.verifik.co/v2/face-recognition/collections/{id}
```

- Headers: `Content-Type: application/json`, `Authorization: Bearer <token>`
- Path params: `id` (required `_id`).
