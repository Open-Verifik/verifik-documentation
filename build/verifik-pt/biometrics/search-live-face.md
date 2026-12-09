# Face Search 1:N (Live)

> 1:N search with liveness on probe image
> Canonical docs: https://docs.verifik.co/verifik-pt/biometrics/search-live-face/

### Endpoint

**POST** `https://api.verifik.co/v2/face-recognition/search-live-face`

Runs liveness on a single probe image and, if passed, performs 1:N search in a collection.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `image` | `string` | Yes | — | Base64 image string. Example: `<base64>`. |
| `collectionid` | `string` | No | — | Restrict search to this collection. |
| `os` | `string` | Yes | — | ANDROID, IOS, or DESKTOP. |
| `livenessminscore` | `number` | Yes | — | Liveness threshold (0.5–1.0). |
| `minscore` | `number` | Yes | — | Match threshold (0.5–1.0). |
| `searchmode` | `string` | Yes | — | One of FAST or ACCURATE. |

### Example Request Body

```json
{
  "image": "<base64>",
  "collection_id": "<collection_id>",
  "os": "DESKTOP",
  "liveness_min_score": 0.6,
  "min_score": 0.7,
  "search_mode": "FAST"
}
```

### Sample Responses

#### 200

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

#### 409

```json
{
  "message": "\"os\" is required",
  "code": "MissingParameter"
}
```

### Image requirements

This endpoint runs a liveness check as well as a search, so the stricter liveness capture rules apply: a single fully visible face, a face box of at least `224x224` pixels, at least 25 pixels of border padding, at least 80 pixels between the pupils, and no more than ±30 degrees of pitch or yaw.

See [Face Image Requirements](/biometrics/face-image-requirements) for the full rules, the rejection reason codes and the threshold reference.

### Notes

- Liveness and search thresholds must be provided and within the allowed ranges.

Referência Markdown em texto simples

### Endpoint

```
POST https://api.verifik.co/v2/face-recognition/search-live-face
```

- Body params: `image`, `collectionid`, `os`, `livenessminscore`, `minscore`, `searchmode`
