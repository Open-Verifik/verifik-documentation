# Liveness Score

> Liveness score for a single face image (stable public API)
> Canonical docs: https://docs.verifik.co/biometrics/liveness-score/

### Endpoint

**POST** `https://api.verifik.co/v2/face-recognition/liveness-score`

Returns a single-image passive presentation attack detection (PAD) liveness score and pass/fail outcome using Verifik's iBeta Level 2 certified biometric stack.

- iBeta Level 2 Certified
- ISO 30107 Level 1 & 2 PAD
- Same AppFeature billing as /liveness

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `os` | `string` | Yes | — | Origin of capture (`DESKTOP`, `IOS`, `ANDROID`). Values: `DESKTOP`, `IOS`, `ANDROID`. |
| `image` | `string` | Yes | — | Base64 image data (data URI or raw base64) or `https` URL (downloaded and converted internally). Example: `<base64 or https url>`. |
| `collection_id` | `string` | No | — | Optional collection to associate with the liveness attempt. |
| `liveness_min_score` | `number` | No | `0.6` | Threshold for pass/fail (`liveness_score > min_score`). Example: `0.6`. |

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

Passive face liveness score and pass/fail decision.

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

```json
{
  "message": "Authentication required",
  "code": "UNAUTHORIZED"
}
```

#### 409 MissingParameter

```json
{
  "message": "\"os\" is required",
  "code": "MissingParameter"
}
```

## vs `/liveness`

| | `POST .../liveness` | `POST .../liveness-score` |
| --- | --- | --- |
| Use | Standard liveness detection | Score-focused liveness response |
| Billing | Liveness AppFeature | Same liveness AppFeature (path rewritten for credits) |
| Body | `os`, `image`, optional `collection_id`, `liveness_min_score` | Same |

## Image requirements

The frame must contain a single fully visible face with a face box of at least `224x224` pixels, at least 25 pixels of border padding, at least 80 pixels between the pupils, and no more than ±30° pitch or yaw. See [Face Image Requirements](/biometrics/face-image-requirements).

Plaintext Markdown Reference

### Endpoint

```
POST https://api.verifik.co/v2/face-recognition/liveness-score
```

- Headers: `Content-Type: application/json`, `Authorization: Bearer <token>`
- Required body: `os`, `image`. Optional: `collection_id`, `liveness_min_score` (default `0.6`).
