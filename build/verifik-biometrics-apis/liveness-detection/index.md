# Liveness Detection

> Detect if a face is live or from a static image/video
> Canonical docs: https://docs.verifik.co/verifik-biometrics-apis/liveness-detection/

### Endpoint

**POST** `https://api.verifik.co/v2/face-recognition/liveness`

Detect if a face is live or from a static image/video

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

Detects whether a submitted face image comes from a live person or a spoof (photo, screen replay, printed copy). Returns a liveness score and a pass/fail outcome based on a minimum score threshold.

### Notes

- Ensure `Authorization: Bearer <token>` is present; otherwise you will receive 401/403.
- `image` may be base64 or an `https` URL. If URL, the service fetches and converts it internally.
- Pass/fail is determined by `liveness_score > min_score` (default `min_score` is 0.6, configurable via `liveness_min_score`).
- Optional `collection_id` is validated for the authenticated client.

Plaintext Markdown Reference

### Endpoint

```
POST https://api.verifik.co/v2/face-recognition/liveness
```

- Body params: `os`, `image`, `collectionid`, `livenessminscore`
