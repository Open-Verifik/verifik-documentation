# List All Persons

> Retrieve a list of all persons in the facial recognition system
> Canonical docs: https://docs.verifik.co/resources/list-all-persons/

### Endpoint

**GET** `https://api.verifik.co/v2/face-recognition/persons`

Returns enrolled persons stored for your client with pagination, collection/status filters, and optional relationship population.

- Free read call (0 credits)
- Paginated (max 100/page)

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `page` | `number` | No | `1` | Page number. Example: `1`. |
| `limit` | `number` | No | `10` | Page size (max `100`). |
| `collection` | `string` | No | — | Filter by collection ID. |
| `status` | `string` | No | — | Filter by enrollment status. Values: `active`, `inactive`, `pending`. Example: `active`. |
| `populates[]` | `string[]` | No | — | Related data to include (`collections`, `client`). Values: `collections`, `client`. |

### Example Query

```json
{
  "page": 1,
  "limit": 10,
  "status": "active",
  "populates[]": [
    "collections"
  ]
}
```

### Sample Responses

#### 200 OK

Paginated array of enrolled persons.

```json
{
  "id": "PL7Q1",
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
      "collections": [
        {
          "_id": "collection_123456789",
          "name": "VIP Customers"
        }
      ],
      "notes": "VIP customer",
      "status": "active",
      "createdAt": "2024-01-15T10:30:00.000Z"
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
    "dateTime": "December 9, 2026 3:00 PM"
  }
}
```

#### 409 Invalid Params

```json
{
  "message": "Invalid query parameters",
  "code": "INVALID_PARAMETERS"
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

- `limit` is capped at **100**; use `page` to walk large result sets.
- Use `populates[]` when you need embedded `collections` or `client` objects instead of raw IDs.

Plaintext Markdown Reference

### Endpoint

```
GET https://api.verifik.co/v2/face-recognition/persons
```

- Headers: `Content-Type: application/json`, `Authorization: Bearer <token>`
- Query params: `page`, `limit`, `collection`, `status`, `populates[]`.
