# Lookup a Person by Name

> Find person records by name and optional date of birth (Mongo metadata, not 1:N face search)
> Canonical docs: https://docs.verifik.co/resources/lookup-a-person/

### Endpoint

**GET** `https://api.verifik.co/v2/face-recognition/persons/lookup`

Fast MongoDB metadata lookup to find already-enrolled persons by partial or full name (min 3 characters) and optional date of birth — returns person _id, enrolled thumbnails, and collection UUID codes without running a 1:N face search.

- Free metadata lookup (0 credits)
- Returns collections[].code UUID

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `name` | `string` | Yes | — | Partial or full name (min `3` characters after stripping digits). Case-insensitive contains. Example: `Maria Perez`. |
| `date_of_birth` | `string` | No | — | Optional `YYYY-MM-DD` date to narrow results to that exact day. Example: `1994-02-07`. |
| `page` | `number` | No | `1` | Page number. Example: `1`. |
| `limit` | `number` | No | `20` | Page size (max `100`). Example: `20`. |

### Example Query

```json
{
  "name": "Maria Perez",
  "date_of_birth": "1994-02-07",
  "page": 1,
  "limit": 20
}
```

### Sample Responses

#### 200 OK

Matching person records with thumbnails and collection UUID codes. Unknown names return data: [] with total: 0.

```json
{
  "data": [
    {
      "_id": "693c646dfd68b59e4e8d1d58",
      "name": "Maria Perez",
      "date_of_birth": "1994-02-07",
      "gender": "F",
      "thumbnails": [
        {
          "id": "thumb-1",
          "thumbnail": "<base64>"
        }
      ],
      "collections": [
        {
          "_id": "6612a020a55c329bfb3f62e6",
          "code": "ed27d231-b437-42c5-94c5-a2130c447d1e",
          "name": "CholloApp"
        }
      ]
    }
  ],
  "total": 1
}
```

#### 409 Missing / Too Short

```json
{
  "message": "name is required",
  "code": "MissingParameter"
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

- Prefer this helper (or the `data` object returned on `412 person_already_set`) over a 1:N search when you know part of the name and optional date of birth.
- Use `collections[].code` (36-character UUID) as `collection_id` on face search endpoints, not the Mongo `_id`.
- An unknown name returns HTTP `200` with `"data": []` and `"total": 0` (not `404`).

Plaintext Markdown Reference

### Endpoint

```
GET https://api.verifik.co/v2/face-recognition/persons/lookup
```

- Headers: `Content-Type: application/json`, `Authorization: Bearer <token>`
- Query params: `name` (required, min 3 chars), `date_of_birth` (`YYYY-MM-DD`), `page`, `limit`.
