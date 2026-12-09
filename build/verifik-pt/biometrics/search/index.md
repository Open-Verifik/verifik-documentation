# Face Search (1:N)

> Search for a face in a collection (1:N identification)
> Canonical docs: https://docs.verifik.co/verifik-pt/biometrics/search/

### Endpoint

**POST** `https://api.verifik.co/v2/face-recognition/search`

Searches one or more images against a face collection and returns potential matches ranked by similarity.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `images` | `string[]` | Yes | — | Array of base64 images (max suggested: 3) of the same person. |
| `collectionid` | `string` | No | — | Restrict search to this collection. |
| `maxresults` | `number` | No | `10` | Maximum results to return. Default 10, up to 100. |
| `minscore` | `number` | Yes | — | Match threshold (0.2–1.0). No default — the request fails with 409 MissingParameter if omitted. |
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

### Image requirements

Results are ranked by descending similarity score, and only entries above `min_score` are returned. Recall depends on the quality of the probe image: a face that is small, cropped, heavily rotated or occluded will match poorly even against a good enrolment.

See [Face Image Requirements](/biometrics/face-image-requirements) for the capture rules and threshold reference shared by the search, liveness and comparison endpoints.

### Notes

- Provide 1–3 images of the same person in `images` for better recall.
- Use `ACCURATE` for higher precision at the cost of latency; use `FAST` for speed.

Referência Markdown em texto simples

### Endpoint

```
POST https://api.verifik.co/v2/face-recognition/search
```

- Body params: `images`, `collectionid`, `maxresults`, `minscore`, `searchmode`
