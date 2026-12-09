# Liveness Detection

> Detect if a face is live or from a static image/video
> Canonical docs: https://docs.verifik.co/biometrics/liveness/

### Endpoint

**POST** `https://api.verifik.co/v2/face-recognition/liveness`

Detects whether a submitted face image comes from a live person or a spoof (printed photo, screen replay, video replay, or 3D mask). Returns a single-image liveness score and a pass/fail outcome based on liveness_min_score.

- iBeta Level 2 Certified
- ISO 30107 Level 1 & 2 PAD
- Single-image passive check

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `os` | `string` | Yes | — | Origin of capture. Suggested values: `DESKTOP`, `IOS`, `ANDROID`. Values: `DESKTOP`, `IOS`, `ANDROID`. |
| `image` | `string` | Yes | — | Base64 image data (data URI or raw base64). If an `https` URL is provided, it will be downloaded and converted internally. Example: `<base64 or https url>`. |
| `collection_id` | `string` | No | — | Optional collection ID (validated for the authenticated client) to associate with the liveness attempt. |
| `liveness_min_score` | `number` | No | `0.6` | Threshold for pass/fail. Pass is determined by `liveness_score > min_score`. Example: `0.6`. |

### Example Request Body

```json
{
  "os": "DESKTOP",
  "image": "<base64 or https url>",
  "liveness_min_score": 0.6
}
```

### Sample Responses

#### 200 OK

Live face detected with score above liveness_min_score.

```json
{
  "id": "JQ4RM",
  "data": {
    "passed": true,
    "min_score": 0.6,
    "liveness_score": 0.98
  },
  "signature": {
    "message": "Certified by Verifik.co",
    "dateTime": "January 16, 2024 3:44 PM"
  }
}
```

#### 401 Unauthorized

Missing or invalid Authorization Bearer token.

```json
{
  "message": "Authentication required",
  "code": "UNAUTHORIZED"
}
```

#### 403 Forbidden

Expired Bearer token.

```json
{
  "message": "token_expired",
  "code": "FORBIDDEN"
}
```

#### 409 MissingParameter

Required parameter omitted from request body.

```json
{
  "message": "\"os\" is required",
  "code": "MissingParameter"
}
```

#### 500 Error

Unexpected server error.

```json
{
  "message": "internal_error",
  "code": "ERROR"
}
```

For the score-focused endpoint, see [`POST /v2/face-recognition/liveness-score`](/biometrics/liveness-score).

> **TIP: Looking for ID card anti-spoofing?**
This endpoint verifies **face liveness** (live person vs. selfie spoof). To verify that an **identity document image** is a genuine physical card—not a screen replay, printed copy, swapped portrait, or digital edit—see [Document Liveness](/resources/document-liveness).

## Presentation attack detection (PAD)

Verifik’s face liveness uses our biometric stack with presentation attack detection (PAD). Liveness is **iBeta Level 2 certified** and aligned with **ISO 30107 Level 1 and Level 2**. It is designed to detect common spoofing vectors such as **printed photos, video replay, and 3D masks**, using a single-image liveness check.

## Image requirements

Liveness rejects unusable frames before scoring them, so capture quality drives your pass rate. The frame must contain a single fully visible face with a face box of at least `224x224` pixels, at least 25 pixels of padding from the image borders, at least 80 pixels between the pupils, and no more than ±30 degrees of pitch or yaw. Sunglasses and fish-eye lenses are not supported.

See [Face Image Requirements](/biometrics/face-image-requirements) for the full rules, the rejection reason codes and the guidance to show users for each one.

## Notes

- Ensure `Authorization: Bearer <token>` is present; otherwise you will receive `401`/`403`.
- `image` may be base64 or an `https` URL. If URL, the service fetches and converts it internally.
- Pass/fail is determined by `liveness_score > min_score` (default `min_score` is `0.6`, configurable via `liveness_min_score`).
- Optional `collection_id` is validated for the authenticated client.

Plaintext Markdown Reference

### Endpoint

```
POST https://api.verifik.co/v2/face-recognition/liveness
```

- Headers: `Content-Type: application/json`, `Authorization: Bearer <token>`
- Required params: `os` (`DESKTOP` | `IOS` | `ANDROID`), `image` (base64 or https URL).
- Optional params: `collection_id` (string), `liveness_min_score` (number, default `0.6`).
