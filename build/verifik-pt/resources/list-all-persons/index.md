# List All Persons

> Retrieve a list of all persons in the facial recognition system
> Canonical docs: https://docs.verifik.co/verifik-pt/resources/list-all-persons/

### Endpoint

**GET** `https://api.verifik.co/v2/face-recognition/persons`

Returns persons stored in Verifik for your project. Supports pagination, filters, and optional population of related collections or client data.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `page` | `number` | No | `1` | Page number (default: 1). |
| `limit` | `number` | No | `10` | Page size (default: 10, max: 100). |
| `collection` | `string` | No | — | Filter by collection ID. |
| `status` | `string` | No | — | One of active, inactive, pending. |
| `populates[]` | `string[]` | No | — | Related data to include: collections, client. Repeat the query key or pass an array per your HTTP client. |

### Example Query

```json
{
  "page": 1,
  "limit": 10,
  "status": "active",
  "populates[]": "collections"
}
```

### Sample Responses

#### 200

```json
{
  "id": "…",
  "data": [
    {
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
        {
          "_id": "collection_123456789",
          "name": "VIP Customers",
          "description": "High-value customers"
        }
      ],
      "notes": "VIP customer",
      "client": "client_123456789",
      "status": "active",
      "createdAt": "2024-01-15T10:30:00.000Z",
      "updatedAt": "2024-01-15T10:30:00.000Z"
    }
  ],
  "pagination": {
    "page": 1,
    "limit": 10,
    "total": 1,
    "pages": 1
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

#### 409

```json
{
  "message": "Invalid query parameters",
  "code": "INVALID_PARAMETERS"
}
```

#### 500

```json
{
  "message": "internal_error",
  "code": "ERROR"
}
```

### Notes

- Typical responses use the Verifik envelope (`id`, `data`, `signature`); list payloads may also include `pagination` at the top level—confirm the exact shape in your environment.
- `limit` is capped at **100**; use `page` to walk large result sets.
- Use `populates[]` when you need embedded **collections** or **client** instead of raw IDs only.
- Each item in `data` follows [The Person Object](/resources/the-person-object) (fields may vary with population and API version).

Referência Markdown em texto simples

### Endpoint

```
GET https://api.verifik.co/v2/face-recognition/persons
```

- Query params: `page`, `limit`, `collection`, `status`, `populates[]`
