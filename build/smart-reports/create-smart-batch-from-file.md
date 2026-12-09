# Create a Smart Batch from a file

> Parse and validate CSV, XLSX, or JSONL input files into a Smart Batch with cost estimation and optional auto-start.
> Canonical docs: https://docs.verifik.co/smart-reports/create-smart-batch-from-file/

### Endpoint

**POST** `https://api.verifik.co/v2/smart-batches/from-file`

This endpoint is also reachable through the Smart-Agent proxy at https://ai.verifik.co/v2/smart-batches/from-file using your own per-client Authorization: Bearer . Shared x402 execution is blocked with 403 Forbidden.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer ` | Yes |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `batchConfiguration` | `string` | Yes | — | BatchConfiguration ObjectId owned by the authenticated client. Example: `6801a2b3c4d5e6f7a8b9c0d4`. |
| `name` | `string` | Yes | — | Batch display name. Maximum 150 characters. Example: `November CSV Import`. |
| `content` | `string` | Yes | — | Raw CSV/JSONL text or a base64 data URL (data:<mime>;base64,<payload>). Example: `Document Type,Document Number
CC,1032386359
CC,1007463534
`. |
| `format` | `string` | No | `s` | Input format: "csv", "xlsx", or "jsonl". Defaults to batchConfiguration.inputFormat or "csv". |
| `autoStart` | `boolean` | No | — | Set true to start the created batch immediately after ingest. Example: `false`. |

### Example Request Body

```json
{
  "batchConfiguration": "6801a2b3c4d5e6f7a8b9c0d4",
  "name": "November CSV Import",
  "format": "csv",
  "content": "Document Type,Document Number\nCC,1032386359\nCC,1007463534\n",
  "autoStart": false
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
      "name": "November CSV Import",
      "status": "pending",
      "executor": "browser",
      "source": "smart_batch",
      "headlessRun": false,
      "creditsSpent": 0,
      "rows": [
        {
          "rowIndex": 0,
          "inputData": {
            "Document Type": "CC",
            "documentType": "CC",
            "Document Number": "1032386359",
            "documentNumber": "1032386359"
          },
          "status": "pending",
          "results": {},
          "errors": []
        },
        {
          "rowIndex": 1,
          "inputData": {
            "Document Type": "CC",
            "documentType": "CC",
            "Document Number": "1007463534",
            "documentNumber": "1007463534"
          },
          "status": "pending",
          "results": {},
          "errors": []
        }
      ],
      "totalRows": 2,
      "completedRows": 0,
      "failedRows": 0,
      "partialRows": 0,
      "createdAt": "2026-11-24T20:05:00.000Z",
      "updatedAt": "2026-11-24T20:05:00.000Z"
    },
    "columns": [
      "Document Type",
      "documentType",
      "Document Number",
      "documentNumber"
    ],
    "accepted": 2,
    "rejected": 0,
    "rejectedRows": [],
    "estimate": {
      "itemCount": 2,
      "creditsPerItem": 0.04,
      "totalCredits": 0.08,
      "breakdown": [
        {
          "sequence": 1,
          "featureCode": "co-cedula",
          "price": 0.04,
          "total": 0.08
        }
      ]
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

#### 404

```json
{
  "message": "batch_configuration_not_found",
  "code": "NotFound"
}
```

#### 409 (Ingest / Config)

```json
{
  "message": "batch_file_is_empty",
  "code": "Conflict"
}
```

Ingest a CSV, XLSX, or JSONL payload into a new `SmartBatch`. The server decodes raw text or base64 data URLs, enforces `MAX_ROWS` (`20000` by default), resolves column headers and camelCase aliases against your `BatchConfiguration` step dependencies, and computes a credit cost estimate.

Accepted rows are saved onto the batch in `pending` status while malformed rows are returned in `rejectedRows`. Pass `autoStart: true` to verify account endpoint grants and begin processing immediately; otherwise no checks execute and no credits are spent.

### Notes

- File parsing enforces `MAX_ROWS` (`20000` default) and generates camelCase header aliases automatically so columns like `Document Number` resolve to `documentNumber`.
- For `.xlsx` workbooks, pass a base64 data URL (`data:application/vnd.openxmlformats-officedocument.spreadsheetml.sheet;base64,<payload>`) with `format: "xlsx"`.
- `409 Conflict` errors include `batch_file_has_no_sheets`, `batch_file_is_empty`, `batch_file_has_no_rows`, `batch_file_has_no_usable_rows`, `batch_jsonl_parse_failed_on_line_`, `batch_configuration_has_no_steps`, and `endpoints_not_in_account`.
- Invalid row validation (`0` valid rows), unsupported format errors, and `MAX_ROWS` threshold errors return HTTP `500`.

### Related

- [Smart Reports Overview](/smart-reports)
- [Headless API Guide](/smart-reports/headless-api-guide)
- [Smart Reports Webhooks](/resources/smart-reports-webhooks)
- [Run a Smart Report](/smart-reports/run-a-smart-report)
- [Create a Smart Batch](/smart-reports/create-a-smart-batch)
- [Start a Smart Batch](/smart-reports/start-a-smart-batch)

Plaintext Markdown Reference

### Endpoint

```
POST https://api.verifik.co/v2/smart-batches/from-file
```

- Body params: `batchConfiguration`, `name`, `content`, `format`, `autoStart`
