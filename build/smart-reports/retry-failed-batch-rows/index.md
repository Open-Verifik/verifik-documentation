# Retry failed Smart Batch rows

> Re-queue failed and partial Smart Batch rows without re-running or re-charging completed rows.
> Canonical docs: https://docs.verifik.co/smart-reports/retry-failed-batch-rows/

### Endpoint

**POST** `https://api.verifik.co/v2/smart-batches/{id}/retry-failed`

This endpoint is also reachable through the Smart-Agent proxy at https://ai.verifik.co/v2/smart-batches/{id}/retry-failed using your own per-client Authorization: Bearer . Shared x402 execution is blocked with 403 Forbidden.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer ` | Yes |

### Path Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `id` | `string` | Yes | — | SmartBatch ObjectId. |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `rowIndexes` | `integer[]` | No | — | Specific 0-based row indexes (>= 0, maximum 10000 items) to retry. Omit to retry all "failed" and "partial" rows. |

### Example Path Parameters

```json
{
  "id": "id_123456"
}
```

### Example Request Body

```json
{
  "rowIndexes": [
    2,
    5
  ]
}
```

### Sample Responses

#### 200 OK

```json
{
  "data": {
    "batch": {
      "_id": "6801a2b3c4d5e6f7a8b9c0d3",
      "batchConfiguration": "6801a2b3c4d5e6f7a8b9c0d4",
      "client": "507f1f77bcf86cd799439013",
      "name": "Colombia Onboarding — November",
      "status": "processing",
      "executor": "featureRunner",
      "source": "smart_batch",
      "headlessRun": true,
      "creditsSpent": 0.4,
      "totalRows": 10,
      "completedRows": 8,
      "failedRows": 0,
      "partialRows": 0,
      "createdAt": "2026-11-24T20:00:00.000Z",
      "updatedAt": "2026-11-24T20:20:00.000Z"
    },
    "retried": 2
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
  "message": "batch_not_found",
  "code": "NotFound"
}
```

#### 409 (Batch processing)

```json
{
  "message": "batch_is_processing",
  "code": "Conflict"
}
```

Re-enqueue rows in `"failed"` or `"partial"` status on a `SmartBatch` without affecting rows that already completed. Optionally pass `rowIndexes` to retry only a specific subset of rows; omit `rowIndexes` to retry every `"failed"` and `"partial"` row in the batch.

The request fails with `409 Conflict` (`batch_is_processing`) if the batch is currently in `"processing"` status. Returning `retried: 0` indicates no eligible failed or partial rows matched.

### Notes

- Send `{}` (or omit `rowIndexes`) to retry all `"failed"` and `"partial"` rows at once.
- When `rowIndexes` is supplied, rows in `"completed"` or `"pending"` status are ignored even if their index is included.
- To re-run only specific step sequences on a single row while preserving results from other steps, use [Retry Smart Batch row steps](/smart-reports/retry-batch-row-steps).

### Related

- [Smart Reports Overview](/smart-reports)
- [Headless API Guide](/smart-reports/headless-api-guide)
- [Smart Reports Webhooks](/resources/smart-reports-webhooks)
- [Run a Smart Report](/smart-reports/run-a-smart-report)
- [Retry Smart Batch row steps](/smart-reports/retry-batch-row-steps)
- [Get Smart Batch progress](/smart-reports/get-smart-batch-progress)

Plaintext Markdown Reference

### Endpoint

```
POST https://api.verifik.co/v2/smart-batches/{id}/retry-failed
```

- Path params: `id`
- Body params: `rowIndexes`
