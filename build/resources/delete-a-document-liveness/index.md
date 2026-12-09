# Delete a Document Liveness Validation

> Permanently delete a stored Document Liveness validation record and purge its associated document image from private object storage.
> Canonical docs: https://docs.verifik.co/resources/delete-a-document-liveness/

### Endpoint

**DELETE** `https://api.verifik.co/v2/document-liveness/{id}`

Permanently deletes a Document Liveness record owned by your authenticated client. If created with saveImage: true, Verifik also removes the stored document image object from private storage.

- Permanent irreversible purge
- Removes stored image & metadata

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Path Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `id` | `string` | Yes | — | 24-character hexadecimal MongoDB ObjectId of the Document Liveness record to delete. Malformed IDs return `400:invalid_id`. Example: `69001b0d3440483cbaae2d68`. |

### Example Path Parameters

```json
{
  "id": "69001b0d3440483cbaae2d68"
}
```

### Sample Responses

#### 200 OK

Deleted Document Liveness record confirmation.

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

Malformed ObjectId parameter.

```json
{
  "code": "BadRequest",
  "message": "invalid_id"
}
```

#### 403 Forbidden

Staff/token lacks delete permission.

```json
{
  "code": "Forbidden",
  "message": "forbidden"
}
```

#### 404 Not Found

Record not found or owned by another tenant.

```json
{
  "code": "NotFound",
  "message": "The endpoint does not contain the data requested"
}
```

> **WARNING: Permanent action**
Deletion is irreversible and immediately removes both the validation record and any persisted image file associated with it.

Plaintext Markdown Reference

### Endpoint

```
DELETE https://api.verifik.co/v2/document-liveness/{id}
```

- Headers: `Content-Type: application/json`, `Authorization: Bearer <token>`
- Path params: `id` (24-hex ObjectId, required)
