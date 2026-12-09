# Create a Person with Liveness

> Enroll a person with liveness verification, face search for duplicates, and optional merge into an existing match.
> Canonical docs: https://docs.verifik.co/verifik-zh/resources/create-a-person-with-liveness/

### Endpoint

**POST** `https://api.verifik.co/v2/face-recognition/persons/search-live-face`

Enroll a person in one atomic call combining passive face liveness verification, 1:N similarity deduplication against a target collection, and person creation.

- Liveness + 1:N Deduplication + Enroll
- Duplicate Guard (409)

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `name` | `string` | Yes | — | Full name (digits are stripped server-side). Example: `Jane Doe`. |
| `images` | `string[]` | Yes | — | Raw base64 face images (no `data:` URL prefix). |
| `gender` | `string` | Yes | — | Gender code (`M` or `F`). Values: `M`, `F`. |
| `date_of_birth` | `string` | Yes | — | Date of birth (`YYYY-MM-DD`). Example: `1990-01-15`. |
| `collection_id` | `string` | Yes | — | Unique `_id` of the collection to enroll into and deduplicate against. Example: `65b9592267cc4f096dbe743d`. |
| `liveness_min_score` | `number` | Yes | — | Minimum liveness score (`0.5`–`1.0`). Example: `0.65`. |
| `min_score` | `number` | Yes | — | Minimum face match score for internal deduplication search (`0.5`–`1.0`). Example: `0.8`. |
| `search_mode` | `string` | Yes | — | Search engine mode (`FAST` or `ACCURATE`). Values: `FAST`, `ACCURATE`. |
| `nationality` | `string` | No | — | Optional nationality. Example: `CO`. |

### Example Request Body

```json
{
  "name": "Jane Doe",
  "gender": "F",
  "date_of_birth": "1990-01-15",
  "nationality": "CO",
  "collection_id": "65b9592267cc4f096dbe743d",
  "liveness_min_score": 0.65,
  "min_score": 0.8,
  "search_mode": "FAST",
  "images": [
    "<base64>",
    "<base64>"
  ]
}
```

### Sample Responses

#### 200 OK

Liveness passed, no duplicate found, person enrolled.

```json
{
  "id": "PL8A2",
  "data": {
    "_id": "65175da13e81e4fabc12345",
    "name": "Jane Doe",
    "gender": "F",
    "date_of_birth": "1990-01-15T00:00:00.000Z",
    "collections": [
      "65b9592267cc4f096dbe743d"
    ],
    "deleted": false,
    "createdAt": "2024-01-30T20:16:34.841Z",
    "updatedAt": "2024-01-30T20:16:34.841Z"
  },
  "signature": {
    "message": "Certified by Verifik.co",
    "dateTime": "December 9, 2026 3:00 PM"
  }
}
```

#### 409 Duplicate / Liveness

```json
{
  "message": "409:duplicated_person",
  "code": "ERROR"
}
```

#### 412 Base64 Required

```json
{
  "message": "only_images_in_base64",
  "code": "ERROR"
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

- The route is `POST /v2/face-recognition/persons/search-live-face` (not `/persons/liveness`).
- `collection_id` is a single collection `_id` (not a `collections` array).
- `liveness_min_score` and `min_score` must be between `0.5` and `1`; `search_mode` must be `FAST` or `ACCURATE`.

Plaintext Markdown Reference

### Endpoint

```
POST https://api.verifik.co/v2/face-recognition/persons/search-live-face
```

- Headers: `Content-Type: application/json`, `Authorization: Bearer <token>`
- Required body: `name`, `images`, `gender`, `date_of_birth`, `collection_id`, `liveness_min_score`, `min_score`, `search_mode`.
