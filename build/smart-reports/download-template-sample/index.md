# Download template sample

> Render a Smart Report template to a downloadable binary PDF file using sample data or custom HTML
> Canonical docs: https://docs.verifik.co/smart-reports/download-template-sample/

### Endpoint

**POST** `https://api.verifik.co/v2/smart-report-templates/{id}/download-sample`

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
| `sampleData` | `object` | No | — | Sample payload (inputData, results, batchName, rowIndex). Falls back to template.sampleData if omitted. |
| `printHtml` | `string` | No | — | Optional pre-rendered HTML string to render directly to PDF. |

### Example Path Parameters

```json
{
  "id": "id_123456"
}
```

### Example Request Body

```json
{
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
  "message": "\"sampleData\" must be an object",
  "code": "MissingParameter"
}
```

Render a saved Smart Report template (`{id}`) into a binary PDF file and stream it directly in the HTTP response (`Content-Type: application/pdf`). You can provide `sampleData` in the request body, omit it to fall back to the template's saved `sampleData`, or supply pre-rendered `printHtml`.

In headless pipelines and CI verification suites, use this endpoint after iterating with [Preview template HTML](/smart-reports/preview-template-html) to inspect real Chromium or PDFKit pagination, custom fonts, watermarks, headers/footers, and page margins on disk before promoting the template to production `SmartBatch` runs. JSON request bodies up to `64MB` are supported.

### Notes

- Do not call `res.json()` on a `200` response from this endpoint; read the response as a binary buffer (`arraybuffer` / `bytes` / `io.Copy`) and write it to disk or object storage.
- If you omit `sampleData` and `printHtml` (for example sending `{}`), the endpoint uses the `sampleData` saved on the template itself.
- For fast iterative layout checks without full PDF generation, use [Preview template HTML](/smart-reports/preview-template-html).

### Related

- [Smart Reports Overview](/smart-reports)
- [Headless API Guide](/smart-reports/headless-api-guide)
- [MCP & AI Agents](/smart-reports/mcp-and-ai-agents)
- [Smart Reports Webhooks](/resources/smart-reports-webhooks)
- [Send template sample](/smart-reports/send-template-sample)
- [Preview template HTML](/smart-reports/preview-template-html)
- [Retrieve a report template](/smart-reports/retrieve-a-report-template)

Plaintext Markdown Reference

### Endpoint

```
POST https://api.verifik.co/v2/smart-report-templates/{id}/download-sample
```

- Path params: `id`
- Body params: `sampleData`, `printHtml`
