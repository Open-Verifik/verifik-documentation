# Verify Face (1:1 vs enrolled person)

> Match probe face images against a specific enrolled person by ID
> Canonical docs: https://docs.verifik.co/verifik-zh/biometrics/verify-face/

### Endpoint

**POST** `https://api.verifik.co/v2/face-recognition/verify`

Verify that one or more probe face images match a specific enrolled person by MongoDB _id, returning the enrolled profile and similarity score when min_score is met.

- 1:1 Against Enrolled Person ID
- Optional Collection Scope

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `id` | `string` | Yes | — | MongoDB `_id` of the enrolled person to verify against. Example: `68defec6a9a7b4933d5652f3`. |
| `images` | `string[]` | Yes | — | Raw base64 face images of the subject. |
| `min_score` | `number` | Yes | — | Match threshold (`0.5`–`1.0`). Example: `0.75`. |
| `search_mode` | `string` | Yes | — | Engine mode (`FAST` or `ACCURATE`). Values: `FAST`, `ACCURATE`. |
| `collection_id` | `string` | No | — | Optional collection scope when the person belongs to multiple collections. |

### Example Request Body

```json
{
  "id": "68defec6a9a7b4933d5652f3",
  "images": [
    "<base64>",
    "<base64>"
  ],
  "min_score": 0.75,
  "search_mode": "FAST"
}
```

### Sample Responses

#### 200 OK

Verified enrolled person profile and similarity score.

```json
{
  "id": "9DVKW",
  "data": {
    "match": {
      "id": "68defec6a9a7b4933d5652f3",
      "name": "Jane Doe",
      "score": 0.9132,
      "gender": "F",
      "date_of_birth": "1990-01-15",
      "thumbnails": [
        {
          "id": "thumb-uuid",
          "thumbnail": "<base64>"
        }
      ],
      "collections": []
    }
  },
  "signature": {
    "message": "Certified by Verifik.co",
    "dateTime": "April 9, 2026 12:12 AM"
  }
}
```

#### 409 MissingParameter

```json
{
  "message": "\"min_score\" is required",
  "code": "MissingParameter"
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

- Unlike [Face Search (1:N)](/verifik-zh/biometrics/search), use this when you already know which enrolled person `id` to test against.
- For comparing two arbitrary image sets without an enrolled `id`, use [Face Comparison](/verifik-zh/biometrics/compare).

Plaintext Markdown Reference

### Endpoint

```
POST https://api.verifik.co/v2/face-recognition/verify
```

- Headers: `Content-Type: application/json`, `Authorization: Bearer <token>`
- Required body: `id`, `images`, `min_score` (`0.5`–`1.0`), `search_mode`. Optional: `collection_id`.
