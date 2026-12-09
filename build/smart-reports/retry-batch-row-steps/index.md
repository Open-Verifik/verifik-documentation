# Retry Smart Batch row steps

> Re-run specific step sequences on a single Smart Batch row while preserving results from all other steps.
> Canonical docs: https://docs.verifik.co/smart-reports/retry-batch-row-steps/

### Endpoint

**POST** `https://api.verifik.co/v2/smart-batches/{id}/retry-steps`

This endpoint is also reachable through the Smart-Agent proxy at https://ai.verifik.co/v2/smart-batches/{id}/retry-steps using your own per-client Authorization: Bearer . Shared x402 execution is blocked with 403 Forbidden.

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
| `rowIndex` | `integer` | Yes | — | 0-based index (>= 0) of the row to partially retry. Example: `2`. |
| `sequences` | `integer[]` | Yes | — | Step sequence numbers (>= 0, minimum 1, maximum 200 items) to clear and re-execute on that row. |

### Example Path Parameters

```json
{
  "id": "id_123456"
}
```

### Example Request Body

```json
{
  "rowIndex": 2,
  "sequences": [
    2,
    3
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
      "completedRows": 9,
      "failedRows": 0,
      "partialRows": 0,
      "createdAt": "2026-11-24T20:00:00.000Z",
      "updatedAt": "2026-11-24T20:22:00.000Z"
    },
    "retried": 2
  }
}
```

#### 400

```json
{
  "message": "retry_steps_invalid",
  "code": "BadRequest"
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

#### 404 (Batch)

```json
{
  "message": "batch_not_found",
  "code": "NotFound"
}
```

Clear and re-queue only specific `sequences` on a single row (`rowIndex`) of a `SmartBatch`, leaving every other step's stored output and every other row untouched. Both `rowIndex` and `sequences` are required.

The server rejects the request with `409 Conflict` if the batch, target row, underlying `FeatureRunner` run, or run item is currently processing (`batch_is_processing`, `row_is_processing`, `run_is_processing`, `item_is_processing`).

### Notes

- Stored `results` and `errors` are cleared only for the specified `sequences` on `rowIndex`; outcomes for all other step sequences remain intact.
- Possible `409 Conflict` reasons are `batch_is_processing`, `row_is_processing`, `run_is_processing`, and `item_is_processing`.
- Passing invalid or empty step sequence references returns `400 BadRequest` (`retry_steps_invalid`).
- To retry entire failed or partial rows across the batch, use [Retry failed Smart Batch rows](/smart-reports/retry-failed-batch-rows).

### Related

- [Smart Reports Overview](/smart-reports)
- [Headless API Guide](/smart-reports/headless-api-guide)
- [Smart Reports Webhooks](/resources/smart-reports-webhooks)
- [Run a Smart Report](/smart-reports/run-a-smart-report)
- [Retry failed Smart Batch rows](/smart-reports/retry-failed-batch-rows)
- [Get Smart Batch progress](/smart-reports/get-smart-batch-progress)

Plaintext Markdown Reference

### Endpoint

```
POST https://api.verifik.co/v2/smart-batches/{id}/retry-steps
```

- Path params: `id`
- Body params: `rowIndex`, `sequences`
