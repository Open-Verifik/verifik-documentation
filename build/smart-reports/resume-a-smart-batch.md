# Resume a Smart Batch

> Resume a paused Smart Batch after re-checking account feature grants.
> Canonical docs: https://docs.verifik.co/smart-reports/resume-a-smart-batch/

### Endpoint

**POST** `https://api.verifik.co/v2/smart-batches/{id}/resume`

This endpoint is also reachable through the Smart-Agent proxy at https://ai.verifik.co/v2/smart-batches/{id}/resume using your own per-client Authorization: Bearer . Shared x402 execution is blocked with 403 Forbidden.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer ` | Yes |

### Path Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `id` | `string` | Yes | — | SmartBatch ObjectId to resume. |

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
    "creditsSpent": 0.4,
    "rows": [],
    "totalRows": 25,
    "completedRows": 10,
    "failedRows": 0,
    "partialRows": 0,
    "startedAt": "2026-11-24T20:10:00.000Z",
    "createdAt": "2026-11-24T20:00:00.000Z",
    "updatedAt": "2026-11-24T20:16:00.000Z"
  }
}
```

#### 400

```json
{
  "message": "batch_not_paused",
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

Resume a paused `SmartBatch` (and any underlying `FeatureRunner` run). The server verifies that your client account still holds feature grants for all configured steps (`409 endpoints_not_in_account` if any endpoint access was revoked), checks that the batch is in `"paused"` status, and transitions it back to `"processing"`.

If the batch is not currently `"paused"`, the request fails with `400 BadRequest` (`batch_not_paused`, or `run_not_paused` when an underlying `FeatureRunner` run is not paused).

### Notes

- Resuming re-validates client feature grants and rejects the request with `409 endpoints_not_in_account` if any step endpoint is no longer enabled on your account.
- Completed rows keep their stored results and are not re-executed or double-charged on resume.
- If the batch was `"draft"`, `"pending"`, or `"cancelled"`, use [Start a Smart Batch](/smart-reports/start-a-smart-batch) instead.

### Related

- [Smart Reports Overview](/smart-reports)
- [Headless API Guide](/smart-reports/headless-api-guide)
- [Smart Reports Webhooks](/resources/smart-reports-webhooks)
- [Run a Smart Report](/smart-reports/run-a-smart-report)
- [Pause a Smart Batch](/smart-reports/pause-a-smart-batch)
- [Get Smart Batch progress](/smart-reports/get-smart-batch-progress)

Plaintext Markdown Reference

### Endpoint

```
POST https://api.verifik.co/v2/smart-batches/{id}/resume
```

- Path params: `id`
