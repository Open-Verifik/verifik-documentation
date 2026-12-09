# Run a Smart Report

> Execute verification steps, create a SmartBatch and SmartReport, compute optional scoring, render PDF/HTML, email recipients, and dispatch webhooks in one headless API call.
> Canonical docs: https://docs.verifik.co/smart-reports/run-a-smart-report/

### Endpoint

**POST** `https://api.verifik.co/v2/smart-reports/run`

Execute a complete verification and report pipeline in a single request: resolves a preset (systemKey) or BatchConfiguration (batchConfigurationId), validates inputs, runs every verification step in FeatureRunner, creates both SmartBatch and SmartReport, optionally computes verificationScore, renders PDF/HTML, emails recipients, and dispatches webhooks.

- Sync (<= 5 rows, 90s cap) & Auto-Async (202)
- Per-client JWT required (no shared x402)
- MCP Tool: smart_report_run

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer ` | Yes |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `systemKey` | `string` | Conditional | — | Preset identifier. Trimmed, max `120` characters, pattern `/^[a-z0-9][a-z0-9._-]{1,118}$/i`. At least one of `systemKey` or `batchConfigurationId` is required. Example: `example-preset`. |
| `batchConfigurationId` | `string` | Conditional | — | Existing `BatchConfiguration` ObjectId. At least one of `systemKey` or `batchConfigurationId` is required. |
| `templateId` | `string` | No | — | Report template ObjectId. Overrides the preferred template on the configuration or preset. |
| `name` | `string` | No | — | Custom display name for the generated report and batch. Max `150` characters. Example: `Background Check - Applicant 42`. |
| `inputs` | `object | object[]` | Conditional | — | Single input object or array of input objects (`min 1`, `max 500`). At least one of `inputs` or `rows` is required; `inputs` takes precedence if both are sent. |
| `inputs.documentType` | `string` | No | — | Document type required by the target preset or batch configuration schema. Example: `CC`. |
| `inputs.documentNumber` | `string` | No | — | Document number required by the target preset or batch configuration schema. Example: `1032386359`. |
| `rows` | `object[]` | Conditional | — | Array of `1` to `500` row entries, formatted either as flat objects (`{ ... }`) or structured row objects (`{ rowIndex, inputData }`). At least one of `inputs` or `rows` is required. |
| `rows.rowIndex` | `integer` | No | — | Zero-based index identifying this row in the batch. |
| `rows.inputData` | `object` | Yes | — | Key-value map matching the preset or batch configuration input schema. |
| `mode` | `string` | No | `sync` | Defaults to `"sync"` when row count is `<= 5`, and `"async"` when row count is `> 5`. Passing `mode: "sync"` with `> 5` rows returns `409 Conflict` (`sync_row_limit_exceeded`). Values: `sync`, `async`. |
| `generatePdf` | `boolean` | No | `true` | Whether to render a PDF during the run. Note: if `emailTo` is provided, a PDF is rendered even when `generatePdf` is `false`. |
| `includePdfBase64` | `boolean` | No | `false` | Whether to include the base64-encoded PDF in `data.pdf.buffer`. |
| `pdfEngine` | `string` | No | `puppeteer` | PDF rendering engine. Defaults to the template setting or `"puppeteer"`. Values: `puppeteer`, `pdfkit`. |
| `score` | `boolean` | No | — | Whether to calculate and attach `verificationScore`. |
| `scoreProfile` | `string` | No | — | Scoring profile identifier used when `score` is enabled. Max `64` characters. |
| `rowIndex` | `integer` | No | `0` | Zero-based row index (`>= 0`) used for PDF/HTML/scoring output. |
| `emailTo` | `string[]` | No | — | Array of valid recipient email addresses (max `20`) to deliver the report to. |
| `emailSubject` | `string` | No | — | Custom email subject line. Max `250` characters. |
| `emailLanguage` | `string` | No | `es` | Email template language (`"en"` or `"es"`). Values: `en`, `es`. |
| `webhookUrl` | `string` | No | — | Per-report `http` or `https` webhook override URL. Max `2048` characters. Example: `https://webhooks.example.com/verifik`. |
| `externalRefId` | `string` | No | — | Caller-supplied correlation ID (max `200` characters), echoed in the report and webhook payloads. Example: `applicant-42`. |
| `createdByChannel` | `string` | No | `api` | Origin channel tag recorded on the SmartReport. Values: `portal`, `api`, `mcp`, `x402`, `webhook`. |

Also reachable via the Smart-Agent proxy at `https://ai.verifik.co/v2/smart-reports/run` with a per-client `Authorization: Bearer ` header. Shared x402 execution returns `403 Forbidden`.

### Example Request Body

