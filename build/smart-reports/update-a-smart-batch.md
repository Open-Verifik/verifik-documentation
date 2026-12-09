# Update a Smart Batch

> Update a Smart Batch name, status, executor, or rows with automatic row stats recalculation.
> Canonical docs: https://docs.verifik.co/smart-reports/update-a-smart-batch/

### Endpoint

**PUT** `https://api.verifik.co/v2/smart-batches/{id}`

This endpoint is also reachable through the Smart-Agent proxy at https://ai.verifik.co/v2/smart-batches/{id} using your own per-client Authorization: Bearer . Shared x402 execution is blocked with 403 Forbidden.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer ` | Yes |

### Path Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `id` | `string` | Yes | — | SmartBatch ObjectId to update. |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `name` | `string` | No | — | Updated batch display name. Maximum 150 characters. Example: `Colombia Onboarding — Updated`. |
| `status` | `string` | No | — | Allowed values: "draft", "pending", "processing", "completed", "failed", or "cancelled". Use POST /v2/smart-batches/{id}/pause for "paused". Values: `"draft"`, `"pending"`, `"processing"`, `"completed"`, `"failed"`, `"cancelled"`. |
| `executor` | `string` | No | — | Allowed values: "queue", "featureRunner", or "browser". Only takes effect when the current batch status is "draft", "pending", or "cancelled". Values: `"queue"`, `"featureRunner"`, `"browser"`. |
| `rows` | `object[]` | No | — | Replacement row list. Wrapped format requires rowIndex and inputData and optionally accepts status, results, errors, and processedAt; flat rows are normalized automatically. |

### Example Path Parameters

```json
{
  "id": "id_123456"
}
```

### Example Request Body

```json
{
  "name": "Colombia Onboarding — Updated",
  "executor": "queue",
  "rows": [
    {
      "rowIndex": 0,
      "inputData": {
        "documentType": "CC",
        "documentNumber": "1032386359"
      },
      "status": "pending"
    }
  ]
}
```

### Sample Responses

#### 200 OK

```json
{
  "data": {
    "_id": "6801a2b3c4d5e6f7a8b9c0d3",
    "batchConfiguration": "6801a2b3c4d5e6f7a8b9c0d4",
    "client": "507f1f77bcf86cd799439013",
    "name": "Colombia Onboarding — Updated",
    "status": "draft",
    "executor": "queue",
    "source": "smart_batch",
    "headlessRun": false,
    "creditsSpent": 0,
    "rows": [
      {
        "rowIndex": 0,
        "inputData": {
          "documentType": "CC",
          "documentNumber": "1032386359"
        },
        "status": "pending",
        "results": {},
        "errors": []
      }
    ],
    "totalRows": 1,
    "completedRows": 0,
    "failedRows": 0,
    "partialRows": 0,
    "createdAt": "2026-11-24T19:58:00.000Z",
    "updatedAt": "2026-11-24T20:06:00.000Z"
  }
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

#### 404

```json
{
  "message": "not_found",
  "code": "NotFound"
}
```

#### 409

```json
{
  "message": "\"status\" must be one of [draft, pending, processing, completed, failed, cancelled]",
  "code": "MissingParameter"
}
```

Update fields on an existing `SmartBatch` owned by the authenticated client. You can update `name`, `status`, `executor`, or replace `rows`. When `rows` is supplied, the server recalculates `totalRows`, `completedRows`, `failedRows`, and `partialRows` and syncs external row snapshots.

Use the dedicated [Pause a Smart Batch](/smart-reports/pause-a-smart-batch) endpoint to transition a batch to `"paused"`. Changing `executor` only takes effect when the batch is currently in `"draft"`, `"pending"`, or `"cancelled"` status.

### Notes

- `"paused"` is not accepted in `PUT /v2/smart-batches/{id}`; call [Pause a Smart Batch](/smart-reports/pause-a-smart-batch) instead.
- Updating `executor` is ignored unless the batch is currently in `"draft"`, `"pending"`, or `"cancelled"` status.
- To add new rows onto an existing batch without replacing existing ones, use [Append rows to a Smart Batch](/smart-reports/append-smart-batch-rows).

### Related

- [Smart Reports Overview](/smart-reports)
- [Headless API Guide](/smart-reports/headless-api-guide)
- [Smart Reports Webhooks](/resources/smart-reports-webhooks)
- [Run a Smart Report](/smart-reports/run-a-smart-report)
- [Append rows to a Smart Batch](/smart-reports/append-smart-batch-rows)
- [Pause a Smart Batch](/smart-reports/pause-a-smart-batch)

Plaintext Markdown Reference

### Endpoint

```
PUT https://api.verifik.co/v2/smart-batches/{id}
```

- Path params: `id`
- Body params: `name`, `status`, `executor`, `rows`
