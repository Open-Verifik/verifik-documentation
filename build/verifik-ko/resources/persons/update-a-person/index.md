# Update a Person

> Update an existing person record in the facial recognition system
> Canonical docs: https://docs.verifik.co/verifik-ko/resources/persons/update-a-person/

### Endpoint

**PUT** `https://api.verifik.co/v2/face-recognition/persons/{id}`

Partially update an existing enrolled person by MongoDB _id. Send only the fields you want to change; sending images replaces the entire enrolled face set.

- Partial updates supported
- images[] replaces enrolled poses

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Path Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `id` | `string` | Yes | — | Person MongoDB `_id`. Example: `person_123456789`. |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `name` | `string` | No | — | Full name (digits may be stripped server-side). Example: `John Doe Updated`. |
| `images` | `string[]` | No | — | 1–3 raw base64 face images. **Replaces** every enrolled face with this set (does not append). |
| `gender` | `string` | No | — | Gender code (`M` or `F`). Values: `M`, `F`. |
| `date_of_birth` | `string` | No | — | ISO 8601 date (`YYYY-MM-DD`). Example: `1990-01-15`. |
| `nationality` | `string` | No | — | Nationality or country code. Example: `US`. |
| `collections` | `string[]` | No | — | Collection IDs to associate with the person. |
| `notes` | `string` | No | — | Free-form notes. Example: `Updated VIP customer`. |

### Example Path Parameters

```json
{
  "id": "person_123456789"
}
```

### Example Request Body

```json
{
  "name": "John Doe Updated",
  "gender": "M",
  "notes": "Updated VIP customer"
}
```

### Sample Responses

#### 200 OK

Updated person object.

```json
{
  "id": "PU4R2",
  "data": {
    "_id": "person_123456789",
    "name": "John Doe Updated",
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
    "notes": "Updated VIP customer",
    "status": "active",
    "updatedAt": "2024-01-16T14:20:00.000Z"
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

#### 412 Base64 Required

```json
{
  "message": "only_images_in_base64",
  "code": "ERROR"
}
```

#### 409 MissingParameter

```json
{
  "message": "Validation message or missing field",
  "code": "MissingParameter"
}
```

## Notes

- Partial updates are supported: omit fields to leave them unchanged.
- Sending `images` **replaces** all enrolled poses; include existing poses alongside new ones if you want to keep both.

Plaintext Markdown Reference

### Endpoint

```
PUT https://api.verifik.co/v2/face-recognition/persons/{id}
```

- Headers: `Content-Type: application/json`, `Authorization: Bearer <token>`
- Path params: `id` (required). Optional body: `name`, `images`, `gender`, `date_of_birth`, `nationality`, `collections`, `notes`.
