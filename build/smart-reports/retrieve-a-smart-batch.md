# Retrieve a Smart Batch

> Retrieve a Smart Batch by ID, merging stored row results and healing incomplete rows.
> Canonical docs: https://docs.verifik.co/smart-reports/retrieve-a-smart-batch/

### Endpoint

**GET** `https://api.verifik.co/v2/smart-batches/{id}`

This endpoint is also reachable through the Smart-Agent proxy at https://ai.verifik.co/v2/smart-batches/{id} using your own per-client Authorization: Bearer . Shared x402 execution is blocked with 403 Forbidden.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer ` | Yes |

### Path Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `id` | `string` | Yes | — | SmartBatch ObjectId. |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `select` | `string` | No | — | Field projection expression (for example "-rows" to exclude row payloads). |
| `columns` | `string` | No | — | Subset of fields to include on the returned document. |
| `populates[]` | `string[]` | No | — | Related documents to populate: "batchConfiguration" and/or "client". |

### Example Path Parameters

```json
{
  "id": "id_123456"
}
```

### Example Query

```json
{
  "populates[]": [
    "batchConfiguration",
    "client"
  ]
}
```

### Sample Responses

#### 200 OK

```json
{
  "data": {
    "_id": "6801a2b3c4d5e6f7a8b9c0d3",
    "batchConfiguration": {
      "_id": "6801a2b3c4d5e6f7a8b9c0d4",
      "name": "Colombia Identity Check"
    },
    "client": {
      "_id": "507f1f77bcf86cd799439013"
    },
    "name": "Colombia Onboarding — November",
    "status": "completed",
    "executor": "browser",
    "source": "smart_batch",
    "headlessRun": false,
    "creditsSpent": 0.04,
    "rows": [
      {
        "rowIndex": 0,
        "inputData": {
          "documentType": "CC",
          "documentNumber": "1032386359"
        },
        "status": "completed",
        "results": {
          "1": {
            "fullName": "JANE DOE",
            "documentNumber": "1032386359"
          }
        },
        "errors": [],
        "creditsSpent": 0.04,
        "attemptCount": 1,
        "processedAt": "2026-11-24T20:01:00.000Z"
      }
    ],
    "totalRows": 1,
    "completedRows": 1,
    "failedRows": 0,
    "partialRows": 0,
    "startedAt": "2026-11-24T20:00:00.000Z",
    "completedAt": "2026-11-24T20:01:00.000Z",
    "createdAt": "2026-11-24T19:58:00.000Z",
    "updatedAt": "2026-11-24T20:01:00.000Z"
  }
}
```

#### 200 OK (Not found)

```json
{
  "data": null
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
  "message": "\"id\" is required",
  "code": "MissingParameter"
}
```

Retrieve a single `SmartBatch` document by ID for the authenticated client. Before returning the payload, the server merges any externally stored `smartbatchrows` outputs into `rows[].results` and runs `healIncompleteRows()` to reopen rows marked `completed` that are missing enabled configuration steps.

If the batch does not exist or belongs to a different client account, the endpoint returns `200` with `{ "data": null }`. Reading a batch does not run checks or spend credits.

### Notes

- External `smartbatchrows` step results are merged into `rows[].results` automatically when reading the batch.
- `healIncompleteRows()` inspects each `completed` row against enabled `batchConfiguration` steps and reopens any row missing step output or errors back to `pending`.
- For frequent status polling, prefer [Get Smart Batch progress](/smart-reports/get-smart-batch-progress) to avoid pulling full row payloads repeatedly.

### Related

- [Smart Reports Overview](/smart-reports)
- [Headless API Guide](/smart-reports/headless-api-guide)
- [Smart Reports Webhooks](/resources/smart-reports-webhooks)
- [Run a Smart Report](/smart-reports/run-a-smart-report)
- [Get Smart Batch progress](/smart-reports/get-smart-batch-progress)
- [Update a Smart Batch](/smart-reports/update-a-smart-batch)

Plaintext Markdown Reference

### Endpoint

```
GET https://api.verifik.co/v2/smart-batches/{id}
```

- Path params: `id`
- Query params: `select`, `columns`, `populates[]`
