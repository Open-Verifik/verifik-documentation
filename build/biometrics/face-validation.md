# Face Detection

> Detect faces with POST /v2/face-recognition/face-validation. image is required. Defaults are min_score 0.5 and search_mode FAST.
> Canonical docs: https://docs.verifik.co/biometrics/face-validation/

### Endpoint

**POST** `https://api.verifik.co/v2/face-recognition/face-validation`

Detect faces in an image before running liveness or comparison. Returns face_count, bounding boxes (bbox) with detection confidence scores, decoded imageDimensions, and engine metadata.

- Pre-Liveness Quality Gate
- Defaults: min_score 0.5 · FAST

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `image` | `string` | Yes | — | Face image as raw base64 or a data URI. Example: `data:image/jpeg;base64,AAAA`. |
| `min_score` | `number` | No | `0.5` | Minimum face detection confidence threshold. Example: `0.5`. |
| `search_mode` | `string` | No | `FAST` | Detector mode (`FAST` or `ACCURATE`). Values: `FAST`, `ACCURATE`. |

### Example Request Body

```json
{
  "image": "data:image/jpeg;base64,AAAA",
  "min_score": 0.5,
  "search_mode": "FAST"
}
```

### Sample Responses

#### 200 OK

Detected face count, bounding boxes, and image dimensions.

```json
{
  "data": {
    "face_count": 1,
    "faces": [
      {
        "score": 0.97,
        "bbox": [
          80,
          60,
          280,
          320
        ]
      }
    ],
    "imageDimensions": {
      "width": 640,
      "height": 480
    },
    "engine": "insightface"
  },
  "signature": {
    "dateTime": "November 27, 2026 12:00 PM",
    "message": "Certified by Verifik.co"
  }
}
```

#### 409 MissingParameter

```json
{
  "code": "MissingParameter",
  "message": "\"image\" is required"
}
```

#### 401 Unauthorized

```json
{
  "code": "UNAUTHORIZED",
  "message": "Authentication required"
}
```

## Use cases

- Count faces (`face_count === 1`) before calling [Liveness Detection](/biometrics/liveness).
- Check primary face bounding box dimensions (`bbox`) against [Face Image Requirements](/biometrics/face-image-requirements).

## Sandbox

| Scenario | Parameters | Result |
| :--- | :--- | :--- |
| Record on file | `image` only | `200` with `face_count`, `faces`, `imageDimensions`, and `engine`. |
| Missing required value | Omit `image` | `409 MissingParameter`. |
| Custom threshold | `min_score: 0.8`, `search_mode: "ACCURATE"` | `200` using the supplied score and mode. |

Plaintext Markdown Reference

### Endpoint

```
POST https://api.verifik.co/v2/face-recognition/face-validation
```

- Headers: `Content-Type: application/json`, `Accept: application/json`, `Authorization: Bearer <token>`
- Required body: `image`. Optional: `min_score` (default `0.5`), `search_mode` (`FAST` | `ACCURATE`).
