# Face Search (1:N)

> Search for a face in a collection (1:N identification)
> Canonical docs: https://docs.verifik.co/biometrics/search/

### Endpoint

**POST** `https://api.verifik.co/v2/face-recognition/search`

Search one or more probe face images against an enrolled collection (1:N) and return matching persons ranked by descending similarity score above min_score.

- 1:N Deduplication & Identification
- Up to 100 Ranked Matches

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `images` | `string[]` | Yes | — | Array of 1–3 base64 face images of the same person. |
| `min_score` | `number` | Yes | — | Match threshold (`0.2`–`1.0`). Required — omitted returns `409 MissingParameter`. Example: `0.7`. |
| `search_mode` | `string` | Yes | — | Search engine mode (`FAST` or `ACCURATE`). Values: `FAST`, `ACCURATE`. |
| `collection_id` | `string` | No | — | Optional collection UUID `code` to scope the search. Example: `<collection_uuid_code>`. |
| `max_results` | `number` | No | `10` | Maximum number of ranked matches to return (up to `100`). |

### Example Request Body

```json
{
  "images": [
    "<base64>"
  ],
  "collection_id": "<collection_uuid_code>",
  "min_score": 0.7,
  "search_mode": "FAST",
  "max_results": 10
}
```

### Sample Responses

#### 200 OK

Ranked array of matching enrolled persons above min_score.

```json
{
  "id": "SRCH1",
  "data": [
    {
      "id": "person_id",
      "name": "John Doe",
      "score": 0.93,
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

## Notes

- Provide 1–3 images of the same person in `images` for higher recall.
- Use `collections[].code` (36-character UUID) as `collection_id`.
- See [Face Image Requirements](/biometrics/face-image-requirements).

Plaintext Markdown Reference

### Endpoint

```
POST https://api.verifik.co/v2/face-recognition/search
```

- Headers: `Content-Type: application/json`, `Authorization: Bearer <token>`
- Required body: `images`, `min_score` (`0.2`–`1.0`), `search_mode` (`FAST` | `ACCURATE`). Optional: `collection_id`, `max_results`.
