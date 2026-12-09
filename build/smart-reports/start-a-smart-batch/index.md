# Start a Smart Batch

> Validate account permissions and transition a draft, pending, or cancelled Smart Batch into processing.
> Canonical docs: https://docs.verifik.co/smart-reports/start-a-smart-batch/

### Endpoint

**POST** `https://api.verifik.co/v2/smart-batches/{id}/start`

This endpoint is also reachable through the Smart-Agent proxy at https://ai.verifik.co/v2/smart-batches/{id}/start using your own per-client Authorization: Bearer . Shared x402 execution is blocked with 403 Forbidden.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer ` | Yes |

### Path Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `id` | `string` | Yes | — | SmartBatch ObjectId to start. |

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
    "status": "processing",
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
    "startedAt": "2026-11-24T20:10:00.000Z",
    "createdAt": "2026-11-24T20:00:00.000Z",
    "updatedAt": "2026-11-24T20:10:00.000Z"
  }
}
```

#### 400

```json
{
  "message": "batch_not_in_startable_state",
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

Start execution on an existing `SmartBatch`. The batch must currently be in `"draft"`, `"pending"`, or `"cancelled"` status; any other status fails with `400 BadRequest` (`batch_not_in_startable_state`).

Before starting, the server validates that every enabled step in the linked `BatchConfiguration` is granted to your client account (`409 endpoints_not_in_account` if any feature is missing), sets `status: "processing"` and `startedAt`, and returns the updated `SmartBatch`.

### Notes

- Only batches in `"draft"`, `"pending"`, or `"cancelled"` status can be started; paused batches must use [Resume a Smart Batch](/smart-reports/resume-a-smart-batch).
- Restarting a `"cancelled"` batch clears `completedAt` and resets any `"processing"` rows back to `"pending"`.
- Check projected credit charges beforehand using [Estimate Smart Batch cost](/smart-reports/estimate-smart-batch-cost) and monitor execution with [Get Smart Batch progress](/smart-reports/get-smart-batch-progress).

### Related

- [Smart Reports Overview](/smart-reports)
- [Headless API Guide](/smart-reports/headless-api-guide)
- [Smart Reports Webhooks](/resources/smart-reports-webhooks)
- [Run a Smart Report](/smart-reports/run-a-smart-report)
- [Estimate Smart Batch cost](/smart-reports/estimate-smart-batch-cost)
- [Get Smart Batch progress](/smart-reports/get-smart-batch-progress)

Plaintext Markdown Reference

### Endpoint

```
POST https://api.verifik.co/v2/smart-batches/{id}/start
```

- Path params: `id`
