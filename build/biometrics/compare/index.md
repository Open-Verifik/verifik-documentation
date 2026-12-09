# Face Comparison

> 1:1 face comparison to verify identity
> Canonical docs: https://docs.verifik.co/biometrics/compare/

### Endpoint

**POST** `https://api.verifik.co/v2/face-recognition/compare`

Compare a probe face image against one or more gallery face images (for example selfie vs ID document portrait) and return a normalized similarity score.

- 1:1 Face Matching
- FAST & ACCURATE modes

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `probe` | `string[]` | Yes | — | Array with at least one raw base64 face image string. |
| `gallery` | `string[]` | Yes | — | Array of raw base64 face image strings to compare against. |
| `search_mode` | `string` | Yes | — | Speed vs accuracy engine mode (`FAST` or `ACCURATE`). Values: `FAST`, `ACCURATE`. |
| `compare_min_score` | `number` | No | `0.85` | Pass threshold for the comparison score (`0.67`–`0.95`). Example: `0.85`. |

### Example Request Body

```json
{
  "probe": [
    "<base64>"
  ],
  "gallery": [
    "<base64>",
    "<base64>"
  ],
  "search_mode": "ACCURATE",
  "compare_min_score": 0.85
}
```

### Sample Responses

#### 200 OK

1:1 similarity score returned in certified Verifik envelope.

```json
{
  "id": "AB12C",
  "data": {
    "score": 0.91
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

## Face-match thresholds

| Context | Typical / allowed values |
| --- | --- |
| Hosted SmartEnroll / project flow default | **`0.85`** (`compareMinScore`) |
| Hosted SmartEnroll / project flow allowed range | **`0.65`–`0.95`** |
| Direct API (`compare_min_score`) | **`0.67`–`0.95`** (default `0.85` if omitted) |

Printed ID portraits often score lower against live selfies than live-vs-live comparisons. See [Face Image Requirements](/biometrics/face-image-requirements).

## Notes

- `probe` and `gallery` must be base64 strings; images shorter than ~100 characters return `412:only_images_in_base64`.
- Server-side `cropFace` is not supported on compare endpoints.
- To read a SmartEnroll face-compare result, use [`GET /v2/app-registrations/:id?populates[]=compareFaceVerification`](/resources/app-registrations/retrieve-an-app-registration).

Plaintext Markdown Reference

### Endpoint

```
POST https://api.verifik.co/v2/face-recognition/compare
```

- Headers: `Content-Type: application/json`, `Authorization: Bearer <token>`
- Required body: `probe` (`string[]`), `gallery` (`string[]`), `search_mode` (`FAST` | `ACCURATE`). Optional: `compare_min_score` (`0.67`–`0.95`).