```json
{
  "systemKey": "example-preset",
  "name": "Background Check - Applicant 42",
  "inputs": {
    "documentType": "CC",
    "documentNumber": "1032386359"
  },
  "mode": "sync",
  "generatePdf": true,
  "includePdfBase64": false,
  "pdfEngine": "puppeteer",
  "score": true,
  "emailTo": [
    "compliance@example.com"
  ],
  "emailLanguage": "en",
  "webhookUrl": "https://webhooks.example.com/verifik",
  "externalRefId": "applicant-42"
}
```

### Sample Responses

#### 200 OK (Sync)

Settled synchronously within the 90-second sync window with report, batch, PDF, and email status.

```json
{
  "data": {
    "mode": "sync",
    "report": {
      "_id": "6801a2b3c4d5e6f7a8b9c0d1",
      "name": "Background Check - Applicant 42",
      "status": "sent",
      "template": "6801a2b3c4d5e6f7a8b9c0d2",
      "smartBatch": "6801a2b3c4d5e6f7a8b9c0d3",
      "rowIndex": 0,
      "externalRefId": "applicant-42",
      "createdByChannel": "api",
      "createdAt": "2026-11-24T20:00:00.000Z",
      "updatedAt": "2026-11-24T20:00:04.000Z"
    },
    "batch": {
      "_id": "6801a2b3c4d5e6f7a8b9c0d3",
      "name": "Background Check - Applicant 42",
      "status": "completed",
      "batchConfiguration": "6801a2b3c4d5e6f7a8b9c0d4",
      "totalRows": 1,
      "completedRows": 1,
      "failedRows": 0,
      "partialRows": 0,
      "creditsSpent": 2,
      "rows": [
        {
          "rowIndex": 0,
          "status": "completed",
          "inputData": {
            "documentType": "CC",
            "documentNumber": "1032386359"
          },
          "results": {},
          "errors": []
        }
      ]
    },
    "verificationScore": {},
    "pdf": {
      "size": 148320,
      "engine": "puppeteer",
      "generationDurationMs": 1840,
      "downloadUrl": "/v2/smart-reports/6801a2b3c4d5e6f7a8b9c0d1/download",
      "htmlUrl": "/v2/smart-reports/6801a2b3c4d5e6f7a8b9c0d1/html"
    },
    "email": {
      "success": true,
      "recipients": [
        "compliance@example.com"
      ],
      "subject": "Verification Report",
      "messageId": "<message-id@example.com>"
    }
  }
}
```

#### 202 Accepted (Async)

Batch > 5 rows or exceeded 90s sync window; returns pollUrl and downloadUrl.

```json
{
  "data": {
    "mode": "async",
    "report": {
      "_id": "6801a2b3c4d5e6f7a8b9c0d1",
      "name": "Background Check - Applicant 42",
      "status": "pending",
      "template": "6801a2b3c4d5e6f7a8b9c0d2",
      "smartBatch": "6801a2b3c4d5e6f7a8b9c0d3",
      "externalRefId": "applicant-42",
      "createdByChannel": "api"
    },
    "batch": {
      "_id": "6801a2b3c4d5e6f7a8b9c0d3",
      "name": "Background Check - Applicant 42",
      "status": "pending",
      "batchConfiguration": "6801a2b3c4d5e6f7a8b9c0d4",
      "totalRows": 10,
      "completedRows": 0,
      "failedRows": 0,
      "partialRows": 0,
      "creditsSpent": 0,
      "rows": []
    },
    "pollUrl": "/v2/smart-reports/6801a2b3c4d5e6f7a8b9c0d1",
    "downloadUrl": "/v2/smart-reports/6801a2b3c4d5e6f7a8b9c0d1/download",
    "htmlUrl": "/v2/smart-reports/6801a2b3c4d5e6f7a8b9c0d1/html"
  }
}
```

#### 401

Missing or invalid JWT in Authorization header.

```json
{
  "message": "Unauthorized",
  "code": "Unauthorized"
}
```

#### 403

Shared x402 execution is forbidden on this endpoint.

```json
{
  "message": "Shared x402 execution is forbidden on this endpoint",
  "code": "Forbidden"
}
```

#### 404

Preset, batch configuration, or template not found.

```json
{
  "message": "preset_not_found",
  "code": "preset_not_found"
}
```

## Execution Behavior & Parameter Rules

