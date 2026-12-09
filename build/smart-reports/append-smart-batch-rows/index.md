# Append rows to a Smart Batch

> Append new input rows to an existing Smart Batch with server-assigned sequential rowIndex values.
> Canonical docs: https://docs.verifik.co/smart-reports/append-smart-batch-rows/

### Endpoint

**POST** `https://api.verifik.co/v2/smart-batches/{id}/rows/append`

This endpoint is also reachable through the Smart-Agent proxy at https://ai.verifik.co/v2/smart-batches/{id}/rows/append using your own per-client Authorization: Bearer . Shared x402 execution is blocked with 403 Forbidden.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer ` | Yes |

### Path Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `id` | `string` | Yes | — | SmartBatch ObjectId to append rows to. |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `rows` | `object[]` | Yes | — | Non-empty array (min 1) of wrapped ({ rowIndex?, inputData }) or flat ({ rowIndex?, ...inputFields }) input rows. Server assigns sequential rowIndex = maxExisting + 1. |

### Example Path Parameters

```json
{
  "id": "id_123456"
}
```

### Example Request Body

```json
{
  "rows": [
    {
      "inputData": {
        "documentType": "CC",
        "documentNumber": "1020304050"
      }
    },
    {
      "documentType": "CC",
      "documentNumber": "1098765432"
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
    "name": "Colombia Onboarding — November",
    "status": "pending",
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
            "fullName": "JANE DOE"
          }
        },
        "errors": []
      },
      {
        "rowIndex": 1,
        "inputData": {
          "documentType": "CC",
          "documentNumber": "1020304050"
        },
        "status": "pending",
        "results": {},
        "errors": []
      },
      {
        "rowIndex": 2,
        "inputData": {
          "documentType": "CC",
          "documentNumber": "1098765432"
        },
        "status": "pending",
        "results": {},
        "errors": []
      }
    ],
    "totalRows": 3,
    "completedRows": 1,
    "failedRows": 0,
    "partialRows": 0,
    "createdAt": "2026-11-24T20:00:00.000Z",
    "updatedAt": "2026-11-24T20:28:00.000Z"
  }
}
```

#### 400

```json
{
  "message": "batch_append_not_allowed_while_processing",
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

Append new input rows to an existing `SmartBatch` without overwriting existing rows or stored results. Both wrapped rows (`{ rowIndex?, inputData }`) and flat rows (`{ rowIndex?, ...inputFields }`) are accepted, and the server assigns sequential row indexes starting at `maxExisting + 1`.

Appending rows is forbidden while the batch is `"processing"` (`400 batch_append_not_allowed_while_processing`). If the batch was previously `"completed"` or `"failed"`, appending rows resets `status` to `"pending"` and clears `completedAt` so the new rows can run.

### Notes

- Appending rows does not run checks or spend credits; start the batch afterward with [Start a Smart Batch](/smart-reports/start-a-smart-batch).
- Any client-provided `rowIndex` is ignored in favor of sequential server-assigned numbering starting at `maxExisting + 1`.
- If the batch was `"completed"` or `"failed"`, its `status` resets to `"pending"` and `completedAt` is cleared.

### Related

- [Smart Reports Overview](/smart-reports)
- [Headless API Guide](/smart-reports/headless-api-guide)
- [Smart Reports Webhooks](/resources/smart-reports-webhooks)
- [Run a Smart Report](/smart-reports/run-a-smart-report)
- [Start a Smart Batch](/smart-reports/start-a-smart-batch)
- [Update a Smart Batch](/smart-reports/update-a-smart-batch)

Plaintext Markdown Reference

### Endpoint

```
POST https://api.verifik.co/v2/smart-batches/{id}/rows/append
```

- Path params: `id`
- Body params: `rows`
