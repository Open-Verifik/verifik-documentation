# Retrieve a Person

> Retrieve a specific person record using its unique identifier
> Canonical docs: https://docs.verifik.co/resources/retrieve-a-person/

### Endpoint

**GET** `https://api.verifik.co/v2/face-recognition/persons/{id}`

Fetch a single enrolled person record by MongoDB _id, including collections, notes, status, and enrollment metadata.

- Free read call (0 credits)
- Tenant-scoped

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Path Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `id` | `string` | Yes | — | Person MongoDB `_id`. Example: `person_123456789`. |

### Example Path Parameters

```json
{
  "id": "person_123456789"
}
```

### Sample Responses

#### 200 OK

Enrolled person object.

```json
{
  "id": "PR2K9",
  "data": {
    "_id": "person_123456789",
    "name": "John Doe",
    "gender": "M",
    "date_of_birth": {
      "year": 1990,
      "month": 1,
      "day": 15
    },
    "nationality": "US",
    "collections": [
      "collection_123456789"
    ],
    "notes": "VIP customer",
    "client": "client_123456789",
    "status": "active",
    "createdAt": "2024-01-15T10:30:00.000Z",
    "updatedAt": "2024-01-15T10:30:00.000Z"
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

- `{id}` is the person's `_id` returned from create, lookup, or list endpoints.
- See [The Person Object](/resources/the-person-object) for all fields.

Plaintext Markdown Reference

### Endpoint

```
GET https://api.verifik.co/v2/face-recognition/persons/{id}
```

- Headers: `Content-Type: application/json`, `Authorization: Bearer <token>`
- Path params: `id` (required).
