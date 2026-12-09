# Compare with Liveness (Sequential)

> 1:1 comparison plus liveness detection with thresholds
> Canonical docs: https://docs.verifik.co/verifik-pt/biometrics/compare-with-liveness/

### Endpoint

**POST** `https://api.verifik.co/v2/face-recognition/compare-with-liveness`

Performs comparison first and, if the comparison meets compare_min_score (or if not provided), proceeds to liveness on the probe with liveness_min_score.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `probe` | `string` | Yes | — | Base64 image string for the live capture. Example: `<base64>`. |
| `gallery` | `string[]` | Yes | — | Array of base64 image strings to compare against. URLs are supported and will be fetched and converted internally. |
| `searchmode` | `string` | Yes | — | One of FAST or ACCURATE. |
| `livenessminscore` | `number` | No | `0.6` | Liveness threshold; default 0.6 if not provided. |
| `compareminscore` | `number` | No | `0.85` | Optional comparison threshold (0.67–0.95). Hosted SmartEnroll default is 0.85. |

### Example Request Body

```json
{
  "probe": "<base64>",
  "gallery": [
    "<base64>"
  ],
  "search_mode": "FAST",
  "liveness_min_score": 0.6,
  "compare_min_score": 0.8
}
```

### Sample Responses

#### 200

```json
{
  "id": "CWL01",
  "data": {
    "comparison": {
      "score": 0.88
    },
    "liveness": {
      "liveness_score": 0.91,
      "min_score": 0.6,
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
  "message": "\"search_mode\" is required",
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

### Face-match thresholds

| Context | Typical / allowed values |
| --- | --- |
| Hosted SmartEnroll / project flow default | **`0.85`** |
| Direct API (`compare_min_score`) | **`0.67`–`0.95`** |

Printed document faces vs live selfies often score lower than live-vs-live. Values near the API minimum (`0.67`) can be appropriate for printed-CC galleries after you validate false-accept risk. Server-side `cropFace` is **not supported** on this endpoint (ignored if sent); send face-focused images.

### Notes

- Comparison is executed first. Only if `compare_min_score` is not provided or met, liveness is executed on `probe`.
- `liveness_min_score` defaults to 0.6 if not provided.
- Gallery supports `https` URLs and will be downloaded and converted to base64 internally.
- There is **no** `GET /v2/face-verifications/:id`. For SmartEnroll history, populate `compareFaceVerification` on the app registration (records TTL ~**90 days** in production).

Referência Markdown em texto simples

### Endpoint

```
POST https://api.verifik.co/v2/face-recognition/compare-with-liveness
```

- Body params: `probe`, `gallery`, `searchmode`, `livenessminscore`, `compareminscore`
