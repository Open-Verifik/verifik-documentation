# Pause a Smart Batch

> Pause an active or queued Smart Batch without discarding completed row results.
> Canonical docs: https://docs.verifik.co/smart-reports/pause-a-smart-batch/

### Endpoint

**POST** `https://api.verifik.co/v2/smart-batches/{id}/pause`

This endpoint is also reachable through the Smart-Agent proxy at https://ai.verifik.co/v2/smart-batches/{id}/pause using your own per-client Authorization: Bearer . Shared x402 execution is blocked with 403 Forbidden.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer ` | Yes |

### Path Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `id` | `string` | Yes | — | SmartBatch ObjectId to pause. |

### Example Path Parameters

```json
{
  "id": "id_123456"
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
    "name": "Colombia Onboarding — November",
    "status": "paused",
    "executor": "queue",
    "source": "smart_batch",
    "headlessRun": false,
    "creditsSpent": 0.4,
    "rows": [],
    "totalRows": 25,
    "completedRows": 10,
    "failedRows": 0,
    "partialRows": 0,
    "startedAt": "2026-11-24T20:10:00.000Z",
    "createdAt": "2026-11-24T20:00:00.000Z",
    "updatedAt": "2026-11-24T20:14:00.000Z"
  }
}
```

#### 400

```json
{
  "message": "batch_not_pausable",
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

#### 404

```json
{
  "message": "batch_not_found",
  "code": "NotFound"
}
```

Pause an active `SmartBatch` (and any attached `FeatureRunner` run) without losing results already written for completed rows. Workers stop claiming remaining rows until you resume the batch.

Queue and browser batches must be in `"processing"` or `"pending"` status (`400 batch_not_pausable` otherwise). Batches backed by a `FeatureRunner` run require the run to be in `"queued"` or `"processing"` status (`400 run_not_pausable` otherwise). Pausing does not spend credits.

### Notes

- To pause a batch programmatically, always use this endpoint rather than `PUT /v2/smart-batches/{id}` (which does not accept `"paused"`).
- A `FeatureRunner`-backed batch returns `400 BadRequest` with `run_not_pausable` if its run is not in `"queued"` or `"processing"` status.
- Continue execution later using [Resume a Smart Batch](/smart-reports/resume-a-smart-batch), or terminate permanently with [Cancel a Smart Batch](/smart-reports/cancel-a-smart-batch).

### Related

- [Smart Reports Overview](/smart-reports)
- [Headless API Guide](/smart-reports/headless-api-guide)
- [Smart Reports Webhooks](/resources/smart-reports-webhooks)
- [Run a Smart Report](/smart-reports/run-a-smart-report)
- [Resume a Smart Batch](/smart-reports/resume-a-smart-batch)
- [Cancel a Smart Batch](/smart-reports/cancel-a-smart-batch)

Plaintext Markdown Reference

### Endpoint

```
POST https://api.verifik.co/v2/smart-batches/{id}/pause
```

- Path params: `id`
