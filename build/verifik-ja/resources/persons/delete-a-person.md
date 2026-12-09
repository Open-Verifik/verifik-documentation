# Delete a Person

> Delete a person record from the facial recognition system
> Canonical docs: https://docs.verifik.co/verifik-ja/resources/persons/delete-a-person/

### Endpoint

**DELETE** `https://api.verifik.co/v2/face-recognition/persons/{id}`

Permanently delete a person and their enrolled face encodings from the facial recognition index, or pass optional query param collection to detach from one collection only.

- Permanent biometric purge
- MCP: face_recognition_persons_delete

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Path Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `id` | `string` | Yes | — | Person MongoDB `_id`. Example: `person_123456789`. |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `collection` | `string` | No | — | Optional collection ID to detach the person from that single collection rather than deleting the full record when other collections remain. |

### Example Path Parameters

```json
{
  "id": "person_123456789"
}
```

### Sample Responses

#### 200 OK

Deleted person confirmation.

```json
{
  "id": "PD5M1",
  "data": {
    "_id": "person_123456789"
  },
  "signature": {
    "message": "Certified by Verifik.co",
    "dateTime": "December 9, 2026 3:00 PM"
  }
}
```

#### 404 Not Found

```json
{
  "error": "Person not found",
  "message": "PERSON_NOT_FOUND"
}
```

#### 401 Unauthorized

```json
{
  "message": "Authentication required",
  "code": "UNAUTHORIZED"
}
```

## Notes

- **Permanent deletion**: when the full person is removed, face encodings and related enrollment data are permanently deleted.
- **`collection` query**: use when you only need to detach membership from one collection.

Plaintext Markdown Reference

### Endpoint

```
DELETE https://api.verifik.co/v2/face-recognition/persons/{id}
```

- Headers: `Content-Type: application/json`, `Authorization: Bearer <token>`
- Path params: `id` (required). Optional query: `collection`.
