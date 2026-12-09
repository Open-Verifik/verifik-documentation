# Cancel a Smart Batch

> Cancel a non-terminal Smart Batch and any active run, marking status as cancelled with completedAt.
> Canonical docs: https://docs.verifik.co/smart-reports/cancel-a-smart-batch/

### Endpoint

**POST** `https://api.verifik.co/v2/smart-batches/{id}/cancel`

This endpoint is also reachable through the Smart-Agent proxy at https://ai.verifik.co/v2/smart-batches/{id}/cancel using your own per-client Authorization: Bearer . Shared x402 execution is blocked with 403 Forbidden.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer ` | Yes |

### Path Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `id` | `string` | Yes | — | SmartBatch ObjectId to cancel. |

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
    "status": "cancelled",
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
    "completedAt": "2026-11-24T20:25:00.000Z",
    "createdAt": "2026-11-24T20:00:00.000Z",
    "updatedAt": "2026-11-24T20:25:00.000Z"
  }
}
```

#### 400

```json
{
  "message": "batch_already_terminal",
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

Cancel a `SmartBatch` (and any attached `FeatureRunner` run). The batch transitions to `status: "cancelled"` and sets `completedAt`.

Batches already in a terminal status (`"completed"`, `"failed"`, or `"cancelled"`) cannot be cancelled and return `400 BadRequest` (`batch_already_terminal`).

### Notes

- Cancelled batches preserve all previously collected row results and can later be restarted via [Start a Smart Batch](/smart-reports/start-a-smart-batch).
- If you want to halt processing temporarily and continue later without restarting, use [Pause a Smart Batch](/smart-reports/pause-a-smart-batch).

### Related

- [Smart Reports Overview](/smart-reports)
- [Headless API Guide](/smart-reports/headless-api-guide)
- [Smart Reports Webhooks](/resources/smart-reports-webhooks)
- [Run a Smart Report](/smart-reports/run-a-smart-report)
- [Pause a Smart Batch](/smart-reports/pause-a-smart-batch)
- [Start a Smart Batch](/smart-reports/start-a-smart-batch)

Plaintext Markdown Reference

### Endpoint

```
POST https://api.verifik.co/v2/smart-batches/{id}/cancel
```

- Path params: `id`
