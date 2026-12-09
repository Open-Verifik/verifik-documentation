# Create a Smart Report

> Create a draft SmartReport linked to an existing template and SmartBatch before PDF generation or email delivery.
> Canonical docs: https://docs.verifik.co/smart-reports/create-a-smart-report/

### Endpoint

**POST** `https://api.verifik.co/v2/smart-reports`

This endpoint is also reachable through the Smart-Agent proxy at https://ai.verifik.co/v2/smart-reports using your own per-client Authorization: Bearer . Shared x402 execution is blocked with 403 Forbidden.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer ` | Yes |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `template` | `string` | Yes | — | Template ObjectId to render this report against. Example: `6801a2b3c4d5e6f7a8b9c0d2`. |
| `smartBatch` | `string` | Yes | — | SmartBatch ObjectId supplying verification row results. Example: `6801a2b3c4d5e6f7a8b9c0d3`. |
| `name` | `string` | No | — | Display name for the report. Max 150 characters. Example: `Applicant 42 Draft Report`. |
| `externalRefId` | `string` | No | — | Caller correlation identifier. Max 200 characters. Example: `applicant-42`. |
| `webhookUrl` | `string` | No | — | Per-report http or https webhook override URL. Max 2048 characters. Example: `https://webhooks.example.com/verifik`. |
| `rowIndex` | `integer` | No | — | Zero-based row index (>= 0) from the linked SmartBatch. |
| `createdByChannel` | `string` | No | `portal` | Origin channel: "portal", "api", "mcp", "x402", or "webhook". Default "portal". |

### Example Request Body

```json
{
  "template": "6801a2b3c4d5e6f7a8b9c0d2",
  "smartBatch": "6801a2b3c4d5e6f7a8b9c0d3",
  "name": "Applicant 42 Draft Report",
  "externalRefId": "applicant-42",
  "webhookUrl": "https://webhooks.example.com/verifik",
  "rowIndex": 0,
  "createdByChannel": "api"
}
```

### Sample Responses

#### 200 OK

```json
{
  "data": {
    "_id": "6801a2b3c4d5e6f7a8b9c0d1",
    "template": "6801a2b3c4d5e6f7a8b9c0d2",
    "smartBatch": "6801a2b3c4d5e6f7a8b9c0d3",
    "name": "Applicant 42 Draft Report",
    "status": "draft",
    "externalRefId": "applicant-42",
    "webhookUrl": "https://webhooks.example.com/verifik",
    "rowIndex": 0,
    "createdByChannel": "api",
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
  "message": "\"template\" is required",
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

Create a draft `SmartReport` record (`status: "draft"`) linked to an existing `template` and `smartBatch`. Use this endpoint when you already have a completed or ongoing `SmartBatch` and want to manage report creation, PDF generation, HTML retrieval, and email delivery as separate steps.

Creating a draft record returns HTTP **`200 OK`** with the new `SmartReport` in `{ data }`. It does not execute verification steps or render a PDF on its own — follow up with [Generate Smart Report PDF](/smart-reports/generate-smart-report-pdf) or [Send Smart Report by Email](/smart-reports/send-smart-report-email). If you want to execute verification steps and produce a report in one request, use [Run a Smart Report](/smart-reports/run-a-smart-report).

#### Step-by-step workflow vs headless run

- Use `POST /v2/smart-reports` when your workflow already executed a `SmartBatch` (for example via SmartBatch UI or queue API) and you want to create a draft `SmartReport` (`status: "draft"`) first, preview HTML with [Retrieve Smart Report HTML](/smart-reports/retrieve-smart-report-html), render PDF with [Generate Smart Report PDF](/smart-reports/generate-smart-report-pdf), and deliver it with [Send Smart Report by Email](/smart-reports/send-smart-report-email).
- Note that `createdByChannel` defaults to `"portal"` on this route, so API integrations should set `createdByChannel: "api"` when tracking channel attribution.

### Webhooks & MCP Integration

- **Webhooks**: Storing `webhookUrl` and `externalRefId` on the draft `SmartReport` ensures subsequent generation (`smart_batch_report_generated`, `smart_batch_report_generation_failed`) and email delivery (`smart_batch_report_sent`, `smart_batch_report_delivery_failed`) calls inherit your per-report callback destination and correlation identifier. See [Smart Reports Webhooks](/resources/smart-reports-webhooks).
- **MCP Integration**: For single-call headless report execution in AI agents, use `smart_report_run`. See [MCP and AI Agents](/smart-reports/mcp-and-ai-agents).

### Notes

- Successful creation returns HTTP `200` (not `201`) with `status: "draft"`.
- Store `data._id` for subsequent calls to [Retrieve a Smart Report](/smart-reports/retrieve-a-smart-report), [Generate Smart Report PDF](/smart-reports/generate-smart-report-pdf), [Download Smart Report PDF](/smart-reports/download-smart-report-pdf), [Retrieve Smart Report HTML](/smart-reports/retrieve-smart-report-html), and [Send Smart Report by Email](/smart-reports/send-smart-report-email).

### Related

- [Smart Reports Overview](/smart-reports)
- [Headless API Guide](/smart-reports/headless-api-guide)
- [MCP and AI Agents](/smart-reports/mcp-and-ai-agents)
- [Smart Reports Webhooks](/resources/smart-reports-webhooks)
- [Run a Smart Report](/smart-reports/run-a-smart-report)
- [Generate Smart Report PDF](/smart-reports/generate-smart-report-pdf)

Plaintext Markdown Reference

### Endpoint

```
POST https://api.verifik.co/v2/smart-reports
```

- Body params: `template`, `smartBatch`, `name`, `externalRefId`, `webhookUrl`, `rowIndex`, `createdByChannel`
