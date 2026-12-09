# Face Comparison (Live)

> 1:1 comparison with live probe and liveness threshold
> Canonical docs: https://docs.verifik.co/biometrics/compare-live/

### Endpoint

**POST** `https://api.verifik.co/v2/face-recognition/compare-live`

Compare a single live probe image against a gallery of reference face images while enforcing a configurable passive liveness threshold on the probe.

- Combined 1:1 Compare + Liveness
- iBeta Level 2 PAD

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `probe` | `string` | Yes | — | Single base64 image string for the live capture. Example: `<base64>`. |
| `gallery` | `string[]` | Yes | — | Array of base64 image strings to compare against. |
| `os` | `string` | Yes | — | Origin of capture (`DESKTOP`, `IOS`, `ANDROID`). Values: `DESKTOP`, `IOS`, `ANDROID`. |
| `search_mode` | `string` | Yes | — | Comparison engine mode (`FAST` or `ACCURATE`). Values: `FAST`, `ACCURATE`. |
| `liveness_min_score` | `number` | Yes | — | Required passive liveness threshold (`0.52`–`1.0`). Example: `0.65`. |
| `compare_min_score` | `number` | No | — | Optional comparison pass threshold (`0.67`–`0.95`). Example: `0.8`. |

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

#### 200 OK

1:1 comparison score alongside passive liveness evaluation.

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

#### 409 Validation Error

```json
{
  "message": "\"liveness_min_score\" must be greater than or equal to 0.52",
  "code": "MissingParameter"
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

## Image requirements

Stricter liveness capture rules apply to the live `probe` frame (`>= 224x224` face box, `>= 25px` border padding, `>= 80px` inter-pupillary distance, `<= ±30°` pitch/yaw). See [Face Image Requirements](/biometrics/face-image-requirements).

Plaintext Markdown Reference

### Endpoint

```
POST https://api.verifik.co/v2/face-recognition/compare-live
```

- Headers: `Content-Type: application/json`, `Authorization: Bearer <token>`
- Required body: `probe` (string), `gallery` (`string[]`), `os`, `search_mode`, `liveness_min_score` (`0.52`–`1.0`). Optional: `compare_min_score` (`0.67`–`0.95`).
