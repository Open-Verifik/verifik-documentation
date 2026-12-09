# Create a Smart Batch

> Create a Smart Batch with input rows bound to an existing BatchConfiguration.
> Canonical docs: https://docs.verifik.co/smart-reports/create-a-smart-batch/

### Endpoint

**POST** `https://api.verifik.co/v2/smart-batches`

This endpoint is also reachable through the Smart-Agent proxy at https://ai.verifik.co/v2/smart-batches using your own per-client Authorization: Bearer . Shared x402 execution is blocked with 403 Forbidden.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer ` | Yes |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `batchConfiguration` | `string` | Yes | — | BatchConfiguration ObjectId defining the workflow steps. Example: `6801a2b3c4d5e6f7a8b9c0d4`. |
| `name` | `string` | Yes | — | Batch display name. Maximum 150 characters. Example: `Colombia Onboarding — November`. |
| `executor` | `string` | No | — | Execution mode: "queue", "featureRunner", or "browser". When derived from batchConfiguration, it is normalized to "queue" or "browser". |
| `source` | `string` | No | — | Originating product identifier: "smart_batch" (default) or "smart_fleet". |
| `rows` | `object[]` | Yes | — | Array of at least 1 row (min 1). Accepts wrapped { rowIndex?, inputData } or flat { rowIndex?, ...inputFields }. Do not send status, results, or errors on create. |

### Example Request Body

```json
{
  "batchConfiguration": "6801a2b3c4d5e6f7a8b9c0d4",
  "name": "Colombia Onboarding — November",
  "source": "smart_batch",
  "rows": [
    {
      "rowIndex": 0,
      "inputData": {
        "documentType": "CC",
        "documentNumber": "1032386359"
      }
    },
    {
      "documentType": "CC",
      "documentNumber": "1007463534"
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
    "status": "draft",
    "executor": "browser",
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
        "errors": [],
        "creditsSpent": 0,
        "attemptCount": 0,
        "attempts": []
      },
      {
        "rowIndex": 1,
        "inputData": {
          "documentType": "CC",
          "documentNumber": "1007463534"
        },
        "status": "pending",
        "results": {},
        "errors": [],
        "creditsSpent": 0,
        "attemptCount": 0,
        "attempts": []
      }
    ],
    "totalRows": 2,
    "completedRows": 0,
    "failedRows": 0,
    "partialRows": 0,
    "createdAt": "2026-11-24T20:00:00.000Z",
    "updatedAt": "2026-11-24T20:00:00.000Z"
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
  "message": "\"rows[0].status\" is not allowed",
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

Create a `SmartBatch` linked to an existing `BatchConfiguration`. You supply a display `name` and at least one input row in `rows`. Creating the batch persists the input rows with `status: "draft"` and does not execute catalog steps or spend credits until execution starts.

Each entry in `rows` accepts either a wrapped object (`{ rowIndex?, inputData }`) or a flat object (`{ rowIndex?, ...inputFields }`), which the validation layer normalizes into `{ rowIndex, inputData }`. Do **not** include `status`, `results`, or `errors` on create.

### Notes

- Never pass `status`, `results`, or `errors` inside `rows` when creating a batch; newly created rows always start in `pending` status.
- If `executor` is omitted, it is resolved from `batchConfiguration.executor` and normalized to `"queue"` or `"browser"`.
- After creation, call [Estimate Smart Batch cost](/smart-reports/estimate-smart-batch-cost) to preview credit charges and [Start a Smart Batch](/smart-reports/start-a-smart-batch) to begin processing.
- For bulk CSV, XLSX, or JSONL imports with dependency validation and optional immediate execution, use [Create a Smart Batch from a file](/smart-reports/create-smart-batch-from-file).

### Related

- [Smart Reports Overview](/smart-reports)
- [Headless API Guide](/smart-reports/headless-api-guide)
- [Smart Reports Webhooks](/resources/smart-reports-webhooks)
- [Run a Smart Report](/smart-reports/run-a-smart-report)
- [Create a Smart Batch from a file](/smart-reports/create-smart-batch-from-file)
- [Start a Smart Batch](/smart-reports/start-a-smart-batch)

Plaintext Markdown Reference

### Endpoint

```
POST https://api.verifik.co/v2/smart-batches
```

- Body params: `batchConfiguration`, `name`, `executor`, `source`, `rows`
