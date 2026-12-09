# Face Comparison

> 1:1 face comparison to verify identity
> Canonical docs: https://docs.verifik.co/verifik-pt/biometrics/compare/

### Endpoint

**POST** `https://api.verifik.co/v2/face-recognition/compare`

Compares a probe image against one or more gallery images and returns a similarity score. Use search_mode to balance speed and accuracy.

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
  "search_mode": "FAST"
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

### Image requirements

Match scores degrade when either face is small, cropped, heavily rotated or occluded. Comparison is more forgiving than liveness, but the same capture guidance still raises your match rates.

See [Face Image Requirements](/biometrics/face-image-requirements) for the capture rules and threshold reference shared by the comparison, liveness and search endpoints.

### Face-match thresholds

| Context | Typical / allowed values |
| --- | --- |
| Hosted SmartEnroll / project flow default | **`0.85`** (`compareMinScore`) |
| Hosted SmartEnroll / project flow allowed range | **`0.65`–`0.95`** |
| Direct API (`compare_min_score`) | **`0.67`–`0.95`** (default `0.85` if omitted) |

Printed ID portraits are often faded, scratched, or low-resolution. Some Colombian cédulas are especially poor, and the same document-quality problem can appear in other countries. Live selfie vs printed photo scores **lower** than live-vs-live. A score around **0.65–0.75** can still be a valid match for printed-document gallery images. Lowering the hosted threshold toward **`0.65`** increases acceptance of genuine printed-doc matches and may raise false accepts. Keep `0.85` unless you see real users failing. Prefer face-focused gallery/probe images; server-side `cropFace` is **not supported** on face-recognition compare endpoints (omit the field; prepare crops client-side if needed).

### Notes

- `probe` and `gallery` must be base64 strings; images shorter than ~100 characters are rejected with `412:only_images_in_base64`.
- `search_mode` must be `FAST` or `ACCURATE` (required by validation).
- Response is wrapped with `id`, `data`, and `signature` per standard middleware.
- There is **no** `GET /v2/face-verifications/:id`. To read a SmartEnroll face-compare result, use [`GET /v2/app-registrations/:id?populates[]=compareFaceVerification`](/resources/app-registrations/retrieve-an-app-registration). FaceVerification records expire after about **90 days** in production (shorter in development).

Referência Markdown em texto simples

### Endpoint

```
POST https://api.verifik.co/v2/face-recognition/compare
```

- Body params: `probe`, `gallery`, `searchmode`, `compareminscore`
