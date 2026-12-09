# Face Search 1:N (Live)

> 1:N search with liveness on probe image
> Canonical docs: https://docs.verifik.co/biometrics/search-live-face/

### Endpoint

**POST** `https://api.verifik.co/v2/face-recognition/search-live-face`

Runs passive face liveness verification on a single probe capture and, if liveness_min_score is met, executes a 1:N similarity search across your enrolled collection.

- Liveness + 1:N Search
- iBeta Level 2 PAD

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `image` | `string` | Yes | — | Single base64 face image string. Example: `<base64>`. |
| `os` | `string` | Yes | — | Capture origin (`ANDROID`, `IOS`, or `DESKTOP`). Values: `DESKTOP`, `IOS`, `ANDROID`. |
| `liveness_min_score` | `number` | Yes | — | Passive liveness threshold (`0.5`–`1.0`). Example: `0.6`. |
| `min_score` | `number` | Yes | — | Face match threshold (`0.5`–`1.0`). Example: `0.7`. |
| `search_mode` | `string` | Yes | — | Search engine mode (`FAST` or `ACCURATE`). Values: `FAST`, `ACCURATE`. |
| `collection_id` | `string` | No | — | Optional collection UUID `code` to scope the search. Example: `<collection_uuid_code>`. |

### Example Request Body

```json
{
  "image": "<base64>",
  "collection_id": "<collection_uuid_code>",
  "os": "DESKTOP",
  "liveness_min_score": 0.6,
  "min_score": 0.7,
  "search_mode": "FAST"
}
```

### Sample Responses

#### 200 OK

Liveness score and ranked matching persons.

```json
{
  "id": "SLF01",
  "data": {
    "persons": [
      {
        "id": "person_id",
        "score": 0.97
      }
    ],
    "liveness_score": 0.92
  },
  "signature": {
    "message": "Certified by Verifik.co",
    "dateTime": "January 16, 2024 3:44 PM"
  }
}
```

#### 409 MissingParameter

```json
{
  "message": "\"os\" is required",
  "code": "MissingParameter"
}
```

## Image requirements

Stricter liveness capture rules apply (`>= 224x224` face box, `>= 25px` border padding, `>= 80px` inter-pupillary distance, `<= ±30°` pitch/yaw). See [Face Image Requirements](/biometrics/face-image-requirements).

Plaintext Markdown Reference

### Endpoint

```
POST https://api.verifik.co/v2/face-recognition/search-live-face
```

- Headers: `Content-Type: application/json`, `Authorization: Bearer <token>`
- Required body: `image`, `os`, `liveness_min_score`, `min_score`, `search_mode`. Optional: `collection_id`.
