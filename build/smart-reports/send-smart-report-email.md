# Send Smart Report by Email

> Email rendered SmartReport PDFs to one or more recipients, optionally attaching PDFs for all rows or pre-rendered files, and dispatch delivery webhooks.
> Canonical docs: https://docs.verifik.co/smart-reports/send-smart-report-email/

### Endpoint

**POST** `https://api.verifik.co/v2/smart-reports/{id}/send-email`

This endpoint accepts JSON payloads up to 64 MB. It is also reachable through the Smart-Agent proxy at https://ai.verifik.co/v2/smart-reports/{id}/send-email using your own per-client Authorization: Bearer . Shared x402 execution is blocked with 403 Forbidden.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer ` | Yes |

### Path Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `id` | `string` | Yes | — | SmartReport ObjectId. |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `recipients` | `string[]` | Yes | — | Array of valid recipient email addresses (minimum 1). |
| `subject` | `string` | No | — | Custom email subject line. Example: `Background Verification Report - Applicant 42`. |
| `language` | `string` | No | `es` | Email copy language: "en" or "es". Default "es". |
| `rowIndex` | `number` | No | — | Zero-based row index to render and attach when sendAll is not enabled. Example: `0`. |
| `sendAll` | `boolean` | No | — | When true, sends up to 50 rows (MAX_SEND_ALL_ROWS), attaching 1 PDF per row when the batch has more than 1 row. |
| `engine` | `string` | No | — | PDF rendering engine: "pdfkit" or "puppeteer". |
| `printHtml` | `string` | No | — | Pre-rendered HTML string (max 64000000 characters) to convert and attach. |
| `pdfBase64` | `string` | No | — | Pre-rendered base64-encoded PDF string (max 64000000 characters) to attach directly. |
| `pdfFiles` | `object[]` | No | — | Array of up to 200 attachment objects ({ filename, pdfBase64 }), where each filename (max 80 characters) and pdfBase64 (max 64000000 characters) are required. |

### Example Path Parameters

```json
{
  "id": "id_123456"
}
```

### Example Request Body

```json
{
  "recipients": [
    "compliance@example.com"
  ],
  "subject": "Background Verification Report - Applicant 42",
  "language": "en",
  "rowIndex": 0,
  "engine": "puppeteer"
}
```

### Sample Responses

#### 200 OK (Sent)

```json
{
  "success": true,
  "message": "Email sent successfully",
  "recipients": [
    "compliance@example.com"
  ],
  "messageId": "<message-id@example.com>"
}
```

#### 200 OK (Delivery Failed)

```json
{
  "success": false,
  "message": "Failed to send email",
  "recipients": [
    "compliance@example.com"
  ],
  "messageId": null,
  "error": "SMTP transport rejected recipient"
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
  "message": "not_found",
  "code": "NotFound"
}
```

Deliver a `SmartReport` by email with attached PDF reports. You can let Verifik render the PDF for a single row (`rowIndex`) or all rows (`sendAll: true`, up to `50` rows), or supply pre-rendered `printHtml`, `pdfBase64`, or `pdfFiles` payloads.

Sending an email records `emailDelivery` on the `SmartReport` document and emits either `smart_batch_report_sent` on success or `smart_batch_report_delivery_failed` on delivery failure.

#### Attachment and batch delivery rules

- **`sendAll` cap**: Sending all rows in a batch supports up to `50` rows (`MAX_SEND_ALL_ROWS`). Exceeding 50 rows fails with `409 Conflict` (`send_all_limit`). When a batch contains more than 1 row, each row is attached as its own PDF file.
- **Pre-rendered payloads**: Supply `pdfFiles` (up to `200` items), `pdfBase64`, or `printHtml` when your integration already rendered custom attachments. Corrupt PDF data returns `500` (`invalid_pdf`), and requests resolving to zero attachments return `409 Conflict` (`no_pdf_attachments`).
- **Delivery outcome response**: If the email transport fails after validation and PDF preparation succeed, the endpoint returns HTTP `200 OK` with `"success": false`, `"messageId": null`, and an `"error"` field while recording `emailDelivery` and emitting `smart_batch_report_delivery_failed`.

#### Error codes

| Status | Error Code / Type | Cause |
| ------ | ----------------- | ----- |
| `401` | `Unauthorized` | Missing or invalid JWT. |
| `403` | `Forbidden` | Shared x402 execution was attempted; use your own per-client JWT. |
| `404` | `not_found` | Report ID does not exist or belongs to another client. |
| `404` | `template_not_found` | Linked template could not be found. |
| `409` | `MissingParameter` | Joi validation failed (for example, missing or invalid `recipients`). |
| `409` | `send_all_limit` | `sendAll: true` was requested on a batch with more than `50` rows (`MAX_SEND_ALL_ROWS`). |
| `409` | `no_pdf_attachments` | No PDF attachments could be resolved or rendered for the request. |
| `409` | `row_not_found` | The requested `rowIndex` does not exist in the batch. |
| `422` | `UnprocessableEntity` | Mongoose validation error. |
| `500` | `invalid_pdf` | Supplied `pdfBase64` or `pdfFiles` payload is not a valid PDF. |

### Webhooks & MCP Integration

- **Webhooks**: Automatically emits `smart_batch_report_sent` when delivery succeeds or `smart_batch_report_delivery_failed` when delivery fails, and records `emailDelivery` on the `SmartReport`. See [Smart Reports Webhooks](/resources/smart-reports-webhooks).
- **MCP Equivalent**: AI agents can send report emails via the `smart_report_send_email` MCP tool. See [MCP and AI Agents](/smart-reports/mcp-and-ai-agents).

### Notes

- Always inspect `success` in the `200 OK` body, because email transport errors return `success: false` with `messageId: null` and `error` rather than a non-200 status code.
- If you want to run verification steps, generate PDFs, and send email in one call, use [Run a Smart Report](/smart-reports/run-a-smart-report).

### Related

- [Smart Reports Overview](/smart-reports)
- [Headless API Guide](/smart-reports/headless-api-guide)
- [MCP and AI Agents](/smart-reports/mcp-and-ai-agents)
- [Smart Reports Webhooks](/resources/smart-reports-webhooks)
- [Generate Smart Report PDF](/smart-reports/generate-smart-report-pdf)
- [Run a Smart Report](/smart-reports/run-a-smart-report)

### Branded Email Wrapper & White-Label Fee

For templates with `renderMode: "system_dossier"`, the email wrapper inherits `systemBranding` (`businessName`, `logoUrl`, `brandColor`, `contactEmail`, `contactWhatsapp`, `hideVerifikBranding`). For Starter / PAYG accounts with `hideVerifikBranding: true`, the `$1.00 USD` white-label add-on is charged exact-once on the first live send/generate/download/signed-link (`whiteLabelChargedAt`, returning HTTP `402` if balance is insufficient).

Plaintext Markdown Reference

### Endpoint

```
POST https://api.verifik.co/v2/smart-reports/{id}/send-email
```

- Path params: `id`
- Body params: `recipients`, `subject`, `language`, `rowIndex`, `sendAll`, `engine`, `printHtml`, `pdfBase64`, `pdfFiles`
