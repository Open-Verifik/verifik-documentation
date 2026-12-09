# Retrieve a report template

> Retrieve a single Smart Report template by ID, including its sections, theme configuration, and sample data
> Canonical docs: https://docs.verifik.co/smart-reports/retrieve-a-report-template/

### Endpoint

**GET** `https://api.verifik.co/v2/smart-report-templates/{id}`

The Smart-Agent proxy (https://ai.verifik.co) exposes the same /v2/... paths and requires your own Authorization: Bearer  header.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer ` | Yes |

### Path Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `id` | `string` | Yes | — | Smart Report template ObjectId. |

### Example Path Parameters

```json
{
  "id": "id_123456"
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "_id": "67c1f94b2d8a1c0012a4b301",
    "name": "Colombia Driver Onboarding Report",
    "description": "Themed driver verification report for fleet onboarding",
    "client": {
      "_id": "507f1f77bcf86cd799439013",
      "name": "Acme Mobility"
    },
    "batchConfiguration": {
      "_id": "67c1f8102d8a1c0012a4b210",
      "name": "Colombia Driver Onboarding"
    },
    "country": "CO",
    "category": "citizen",
    "isActive": true,
    "pageSize": "A4",
    "layoutVersion": 2,
    "orientation": "portrait",
    "margins": {
      "top": 40,
      "right": 40,
      "bottom": 40,
      "left": 40
    },
    "pdfEngine": "puppeteer",
    "primaryColor": "#4F46E5",
    "identityColor": "#111827",
    "pageBackgroundColor": "#ffffff",
    "reportTheme": {
      "id": "light_cards",
      "scoreEnabled": true,
      "scoreProfile": "cabify_driver",
      "scoreScale": "percent"
    },
    "sections": [
      {
        "id": "sec-header",
        "type": "header",
        "order": 0,
        "label": "Driver Verification Report"
      }
    ],
    "createdAt": "2026-09-10T03:32:00.000Z",
    "updatedAt": "2026-09-10T03:35:12.000Z"
  }
}
```

#### 200 (Not found)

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

#### 409

```json
{
  "message": "\"id\" must be a valid ObjectId",
  "code": "MissingParameter"
}
```

Retrieve a single Smart Report template by its ObjectId (`{id}`). This returns the full template specification, including `sections`, `reportTheme`, `sampleData`, page layout settings, and populated `batchConfiguration` and `client` references.

In headless and AI workflows, use this endpoint to load the current `sections` array before calling [Generate template layout](/smart-reports/generate-template-layout) in `append` or `edit` mode, to fetch stored `sampleData` for [Preview template HTML](/smart-reports/preview-template-html), or to inspect a template prior to running a `PUT` update. For security and payload size efficiency, `security.password` and `thumbnail.image` are deselected on this endpoint.

### Notes

- When the template does not exist or belongs to another client, this endpoint returns HTTP `200` with `{ "data": null }` rather than `404`.
- `security.password` and `thumbnail.image` are excluded from the returned document. To render or inspect the template thumbnail, use [List report templates](/smart-reports/list-report-templates).

### Related

- [Smart Reports Overview](/smart-reports)
- [Headless API Guide](/smart-reports/headless-api-guide)
- [MCP & AI Agents](/smart-reports/mcp-and-ai-agents)
- [Smart Reports Webhooks](/resources/smart-reports-webhooks)
- [List report templates](/smart-reports/list-report-templates)
- [Update a report template](/smart-reports/update-a-report-template)
- [Delete a report template](/smart-reports/delete-a-report-template)
- [Download template sample](/smart-reports/download-template-sample)

Plaintext Markdown Reference

### Endpoint

```
GET https://api.verifik.co/v2/smart-report-templates/{id}
```

- Path params: `id`
