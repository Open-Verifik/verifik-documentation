# List Smart Batches

> List Smart Batches for the authenticated client with filtering, search, sorting, and optional pagination.
> Canonical docs: https://docs.verifik.co/smart-reports/list-smart-batches/

### Endpoint

**GET** `https://api.verifik.co/v2/smart-batches`

This endpoint is also reachable through the Smart-Agent proxy at https://ai.verifik.co/v2/smart-batches using your own per-client Authorization: Bearer . Shared x402 execution is blocked with 403 Forbidden.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer ` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `batchConfiguration` | `string` | No | — | Filter batches by BatchConfiguration ObjectId. |
| `status` | `string` | No | — | Filter by batch status: "draft", "pending", "processing", "paused", "completed", "failed", or "cancelled". |
| `page` | `number` | No | — | Page number (>= 1). Enables pagination and adds total, limit, page, and pages to the response. |
| `limit` | `number` | No | — | Maximum items per response (1 to 200). |
| `perPage` | `number` | No | `s` | Page size (1 to 200) when page is set. Defaults to 20. |
| `includeRows` | `boolean` | No | — | Set true to include rows on each returned batch. When omitted or false, rows is excluded. |
| `search` | `string` | No | — | Case-insensitive regex search on batch name. Example: `Colombia`. |
| `sort` | `string` | No | `s` | Sort field and direction. Defaults to "-createdAt". |
| `sortBy` | `string` | No | — | Sort field name when paired with sortOrder. |
| `sortOrder` | `string` | No | — | Sort direction for sortBy: "asc" or "desc". |

### Example Query

```json
{
  "status": "processing",
  "page": 1,
  "perPage": 20,
  "search": "Colombia",
  "sort": "-createdAt"
}
```

### Sample Responses

#### 200 OK (With page)

```json
{
  "data": [
    {
      "_id": "6801a2b3c4d5e6f7a8b9c0d3",
      "batchConfiguration": {
        "_id": "6801a2b3c4d5e6f7a8b9c0d4",
        "name": "Colombia Identity Check"
      },
      "client": {
        "_id": "507f1f77bcf86cd799439013"
      },
      "name": "Colombia Onboarding — November",
      "status": "processing",
      "executor": "browser",
      "source": "smart_batch",
      "headlessRun": false,
      "creditsSpent": 0.4,
      "totalRows": 25,
      "completedRows": 10,
      "failedRows": 0,
      "partialRows": 0,
      "startedAt": "2026-11-24T19:50:00.000Z",
      "createdAt": "2026-11-24T19:48:00.000Z",
      "updatedAt": "2026-11-24T19:52:00.000Z"
    }
  ],
  "total": 1,
  "limit": 20,
  "page": 1,
  "pages": 1
}
```

#### 200 OK (Without page)

```json
{
  "data": [
    {
      "_id": "6801a2b3c4d5e6f7a8b9c0d3",
      "batchConfiguration": {
        "_id": "6801a2b3c4d5e6f7a8b9c0d4",
        "name": "Colombia Identity Check"
      },
      "client": {
        "_id": "507f1f77bcf86cd799439013"
      },
      "name": "Colombia Onboarding — November",
      "status": "processing",
      "executor": "browser",
      "source": "smart_batch",
      "headlessRun": false,
      "creditsSpent": 0.4,
      "totalRows": 25,
      "completedRows": 10,
      "failedRows": 0,
      "partialRows": 0,
      "startedAt": "2026-11-24T19:50:00.000Z",
      "createdAt": "2026-11-24T19:48:00.000Z",
      "updatedAt": "2026-11-24T19:52:00.000Z"
    }
  ]
}
```

#### 401

```json
{
  "message": "Unauthorized",
  "code": "Unauthorized"
}
```

#### 403

```json
{
  "message": "Shared x402 execution is forbidden on this endpoint",
  "code": "Forbidden"
}
```

#### 409

```json
{
  "message": "\"status\" must be one of [draft, pending, processing, paused, completed, failed, cancelled]",
  "code": "MissingParameter"
}
```

List the `SmartBatch` records belonging to the authenticated client account. Results default to newest first (`-createdAt`) and exclude the `rows` array unless you explicitly pass `includeRows=true`, keeping list responses compact.

Send `page` to enable paginated output with `total`, `limit`, `page`, and `pages` metadata. Omit `page` to receive `{ data }` containing the matching batch array without pagination fields. Listing batches does not run checks and does not spend credits.

### Notes

- Results are scoped to the authenticated client (`clientId` on your JWT).
- Leaving `includeRows` omitted or `false` keeps list responses small; fetch full `rows` for one batch using [Retrieve a Smart Batch](/smart-reports/retrieve-a-smart-batch).
- Invalid query values or unknown query keys fail Joi validation with `409 MissingParameter`.
- When `page` is provided (`>= 1`), `perPage` defaults to `20` and supports `1` through `200`.

### Related

- [Smart Reports Overview](/smart-reports)
- [Headless API Guide](/smart-reports/headless-api-guide)
- [Smart Reports Webhooks](/resources/smart-reports-webhooks)
- [Run a Smart Report](/smart-reports/run-a-smart-report)
- [Create a Smart Batch](/smart-reports/create-a-smart-batch)
- [Retrieve a Smart Batch](/smart-reports/retrieve-a-smart-batch)

Plaintext Markdown Reference

### Endpoint

```
GET https://api.verifik.co/v2/smart-batches
```

- Query params: `batchConfiguration`, `status`, `page`, `limit`, `perPage`, `includeRows`, `search`, `sort`, `sortBy`, `sortOrder`
