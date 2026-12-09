# Face Search (1:N) or Crop

> Search for a face in a collection (1:N identification) or search using cropped images
> Canonical docs: https://docs.verifik.co/verifik-biometrics-apis/search/search-1-n-or-crop/

### Endpoint

**POST** `https://api.verifik.co/v2/face-recognition/search`

Searches one or more images against a face collection and returns potential matches ranked by similarity. This endpoint supports both full images and cropped face images.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `images` | `string[]` | Yes | — | Array of base64 images (max suggested: 3) of the same person. Can be full images or cropped face images. |
| `collectionid` | `string` | No | — | Restrict search to this collection. |
| `maxresults` | `number` | No | — | Maximum results to return. |
| `minscore` | `number` | Yes | — | Match threshold (0.2–1.0). |
| `searchmode` | `string` | Yes | — | One of FAST or ACCURATE. |

### Example Request Body

```json
{
  "images": [
    "<base64>"
  ],
  "collection_id": "<collection_id>",
  "min_score": 0.7,
  "search_mode": "FAST",
  "max_results": 10
}
```

### Sample Responses

#### 200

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

#### 401

```json
{
  "message": "Authentication required",
  "code": "UNAUTHORIZED"
}
```

#### 403

```json
{
  "message": "token_expired",
  "code": "FORBIDDEN"
}
```

#### 409

```json
{
  "message": "\"min_score\" is required",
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

### Notes

- Provide 1–3 images of the same person in `images` for better recall.
- Use `ACCURATE` for higher precision at the cost of latency; use `FAST` for speed.
- This endpoint supports both full images and cropped face images. When using cropped images, ensure they contain a clear view of the face.

Plaintext Markdown Reference

### Endpoint

```
POST https://api.verifik.co/v2/face-recognition/search
```

- Body params: `images`, `collectionid`, `maxresults`, `minscore`, `searchmode`
