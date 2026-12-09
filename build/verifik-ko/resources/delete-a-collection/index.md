# Delete a Collection

> Permanently delete a face recognition collection by its unique id. Removes the collection record and detaches it from related projects and persons.
> Canonical docs: https://docs.verifik.co/verifik-ko/resources/delete-a-collection/

### Endpoint

**DELETE** `https://api.verifik.co/v2/face-recognition/collections/{id}`

Permanently delete a face recognition collection owned by your client by its unique _id. Hard-deletes the collection document and cleanly detaches it from related projects and persons.

- Permanent hard delete
- Detaches projects & persons

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Path Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `id` | `string` | Yes | — | Unique identifier of the collection to delete (`_id` in responses). Example: `65b9592267cc4f096dbe743d`. |

### Example Path Parameters

```json
{
  "id": "65b9592267cc4f096dbe743d"
}
```

### Sample Responses

#### 200 OK

Snapshot of the deleted collection document.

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

- **Irreversible**: Deletion removes the collection record and unlinks it from projects and persons.
- **No body**: Only the path `id` is required; do not send a JSON body.
- **Response**: `data` contains a snapshot of the deleted collection object for audit or UI confirmation.

Plaintext Markdown Reference

### Endpoint

```
DELETE https://api.verifik.co/v2/face-recognition/collections/{id}
```

- Headers: `Content-Type: application/json`, `Authorization: Bearer <token>`
- Path params: `id` (required).
