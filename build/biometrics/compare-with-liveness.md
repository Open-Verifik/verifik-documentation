# Compare with Liveness (Sequential)

> 1:1 comparison plus liveness detection with thresholds
> Canonical docs: https://docs.verifik.co/biometrics/compare-with-liveness/

### Endpoint

**POST** `https://api.verifik.co/v2/face-recognition/compare-with-liveness`

Executes 1:1 face comparison first and, if compare_min_score is met (or omitted), proceeds sequentially to run passive liveness detection on the probe image. Gallery supports HTTPS URLs.

- Sequential Compare → Liveness
- Gallery accepts Base64 or HTTPS URLs

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `probe` | `string` | Yes | — | Base64 image string for the live capture. Example: `<base64>`. |
| `gallery` | `string[]` | Yes | — | Array of base64 image strings or `https` URLs (fetched and converted internally). |
| `search_mode` | `string` | Yes | — | Comparison engine mode (`FAST` or `ACCURATE`). Values: `FAST`, `ACCURATE`. |
| `liveness_min_score` | `number` | No | `0.6` | Passive liveness threshold. Example: `0.6`. |
| `compare_min_score` | `number` | No | — | Optional comparison threshold (`0.67`–`0.95`). Hosted SmartEnroll default is `0.85`. |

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

#### 200 OK

Combined comparison and liveness results.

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

#### 409 MissingParameter

```json
{
  "message": "\"search_mode\" is required",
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

## Notes

- Comparison runs first; liveness runs on `probe` when `compare_min_score` is met or omitted.
- `gallery` supports `https` URLs and downloads/converts them internally.
- See [Face Image Requirements](/biometrics/face-image-requirements) for capture guidelines.

Plaintext Markdown Reference

### Endpoint

```
POST https://api.verifik.co/v2/face-recognition/compare-with-liveness
```

- Headers: `Content-Type: application/json`, `Authorization: Bearer <token>`
- Required body: `probe`, `gallery`, `search_mode`. Optional: `liveness_min_score` (default `0.6`), `compare_min_score` (`0.67`–`0.95`).