- **Target resolution (`systemKey` vs `batchConfigurationId`)**: Provide either a preset `systemKey` or an existing `batchConfigurationId`. Unknown IDs or presets return `404 Not Found` (`batch_configuration_not_found`, `preset_not_found`, or `template_not_found`). Configurations or presets without steps return `409 Conflict` (`preset_has_no_steps` or `batch_configuration_has_no_steps`).
- **Account feature grants**: Every step in the resolved preset or batch configuration is checked against your client account's active feature grants before execution. Unentitled steps fail with `409 Conflict` (`endpoints_not_in_account`).
- **Sync deadline and automatic fallback**: Synchronous runs wait up to `90000` ms (`SYNC_DEADLINE_MS = 90s`). If verification or rendering does not settle within 90 seconds, the API automatically returns `202 Accepted` with `mode: "async"` and a `pollUrl` so your integration can poll [Retrieve a Smart Report](/smart-reports/retrieve-a-smart-report) or wait for webhooks.
- **Email triggers PDF generation**: Setting `emailTo` guarantees PDF generation for delivery even if you explicitly set `generatePdf: false`.
- **Smart-Agent Proxy**: This endpoint is also reachable through the Smart-Agent proxy at `https://ai.verifik.co/v2/smart-reports/run` when authenticating with your own per-client `Authorization: Bearer ` header. Shared x402 execution is blocked with `403 Forbidden`.

## Error Codes

| Status | Error Code / Type | Cause |
| ------ | ----------------- | ----- |
| `401` | `Unauthorized` | Missing or invalid JWT in the `Authorization` header. |
| `403` | `Forbidden` | Shared x402 execution was attempted; supply your own per-client JWT. |
| `404` | `batch_configuration_not_found` | The specified `batchConfigurationId` does not exist for your client. |
| `404` | `preset_not_found` | The specified `systemKey` preset could not be resolved. |
| `404` | `template_not_found` | The specified `templateId` or configured report template was not found. |
| `409` | `MissingParameter` | Joi schema validation failed on one or more request fields. |
| `409` | `client_context_required` | The JWT does not carry a valid `authUser.clientId`. |
| `409` | `missing_inputs` | Neither `inputs` nor `rows` was provided. |
| `409` | `max_rows_exceeded` | More than `500` rows/inputs were supplied. |
| `409` | `sync_row_limit_exceeded` | `mode: "sync"` was requested with more than `5` rows. |
| `409` | `missing_required_inputs` | One or more inputs required by the batch configuration schema are missing. |
| `409` | `preset_has_no_steps` | The resolved preset has no verification steps configured. |
| `409` | `batch_configuration_has_no_steps` | The target `BatchConfiguration` has no verification steps configured. |
| `409` | `endpoints_not_in_account` | Your client account does not have feature grants for one or more configured steps. |
| `409` | `row_not_found` | The requested `rowIndex` does not exist in the batch. |
| `409` | `unknown_score_profile` | The supplied `scoreProfile` is not recognized. |
| `422` | `UnprocessableEntity` | Mongoose validation failure or duplicate key conflict. |
| `500` | `InternalServerError` | Unexpected server error during execution or rendering. |

## Webhooks & MCP Integration

- **Webhooks**: When `webhookUrl` is provided (or configured on the preset/`BatchConfiguration`), Verifik emits `smart_batch_report_generated` or `smart_batch_report_generation_failed` for report generation, and `smart_batch_report_sent` or `smart_batch_report_delivery_failed` when `emailTo` delivery runs. Your `externalRefId` is echoed in both the report document and webhook events. See [Smart Reports Webhooks](/resources/smart-reports-webhooks).
- **MCP Equivalent**: AI agents connected via MCP can invoke the `smart_report_run` tool with the same headless parameters. See [MCP and AI Agents](/smart-reports/mcp-and-ai-agents).

## Notes

- `data.pdf` is included only when `generatePdf` is `true` (or `emailTo` triggers PDF rendering); `data.pdf.buffer` is included only when `includePdfBase64` is `true`.
- `data.email` is included only when `emailTo` is supplied; if delivery fails, `data.email.error` contains the failure reason.
- `data.verificationScore` is populated when `score` is enabled.

## Related

- [Smart Reports Overview](/smart-reports)
- [Headless API Guide](/smart-reports/headless-api-guide)
- [MCP and AI Agents](/smart-reports/mcp-and-ai-agents)
- [Smart Reports Webhooks](/resources/smart-reports-webhooks)
- [Retrieve a Smart Report](/smart-reports/retrieve-a-smart-report)
- [Download Smart Report PDF](/smart-reports/download-smart-report-pdf)

Plaintext Markdown Reference

### Endpoint

```
POST https://api.verifik.co/v2/smart-reports/run
```

- Headers: `Content-Type: application/json`, `Authorization: Bearer `
- Required body: `systemKey` or `batchConfigurationId`, plus `inputs` or `rows` (1–500 rows).
- Optional body: `templateId`, `name`, `mode` (`sync` | `async`), `generatePdf`, `includePdfBase64`, `pdfEngine` (`puppeteer` | `pdfkit`), `score`, `scoreProfile`, `rowIndex`, `emailTo`, `emailSubject`, `emailLanguage` (`en` | `es`), `webhookUrl`, `externalRefId`, `createdByChannel`.
