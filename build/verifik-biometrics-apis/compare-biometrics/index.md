# Compare Biometrics

> Compare biometric data for identity verification
> Canonical docs: https://docs.verifik.co/verifik-biometrics-apis/compare-biometrics/

### Endpoint

**POST** `https://api.verifik.co/v2/face-recognition/compare`

Compare biometric data for identity verification

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `probe` | `string[]` | Yes | — | Array with at least one base64 image string. |
| `gallery` | `string[]` | Yes | — | Array of base64 image strings to compare against. |
| `searchmode` | `string` | Yes | — | One of FAST or ACCURATE. |
| `compareminscore` | `number` | No | `0.85` | Pass threshold for the comparison score (0.67–0.95). Default: 0.85. |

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
  "search_mode": "ACCURATE"
}
```

### Sample Responses

#### 200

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

Compares a probe image against one or more gallery images and returns a similarity score. Use `search_mode` to balance speed and accuracy.

### Notes

- `probe` and `gallery` must be base64 strings; images shorter than ~100 characters are rejected with `412:only_images_in_base64`.
- `search_mode` must be `FAST` or `ACCURATE` (required by validation).
- Response is wrapped with `id`, `data`, and `signature` per standard middleware.
- Server-side `cropFace` is not supported on face-recognition compare endpoints (omit the field).

Plaintext Markdown Reference

### Endpoint

```
POST https://api.verifik.co/v2/face-recognition/compare
```

- Body params: `probe`, `gallery`, `searchmode`, `compareminscore`
