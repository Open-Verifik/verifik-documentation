# Liveness Detection

> Detect if a face is live or from a static image/video
> Canonical docs: https://docs.verifik.co/verifik-pt/biometrics/liveness/

### Endpoint

**POST** `https://api.verifik.co/v2/face-recognition/liveness`

Detects whether a submitted face image comes from a live person or a spoof (photo, screen replay, printed copy). Returns a liveness score and a pass/fail outcome based on a minimum score threshold.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `os` | `string` | Yes | — | Origin of capture. Suggested: DESKTOP, IOS, ANDROID. |
| `image` | `string` | Yes | — | Base64 image data (data URI or raw base64). If an https URL is provided, it will be downloaded and converted internally. Example: `<base64 or https url>`. |
| `collectionid` | `string` | No | — | Optional collection to associate with the liveness attempt. |
| `livenessminscore` | `number` | No | `0.6` | Threshold for pass/fail. Default: 0.6. |

### Example Request Body

```json
{
  "os": "DESKTOP",
  "image": "<base64 or https url>",
  "liveness_min_score": 0.6
}
```

### Sample Responses

#### 200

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
  "message": "\"os\" is required",
  "code": "MissingParameter"
}
```

#### 500

```json
{
  "message": "internal_error",
  "code": "ERROR"
}
```

> **TIP: Looking for ID card anti-spoofing?**
This endpoint verifies **face liveness** (live person vs. selfie spoof). To verify that an **identity document image** is a genuine physical card—not a screen replay, printed copy, swapped portrait, or digital edit—see [Document Liveness](/resources/document-liveness).

### Presentation attack detection (PAD)

Verifik’s face liveness uses our biometric stack with presentation attack detection (PAD). Liveness is **iBeta Level 2 certified** and aligned with **ISO 30107 Level 1 and Level 2**. It is designed to detect common spoofing vectors such as **printed photos, video replay, and 3D masks**, using a single-image liveness check.

### Image requirements

Liveness rejects unusable frames before scoring them, so capture quality drives your pass rate. The frame must contain a single fully visible face with a face box of at least `224x224` pixels, at least 25 pixels of padding from the image borders, at least 80 pixels between the pupils, and no more than ±30 degrees of pitch or yaw. Sunglasses and fish-eye lenses are not supported.

See [Face Image Requirements](/biometrics/face-image-requirements) for the full rules, the rejection reason codes and the guidance to show users for each one.

### Notes

- Ensure `Authorization: Bearer <token>` is present; otherwise you will receive 401/403.
- `image` may be base64 or an `https` URL. If URL, the service fetches and converts it internally.
- Pass/fail is determined by `liveness_score > min_score` (default `min_score` is 0.6, configurable via `liveness_min_score`).
- Optional `collection_id` is validated for the authenticated client.

Referência Markdown em texto simples

### Endpoint

```
POST https://api.verifik.co/v2/face-recognition/liveness
```

- Body params: `os`, `image`, `collectionid`, `livenessminscore`
