# Face Search 1:N (Active User)

> 1:N search variant without liveness, for active sessions
> Canonical docs: https://docs.verifik.co/biometrics/search-active-user/

### Endpoint

**POST** `https://api.verifik.co/v2/face-recognition/search-active-user`

Fast 1:N face identification using a single probe image without liveness — designed for trusted active-user sessions and repeat authentication flows.

- Fast 1:N Active-Session Search
- No liveness overhead

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `image` | `string` | Yes | — | Base64 face image string. Example: `<base64>`. |
| `os` | `string` | Yes | — | Capture origin (`ANDROID`, `IOS`, or `DESKTOP`). Values: `DESKTOP`, `IOS`, `ANDROID`. |
| `min_score` | `number` | Yes | — | Match threshold (`0.5`–`1.0`). Example: `0.7`. |
| `search_mode` | `string` | Yes | — | Search engine mode (`FAST` or `ACCURATE`). Values: `FAST`, `ACCURATE`. |
| `collection_id` | `string` | No | — | Optional collection UUID `code` to scope the search. Example: `<collection_uuid_code>`. |

### Example Request Body

```json
{
  "image": "<base64>",
  "collection_id": "<collection_uuid_code>",
  "os": "DESKTOP",
  "min_score": 0.7,
  "search_mode": "FAST"
}
```

### Sample Responses

#### 200 OK

Ranked active-user matches above min_score.

```json
{
  "id": "SAU01",
  "data": [
    {
      "id": "person_id",
      "score": 0.93
    }
  ],
  "signature": {
    "message": "Certified by Verifik.co",
    "dateTime": "January 16, 2024 3:44 PM"
  }
}
```

#### 409 MissingParameter

```json
{
  "message": "\"os\" is required",
  "code": "MissingParameter"
}
```

## Notes

- No liveness check is performed; use when you already trust the capture context.
- See [Face Image Requirements](/biometrics/face-image-requirements).

Plaintext Markdown Reference

### Endpoint

```
POST https://api.verifik.co/v2/face-recognition/search-active-user
```

- Headers: `Content-Type: application/json`, `Authorization: Bearer <token>`
- Required body: `image`, `os`, `min_score`, `search_mode`. Optional: `collection_id`.
