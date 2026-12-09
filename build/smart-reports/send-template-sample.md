# Send template sample

> Render a sample Smart Report PDF and email it to one or more recipients for stakeholder review
> Canonical docs: https://docs.verifik.co/smart-reports/send-template-sample/

### Endpoint

**POST** `https://api.verifik.co/v2/smart-report-templates/{id}/send-sample`

The Smart-Agent proxy (https://ai.verifik.co) exposes the same /v2/... paths and requires your own Authorization: Bearer  header.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer ` | Yes |

### Path Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `id` | `string` | Yes | — | Smart Report template ObjectId. |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `recipients` | `string[]` | Yes | — | Array of valid recipient email addresses (minimum 1). |
| `sampleData` | `object` | Yes | — | Sample payload containing inputData, results, batchName, and rowIndex. |
| `subject` | `string` | No | `s` | Custom email subject line. Defaults to ` Sample Report: <name> using the template's name`. Example: `Sample Report: Colombia Driver Onboarding`. |
| `language` | `string` | No | `s` | Email copy language: "en" or "es". Defaults to "es". |
| `printHtml` | `string` | No | — | Optional pre-rendered HTML document to convert to PDF instead of rendering from template sections. |
| `pdfBase64` | `string` | No | — | Optional base64-encoded PDF attachment to send directly without server-side PDF generation. |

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
    "compliance@acme.example"
  ],
  "subject": "Sample Report: Colombia Driver Onboarding",
  "language": "en",
  "sampleData": {
    "batchName": "Driver Onboarding Sample",
    "rowIndex": 0,
    "inputData": {
      "documentType": "CC",
      "documentNumber": "1020304050"
    },
    "results": {
      "identity": {
        "fullName": "Mateo Rojas",
        "status": "active"
      }
    }
  }
}
```

### Sample Responses

#### 200

```json
{
  "success": true,
  "message": "Sample email sent successfully",
  "recipients": [
    "compliance@acme.example"
  ],
  "messageId": "<a1b2c3d4-5678-90ef-1234-567890abcdef@verifik.co>",
  "delivery": {
    "sentAt": "2026-09-10T04:15:22.000Z",
    "recipients": [
      "compliance@acme.example"
    ],
    "subject": "Sample Report: Colombia Driver Onboarding",
    "status": "sent",
    "messageId": "<a1b2c3d4-5678-90ef-1234-567890abcdef@verifik.co>",
    "errorMessage": null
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

#### 404

```json
{
  "message": "Template not found",
  "code": "template_not_found"
}
```

#### 409

```json
{
  "message": "\"recipients\" must contain at least 1 items",
  "code": "MissingParameter"
}
```

Render a saved Smart Report template (`{id}`) with `sampleData` and email the resulting PDF directly to one or more `recipients`. Optionally supply `printHtml` to bypass HTML generation or `pdfBase64` to attach a pre-rendered PDF buffer.

In headless CI/CD pipelines, template approval workflows, and AI agent automations, use this endpoint to distribute formatted report previews to compliance reviewers or product stakeholders without standing up your own email infrastructure. JSON request bodies up to `64MB` are accepted to accommodate embedded fonts, logos, pre-rendered HTML, or base64 PDFs.

### Notes

- Unlike other template endpoints that wrap payloads in `{ "data": ... }`, `send-sample` returns top-level `success`, `message`, `recipients`, `messageId`, and `delivery` fields.
- If `language` is omitted, the email defaults to `"es"`. Pass `"en"` for English stakeholder notifications.
- To save the rendered PDF locally instead of emailing it, use [Download template sample](/smart-reports/download-template-sample).

### Related

- [Smart Reports Overview](/smart-reports)
- [Headless API Guide](/smart-reports/headless-api-guide)
- [MCP & AI Agents](/smart-reports/mcp-and-ai-agents)
- [Smart Reports Webhooks](/resources/smart-reports-webhooks)
- [Download template sample](/smart-reports/download-template-sample)
- [Preview template HTML](/smart-reports/preview-template-html)
- [Retrieve a report template](/smart-reports/retrieve-a-report-template)

Plaintext Markdown Reference

### Endpoint

```
POST https://api.verifik.co/v2/smart-report-templates/{id}/send-sample
```

- Path params: `id`
- Body params: `recipients`, `sampleData`, `subject`, `language`, `printHtml`, `pdfBase64`
