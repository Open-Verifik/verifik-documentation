# Face Search 1:N (Crops)

> 1:N search optimized for small face crops (e.g. max ~120×120)
> Canonical docs: https://docs.verifik.co/biometrics/search-crops/

### Endpoint

**POST** `https://api.verifik.co/v2/face-recognition/search/crops`

1:N face identification tuned specifically for tight face crops (around 120×120) produced by detection pipelines or low-resolution cameras. Supports Base64 crops or HTTPS image URLs.

- Tuned for Tight Face Crops (~120×120)
- Accepts Base64 or HTTPS URLs

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `images` | `string[]` | Yes | — | Base64 face crops and/or HTTPS image URLs of the same subject. |
| `min_score` | `number` | Yes | — | Match threshold (`0.5`–`1.0`). Example: `0.7`. |
| `search_mode` | `string` | Yes | — | Search engine mode (`FAST` or `ACCURATE`). Values: `FAST`, `ACCURATE`. |
| `collection_id` | `string` | No | — | Optional collection UUID `code`. Example: `<collection_uuid_code>`. |
| `max_results` | `number` | No | `10` | Maximum results to return (up to `100`). |

### Example Request Body

```json
{
  "images": [
    "<base64-small>"
  ],
  "collection_id": "<collection_uuid_code>",
  "min_score": 0.7,
  "search_mode": "FAST",
  "max_results": 10
}
```

### Sample Responses

#### 200 OK

Ranked candidate persons matching the face crop.

```json
{
  "id": "SC01",
  "data": [
    {
      "id": "person_id",
      "name": "John Doe",
      "score": 0.91,
      "thumbnails": [
        {
          "id": "thumb_id",
          "thumbnail": "<base64>"
        }
      ]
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

## Related documentation

1. **[Face Search (1:N)](/biometrics/search)** — Standard gallery search with full face images (`min_score` `0.2`–`1`).
2. **[Face Search 1:N (Live)](/biometrics/search-live-face)** — Liveness on the probe image, then 1:N search.
3. **[Face Search 1:N (Active User)](/biometrics/search-active-user)** — 1:N search for active-session flows without liveness.
4. **[Verify Face (1:1)](/biometrics/verify-face)** — Match crops or images against a known enrolled person ID.
5. **[Face Detection](/biometrics/face-validation)** — Detect faces in an image before calling search.
6. **[List all persons](/resources/list-all-persons)** — Inspect enrolled persons and metadata for your client.

Plaintext Markdown Reference

### Endpoint

```
POST https://api.verifik.co/v2/face-recognition/search/crops
```

- Headers: `Content-Type: application/json`, `Authorization: Bearer <token>`
- Required body: `images`, `min_score` (`0.5`–`1.0`), `search_mode`. Optional: `collection_id`, `max_results`.
