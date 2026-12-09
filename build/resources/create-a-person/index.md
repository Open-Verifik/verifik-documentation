# Create a Person

> Create a new person in the facial recognition system
> Canonical docs: https://docs.verifik.co/resources/create-a-person/

### Endpoint

**POST** `https://api.verifik.co/v2/face-recognition/persons`

Enroll a new person into Verifik's facial recognition index with 1–3 raw base64 face poses, metadata, and optional collection memberships.

- Supports 1–3 Face Poses
- 412 Returns Existing Match

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `name` | `string` | Yes | — | Full name of the person. Example: `John Doe`. |
| `images` | `string[]` | Yes | — | 1–3 raw base64 face images (no `data:` URL prefix). Multiple poses improve matching accuracy. |
| `gender` | `string` | No | — | Gender code (`M` or `F`). Values: `M`, `F`. |
| `date_of_birth` | `string` | No | — | ISO 8601 date (`YYYY-MM-DD`). Example: `1990-01-15`. |
| `nationality` | `string` | No | — | Nationality or ISO country code. Example: `US`. |
| `collections` | `string[]` | No | — | Collection `_id` or `code` identifiers to enroll this person into. |
| `notes` | `string` | No | — | Optional free-form notes. Example: `VIP customer`. |

### Example Request Body

```json
{
  "name": "John Doe",
  "images": [
    "<base64>",
    "<base64>"
  ],
  "gender": "M",
  "date_of_birth": "1990-01-15",
  "nationality": "US",
  "collections": [
    "<collection_id_or_code>"
  ],
  "notes": "VIP customer"
}
```

### Sample Responses

#### 200 OK

Enrolled person object wrapped in Verifik certified envelope.

```json
{
  "id": "PR9K1",
  "data": {
    "_id": "693c646dfd68b59e4e8d1d58",
    "name": "John Doe",
    "gender": "M",
    "date_of_birth": "1990-01-15",
    "nationality": "US",
    "thumbnails": [],
    "collections": [
      "6612a020a55c329bfb3f62e6"
    ],
    "notes": "VIP customer",
    "client": "6158e492dd0767a2b8b3f829",
    "createdAt": "2024-01-15T10:30:00.000Z",
    "updatedAt": "2024-01-15T10:30:00.000Z"
  },
  "signature": {
    "message": "Certified by Verifik.co",
    "dateTime": "December 9, 2026 3:00 PM"
  }
}
```

#### 412 Already Enrolled

Name + date_of_birth already enrolled in collection; returns existing person + thumbnails.

```json
{
  "message": "person_already_set",
  "code": "PreconditionFailed",
  "data": {
    "_id": "693c646dfd68b59e4e8d1d58",
    "name": "Maria Perez",
    "date_of_birth": "1994-02-07",
    "gender": "F",
    "collections": [
      {
        "_id": "6612a020a55c329bfb3f62e6",
        "code": "ed27d231-b437-42c5-94c5-a2130c447d1e",
        "name": "CholloApp"
      }
    ],
    "thumbnails": [
      {
        "id": "thumb-1",
        "thumbnail": "<base64>"
      }
    ]
  }
}
```

#### 409 MissingParameter

```json
{
  "message": "Validation message or missing field",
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

- `images` must be raw base64 strings; very short payloads may return `412:only_images_in_base64`.
- On `412 person_already_set`, `data` returns the existing person and `thumbnails` so you can update or 1:1-verify directly (or use [Lookup a Person by Name](/resources/lookup-a-person)).
- See [The Person Object](/resources/the-person-object) for the full object schema.

Plaintext Markdown Reference

### Endpoint

```
POST https://api.verifik.co/v2/face-recognition/persons
```

- Headers: `Content-Type: application/json`, `Authorization: Bearer <token>`
- Required body: `name`, `images` (1–3 raw base64 strings). Optional: `gender`, `date_of_birth`, `nationality`, `collections`, `notes`.
