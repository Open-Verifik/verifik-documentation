# Face Search 1:N (Active User)

> 1:N search variant without liveness, for active sessions
> Canonical docs: https://docs.verifik.co/verifik-pt/biometrics/search-active-user/

### Endpoint

**POST** `https://api.verifik.co/v2/face-recognition/search-active-user`

Performs 1:N search using a single probe image without liveness. Intended for active-user verification flows.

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
| `minscore` | `number` | Yes | — | Match threshold (0.5–1.0). |
| `searchmode` | `string` | Yes | — | One of FAST or ACCURATE. |

### Example Request Body

```json
{
  "image": "<base64>",
  "collection_id": "<collection_id>",
  "os": "DESKTOP",
  "min_score": 0.7,
  "search_mode": "FAST"
}
```

### Sample Responses

#### 200

```json
{
  "id": "SAU01",
  "data": [
    {
      "id": "person_id",
      "score": 0.93
    }
  ],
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

Recall depends on the quality of the probe image: a face that is small, cropped, heavily rotated or occluded will match poorly even against a good enrolment.

See [Face Image Requirements](/biometrics/face-image-requirements) for the capture rules and threshold reference shared by the search, liveness and comparison endpoints.

### Notes

- No liveness is performed; use when you already trust the capture context.

Referência Markdown em texto simples

### Endpoint

```
POST https://api.verifik.co/v2/face-recognition/search-active-user
```

- Body params: `image`, `collectionid`, `os`, `minscore`, `searchmode`
