# Get configuration batch stats

> Retrieve aggregate batch counts, row completion totals, and status breakdown for a BatchConfiguration.
> Canonical docs: https://docs.verifik.co/smart-reports/get-configuration-batch-stats/

### Endpoint

**GET** `https://api.verifik.co/v2/smart-batches/stats/{configId}`

This endpoint is also reachable through the Smart-Agent proxy at https://ai.verifik.co/v2/smart-batches/stats/{configId} using your own per-client Authorization: Bearer . Shared x402 execution is blocked with 403 Forbidden.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer ` | Yes |

### Path Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `configId` | `string` | Yes | — | BatchConfiguration ObjectId to aggregate batch statistics for. |

### Example Path Parameters

```json
{
  "configId": "configId_123456"
}
```

### Sample Responses

#### 200 OK

```json
{
  "data": {
    "totalBatches": 4,
    "totalRows": 120,
    "completedRows": 95,
    "failedRows": 5,
    "partialRows": 4,
    "pendingRows": 16,
    "statusBreakdown": {
      "draft": 0,
      "pending": 1,
      "processing": 1,
      "completed": 2,
      "failed": 0,
      "cancelled": 0
    }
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

#### 409

```json
{
  "message": "\"configId\" is required",
  "code": "MissingParameter"
}
```

#### 422

```json
{
  "message": "UnprocessableEntity",
  "code": "UnprocessableEntity"
}
```

Retrieve aggregate execution statistics across all `SmartBatch` records belonging to a specific `BatchConfiguration` on the authenticated client account. The response returns batch counts, row completion totals, and a per-status breakdown across `"draft"`, `"pending"`, `"processing"`, `"completed"`, `"failed"`, and `"cancelled"`.

Reading configuration stats does not run checks and does not spend credits.

### Notes

- Statistics are scoped to the authenticated client (`clientId` on your JWT).
- `pendingRows` is calculated as `totalRows - completedRows - failedRows - partialRows`.
- To inspect individual batches belonging to this configuration, pass `batchConfiguration` to [List Smart Batches](/smart-reports/list-smart-batches).

### Related

- [Smart Reports Overview](/smart-reports)
- [Headless API Guide](/smart-reports/headless-api-guide)
- [Smart Reports Webhooks](/resources/smart-reports-webhooks)
- [Run a Smart Report](/smart-reports/run-a-smart-report)
- [List Smart Batches](/smart-reports/list-smart-batches)
- [Get Smart Batch progress](/smart-reports/get-smart-batch-progress)

Plaintext Markdown Reference

### Endpoint

```
GET https://api.verifik.co/v2/smart-batches/stats/{configId}
```

- Path params: `configId`
