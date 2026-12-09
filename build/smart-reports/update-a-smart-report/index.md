# Update a Smart Report

> Update fields on an existing SmartReport record, including name, status, snapshots, metadata, scoring summary, or webhook settings.
> Canonical docs: https://docs.verifik.co/smart-reports/update-a-smart-report/

### Endpoint

**PUT** `https://api.verifik.co/v2/smart-reports/{id}`

This endpoint is also reachable through the Smart-Agent proxy at https://ai.verifik.co/v2/smart-reports/{id} using your own per-client Authorization: Bearer . Shared x402 execution is blocked with 403 Forbidden.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer ` | Yes |

### Path Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `id` | `string` | Yes | — | SmartReport ObjectId to update. |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `name` | `string` | No | — | Display name for the report. Example: `Background Check - Applicant 42 (Reviewed)`. |
| `status` | `string` | No | — | Report status: "draft", "generating", "generated", "sent", or "failed". |
| `pdfUrl` | `string` | No | — | Stored URL for the generated PDF artifact. |
| `pdfSize` | `number` | No | — | Size of the generated PDF in bytes. |
| `htmlSnapshot` | `string` | No | — | Saved HTML snapshot of the rendered report. |
| `pageCount` | `number` | No | — | Page count of the generated PDF. |
| `pdfEngine` | `string` | No | — | Rendering engine: "pdfkit" or "puppeteer". |
| `generatedAt` | `string` | No | — | ISO 8601 timestamp when the report was generated. |
| `generationDurationMs` | `number` | No | — | PDF generation duration in milliseconds. |
| `dataSnapshot` | `object` | No | — | Snapshot of row or input data used for the report. |
| `externalRefId` | `string` | No | — | Caller correlation identifier. Example: `applicant-42-v2`. |
| `webhookUrl` | `string` | No | — | Per-report http or https webhook override URL. Example: `https://webhooks.example.com/verifik`. |
| `rowIndex` | `number` | No | — | Zero-based row index associated with this report. |
| `createdByChannel` | `string` | No | — | Origin channel: "portal", "api", "mcp", "x402", or "webhook". |
| `verificationScoreSummary` | `object` | No | — | Summary metadata from verification scoring. |
| `error` | `object or string` | No | — | Error payload or message recorded for failed states. |

### Example Path Parameters

```json
{
  "id": "id_123456"
}
```

### Example Request Body

```json
{
  "name": "Background Check - Applicant 42 (Reviewed)",
  "externalRefId": "applicant-42-v2",
  "webhookUrl": "https://webhooks.example.com/verifik"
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
    "name": "Background Check - Applicant 42 (Reviewed)",
    "status": "generated",
    "externalRefId": "applicant-42-v2",
    "webhookUrl": "https://webhooks.example.com/verifik",
    "rowIndex": 0,
    "createdByChannel": "api",
    "createdAt": "2026-11-24T20:00:00.000Z",
    "updatedAt": "2026-11-24T20:05:00.000Z"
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
  "message": "not_found",
  "code": "NotFound"
}
```

#### 409

```json
{
  "message": "\"status\" must be one of [draft, generating, generated, sent, failed]",
  "code": "MissingParameter"
}
```

Update an existing `SmartReport` belonging to the authenticated client. Send only the fields you want to modify; fields omitted from the request remain unchanged.

If the report ID does not exist or belongs to another client, the endpoint returns `404 Not Found` (`{ "message": "not_found", "code": "NotFound" }`).

### Webhooks & MCP Integration

- Updating `webhookUrl` or `externalRefId` updates the target callback URL and correlation ID used by subsequent [Generate Smart Report PDF](/smart-reports/generate-smart-report-pdf) and [Send Smart Report by Email](/smart-reports/send-smart-report-email) calls. See [Smart Reports Webhooks](/resources/smart-reports-webhooks).
- To inspect the updated record or run headless report operations via an AI agent, see [MCP and AI Agents](/smart-reports/mcp-and-ai-agents).

### Notes

- Updating a `SmartReport` only updates stored report fields; it does not automatically regenerate a PDF or dispatch emails. Call [Generate Smart Report PDF](/smart-reports/generate-smart-report-pdf) or [Send Smart Report by Email](/smart-reports/send-smart-report-email) when you want to re-render or deliver.

### Related

- [Smart Reports Overview](/smart-reports)
- [Headless API Guide](/smart-reports/headless-api-guide)
- [MCP and AI Agents](/smart-reports/mcp-and-ai-agents)
- [Smart Reports Webhooks](/resources/smart-reports-webhooks)
- [Retrieve a Smart Report](/smart-reports/retrieve-a-smart-report)
- [Delete a Smart Report](/smart-reports/delete-a-smart-report)

Plaintext Markdown Reference

### Endpoint

```
PUT https://api.verifik.co/v2/smart-reports/{id}
```

- Path params: `id`
- Body params: `name`, `status`, `pdfUrl`, `pdfSize`, `htmlSnapshot`, `pageCount`, `pdfEngine`, `generatedAt`, `generationDurationMs`, `dataSnapshot`, `externalRefId`, `webhookUrl`, `rowIndex`, `createdByChannel`, `verificationScoreSummary`, `error`
