# Retrieve a Person

> Retrieve a specific person record using its unique identifier
> Canonical docs: https://docs.verifik.co/verifik-pt/resources/retrieve-a-person/

### Endpoint

**GET** `https://api.verifik.co/v2/face-recognition/persons/{id}`

Returns one person by MongoDB _id (the {id} path segment).

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Path Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `id` | `string` | Yes | — | Person ID in the URL path (/persons/{id}). |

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
  "id": "…",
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
    "images": [
      "<base64>",
      "<base64>"
    ],
    "collections": [
      "collection_123456789"
    ],
    "notes": "VIP customer",
    "client": "client_123456789",
    "status": "active",
    "faceEncodings": [
      "…",
      "…"
    ],
    "createdAt": "2024-01-15T10:30:00.000Z",
    "updatedAt": "2024-01-15T10:30:00.000Z"
  },
  "signature": {
    "message": "Certified by Verifik.co",
    "dateTime": "…"
  }
}
```

#### 401/403

```json
{
  "message": "Authentication required",
  "code": "UNAUTHORIZED"
}
```

#### 401/403 (2)

```json
{
  "message": "token_expired",
  "code": "FORBIDDEN"
}
```

#### 404

```json
{
  "error": "Person not found",
  "message": "PERSON_NOT_FOUND"
}
```

#### 409

```json
{
  "message": "Validation message or missing parameter",
  "code": "MissingParameter"
}
```

### Notes

- `{id}` is the person’s `_id` returned from create or list endpoints.
- Successful payloads follow [The Person Object](/resources/the-person-object); `faceEncodings` and other fields depend on enrollment and API version.
- **404** indicates no person exists for that ID (or it is outside your client scope).

Referência Markdown em texto simples

### Endpoint

```
GET https://api.verifik.co/v2/face-recognition/persons/{id}
```

- Path params: `id`
