# Retrieve a Smart Report

> Fetch a single SmartReport by ID with populated template, smartBatch, and client references plus PDF download and HTML URLs.
> Canonical docs: https://docs.verifik.co/smart-reports/retrieve-a-smart-report/

### Endpoint

**GET** `https://api.verifik.co/v2/smart-reports/{id}`

This endpoint is also reachable through the Smart-Agent proxy at https://ai.verifik.co/v2/smart-reports/{id} using your own per-client Authorization: Bearer . Shared x402 execution is blocked with 403 Forbidden.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer ` | Yes |

### Path Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `id` | `string` | Yes | — | SmartReport ObjectId returned by POST /v2/smart-reports/run, POST /v2/smart-reports, or GET /v2/smart-reports. |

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
    "_id": "6801a2b3c4d5e6f7a8b9c0d1",
    "name": "Background Check - Applicant 42",
    "status": "generated",
    "template": {
      "_id": "6801a2b3c4d5e6f7a8b9c0d2"
    },
    "smartBatch": {
      "_id": "6801a2b3c4d5e6f7a8b9c0d3"
    },
    "client": {
      "_id": "507f1f77bcf86cd799439013"
    },
    "pdfEngine": "puppeteer",
    "pdfSize": 148320,
    "generationDurationMs": 1840,
    "generatedAt": "2026-11-24T20:00:04.000Z",
    "externalRefId": "applicant-42",
    "rowIndex": 0,
    "createdByChannel": "api",
    "downloadUrl": "/v2/smart-reports/6801a2b3c4d5e6f7a8b9c0d1/download",
    "htmlUrl": "/v2/smart-reports/6801a2b3c4d5e6f7a8b9c0d1/html",
    "createdAt": "2026-11-24T20:00:00.000Z",
    "updatedAt": "2026-11-24T20:00:04.000Z"
  }
}
```

#### 200 OK (Not Found / Null)

```json
{
  "data": null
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
  "message": "\"id\" must be a valid ObjectId",
  "code": "MissingParameter"
}
```

Retrieve a single `SmartReport` by its ID. The response populates `template`, `smartBatch`, and `client`, and attaches ready-to-use `downloadUrl` (`/v2/smart-reports/{id}/download`) and `htmlUrl` (`/v2/smart-reports/{id}/html`) paths.

This endpoint is also the polling target (`pollUrl`) returned when `POST /v2/smart-reports/run` executes in `"async"` mode or falls back to `202 Accepted` after the 90-second sync deadline. If the report ID does not exist or belongs to a different client, the endpoint returns HTTP `200 OK` with `{ "data": null }`.

### Webhooks & MCP Integration

- **Polling vs Webhooks**: For asynchronous runs, you can either poll `GET /v2/smart-reports/{id}` until `data.status` settles (`"generated"`, `"sent"`, or `"failed"`), or subscribe to webhook events (`smart_batch_report_generated`, `smart_batch_report_generation_failed`, `smart_batch_report_sent`, `smart_batch_report_delivery_failed`). See [Smart Reports Webhooks](/resources/smart-reports-webhooks).
- **MCP Equivalent**: AI agents can retrieve a report record using the `smart_report_get` MCP tool. See [MCP and AI Agents](/smart-reports/mcp-and-ai-agents).

### Notes

- Missing reports or reports belonging to another client return `200 OK` with `{ "data": null }` rather than `404`.
- `downloadUrl` and `htmlUrl` are relative API paths that can be appended to `https://api.verifik.co` (or `https://ai.verifik.co`).

### Related

- [Smart Reports Overview](/smart-reports)
- [Headless API Guide](/smart-reports/headless-api-guide)
- [MCP and AI Agents](/smart-reports/mcp-and-ai-agents)
- [Smart Reports Webhooks](/resources/smart-reports-webhooks)
- [Download Smart Report PDF](/smart-reports/download-smart-report-pdf)
- [Retrieve Smart Report HTML](/smart-reports/retrieve-smart-report-html)

Plaintext Markdown Reference

### Endpoint

```
GET https://api.verifik.co/v2/smart-reports/{id}
```

- Path params: `id`
