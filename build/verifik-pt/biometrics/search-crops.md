# Face Search 1:N (Crops)

> 1:N search optimized for small face crops (e.g. max ~120×120)
> Canonical docs: https://docs.verifik.co/verifik-pt/biometrics/search-crops/

### Endpoint

**POST** `https://api.verifik.co/v2/face-recognition/search/crops`

Performs 1:N face search using cropped face images instead of full frames. Use this when you only have tight face crops (for example after detection or from a low-resolution pipeline). Validation requires a higher minimum score than the standard Face Search endpoint (min_score 0.5–1 here vs 0.2–1 on /search).

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `images` | `string[]` | Yes | — | Base64 face crops and/or HTTPS image URLs (same subject; small crops work best). |
| `collectionid` | `string` | No | — | Restrict search to this collection. |
| `maxresults` | `number` | No | `10` | Maximum results to return. Default 10, up to 100. |
| `minscore` | `number` | Yes | — | Match threshold 0.5–1. |
| `searchmode` | `string` | Yes | — | One of FAST or ACCURATE. |

### Example Request Body

```json
{
  "images": [
    "<base64-small>"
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

Results are ranked by descending similarity score, and only entries above `min_score` are returned. Recall depends on the quality of each crop: a face that is small, heavily rotated or occluded will match poorly even against a good enrolment.

See [Face Image Requirements](/biometrics/face-image-requirements) for the capture rules and threshold reference shared by the search, liveness and comparison endpoints.

### Notes

- Prefer **tight face crops**; this path is tuned for small regions (often around **120×120** or similar). Very large full-frame images are a better fit for [`/v2/face-recognition/search`](/biometrics/search).
- Each string in `images` may be raw base64 or an **HTTPS URL** to an image; URLs are fetched and converted server-side.
- Use `ACCURATE` when you need higher precision; use `FAST` for lower latency.

### Related documentation

1. **[Face Search (1:N)](/biometrics/search)** — Standard gallery search with full face images; `min_score` allows **0.2–1**.
2. **[Face Search 1:N (Live)](/biometrics/search-live-face)** — Liveness on the probe image, then 1:N search.
3. **[Face Search 1:N (Active User)](/biometrics/search-active-user)** — 1:N search for active-session flows without liveness on the probe.
4. **[Verify Face (1:1)](/biometrics/verify-face)** — Match crops or images against a **known** enrolled person id.
5. **[Face Detection](/verifik-biometrics-apis/liveness/face-detection)** — Detect faces in an image to obtain crops before calling search.
6. **[List all persons](/resources/list-all-persons)** — Inspect enrolled persons and metadata for your client.

Referência Markdown em texto simples

### Endpoint

```
POST https://api.verifik.co/v2/face-recognition/search/crops
```

- Body params: `images`, `collectionid`, `maxresults`, `minscore`, `searchmode`
