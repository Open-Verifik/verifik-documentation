# Create a Person

> Create a new person in the facial recognition system
> Canonical docs: https://docs.verifik.co/verifik-pt/resources/create-a-person/

### Endpoint

**POST** `https://api.verifik.co/v2/face-recognition/persons`

Creates a new person in the facial recognition system. Provide at least a name and images (base64). You can set gender, date of birth, nationality, collections (Mongo _id or collection code strings, depending on your integration), and notes.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `name` | `string` | Yes | — | Full name of the person. Example: `John Doe`. |
| `images` | `string[]` | Yes | — | 1–3 raw base64 face images (no data: URL prefix). Sending more than one pose (front + slight profile + another light) makes enrollment more robust. |
| `gender` | `string` | No | — | M or F. |
| `dateofbirth` | `string` | No | — | ISO 8601 date (e.g. 1990-01-15). |
| `nationality` | `string` | No | — | Nationality or country code. Example: `US`. |
| `collections` | `string[]` | No | — | Collection identifiers to associate the person with. |
| `notes` | `string` | No | — | Free-form notes. Example: `VIP customer`. |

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

#### 200

```json
{
  "id": "…",
  "data": {
    "_id": "…",
    "name": "John Doe",
    "gender": "M",
    "date_of_birth": "1990-01-15",
    "nationality": "US",
    "thumbnails": [],
    "collections": [
      "…"
    ],
    "notes": "VIP customer",
    "client": "…",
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

#### 409

```json
{
  "message": "Validation message or missing field",
  "code": "MissingParameter"
}
```

#### 412

Name and date of birth are already enrolled in the requested collection. `data` is the existing person so you can update or 1:1-verify instead of guessing via 1:N search.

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

### Notes

- `images` must be raw base64 strings; very short payloads may be rejected (e.g. `412:only_images_in_base64`).
- Successful responses typically include Verifik envelope fields `id`, `data`, and `signature`; the exact `data` shape matches your environment and [The Person Object](/resources/the-person-object).
- `collections` is often required in practice so the person is enrolled in at least one face collection for search and verification.

Referência Markdown em texto simples

### Endpoint

```
POST https://api.verifik.co/v2/face-recognition/persons
```

- Body params: `name`, `images`, `gender`, `dateofbirth`, `nationality`, `collections`, `notes`
