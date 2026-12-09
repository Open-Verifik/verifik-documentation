# Estimate Smart Batch cost

> Preview per-step credit cost, pending row count, available balance, and any shortfall before running a batch.
> Canonical docs: https://docs.verifik.co/smart-reports/estimate-smart-batch-cost/

### Endpoint

**GET** `https://api.verifik.co/v2/smart-batches/{id}/estimate`

This endpoint is also reachable through the Smart-Agent proxy at https://ai.verifik.co/v2/smart-batches/{id}/estimate using your own per-client Authorization: Bearer . Shared x402 execution is blocked with 403 Forbidden.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer ` | Yes |

### Path Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `id` | `string` | Yes | — | SmartBatch ObjectId to estimate. |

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
    "itemCount": 25,
    "creditsPerItem": 0.12,
    "totalCredits": 3,
    "breakdown": [
      {
        "sequence": 1,
        "featureCode": "co-cedula",
        "price": 0.04,
        "total": 1
      },
      {
        "sequence": 2,
        "featureCode": "co-procuraduria",
        "price": 0.08,
        "total": 2
      }
    ],
    "pendingRows": 25,
    "totalRows": 25,
    "availableCredits": 10.5,
    "sufficientCredits": true,
    "shortfall": 0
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

#### 409

```json
{
  "message": "batch_configuration_has_no_steps",
  "code": "Conflict"
}
```

Calculate a pre-flight credit estimate for all non-terminal rows remaining on a `SmartBatch`. The response breaks down pricing per enabled step in the batch's `BatchConfiguration` and compares the projected cost against your client account's available credit balance.

Calling this endpoint performs no catalog lookups and spends zero credits.

### Notes

- `itemCount` and `pendingRows` reflect only rows not yet in a terminal row status (`completed`, `failed`, or `partial`).
- `availableCredits` combines your client account's `credits` and `extraCredits`; when `sufficientCredits` is `false`, `shortfall` indicates the additional credits needed.
- Per-step pricing uses your client account's `ClientFeature` snapshot pricing where applicable.

### Related

- [Smart Reports Overview](/smart-reports)
- [Headless API Guide](/smart-reports/headless-api-guide)
- [Smart Reports Webhooks](/resources/smart-reports-webhooks)
- [Run a Smart Report](/smart-reports/run-a-smart-report)
- [Start a Smart Batch](/smart-reports/start-a-smart-batch)
- [Get Smart Batch progress](/smart-reports/get-smart-batch-progress)

Plaintext Markdown Reference

### Endpoint

```
GET https://api.verifik.co/v2/smart-batches/{id}/estimate
```

- Path params: `id`
