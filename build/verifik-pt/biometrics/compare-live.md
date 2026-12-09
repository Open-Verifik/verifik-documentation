# Face Comparison (Live)

> 1:1 comparison with live probe and liveness threshold
> Canonical docs: https://docs.verifik.co/verifik-pt/biometrics/compare-live/

### Endpoint

**POST** `https://api.verifik.co/v2/face-recognition/compare-live`

Compares a live probe image against a gallery and performs liveness validation on the probe. Both comparison and liveness thresholds are configurable.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `probe` | `string` | Yes | — | Base64 image string for the live capture. Example: `<base64>`. |
| `gallery` | `string[]` | Yes | — | Array of base64 image strings to compare against. |
| `os` | `string` | Yes | — | Origin of capture. Suggested: DESKTOP, IOS, ANDROID. |
| `searchmode` | `string` | Yes | — | One of FAST or ACCURATE. |
| `livenessminscore` | `number` | Yes | — | Liveness threshold (0.52–1.0). |
| `compareminscore` | `number` | No | — | Optional comparison threshold (0.67–0.95). |

### Example Request Body

```json
{
  "probe": "<base64>",
  "gallery": [
    "<base64>"
  ],
  "os": "DESKTOP",
  "search_mode": "ACCURATE",
  "liveness_min_score": 0.65,
  "compare_min_score": 0.8
}
```

### Sample Responses

#### 200

```json
{
  "id": "XYZ12",
  "data": {
    "score": 0.89,
    "liveness": {
      "liveness_score": 0.92,
      "min_score": 0.65,
      "passed": true
    }
  },
  "signature": {
    "message": "Certified by Verifik.co",
    "dateTime": "January 16, 2024 3:44 PM"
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
  "message": "\"liveness_min_score\" must be greater than or equal to 0.52",
  "code": "MissingParameter"
}
```

#### 412

```json
{
  "message": "only_images_in_base64",
  "code": "ERROR"
}
```

### Image requirements

This endpoint runs a liveness check as well as a comparison, so the stricter liveness capture rules apply to the live frame: a single fully visible face, a face box of at least `224x224` pixels, at least 25 pixels of border padding, at least 80 pixels between the pupils, and no more than ±30 degrees of pitch or yaw.

See [Face Image Requirements](/biometrics/face-image-requirements) for the full rules, the rejection reason codes and the threshold reference.

### Notes

- `probe` must be a single base64 string; `gallery` is an array of base64 strings.
- `liveness_min_score` required range: 0.52–1.0. Optional `compare_min_score`: 0.67–0.95.
- Response includes comparison score and liveness result; wrapped with `id`, `data`, `signature`.

Referência Markdown em texto simples

### Endpoint

```
POST https://api.verifik.co/v2/face-recognition/compare-live
```

- Body params: `probe`, `gallery`, `os`, `searchmode`, `livenessminscore`, `compareminscore`
