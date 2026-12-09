# Generate template layout

> Generate, append, or edit structured Smart Report sections from natural language using AI
> Canonical docs: https://docs.verifik.co/smart-reports/generate-template-layout/

### Endpoint

**POST** `https://api.verifik.co/v2/smart-report-templates/generate-layout`

The Smart-Agent proxy (https://ai.verifik.co) exposes the same /v2/... paths and requires your own Authorization: Bearer  header.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer ` | Yes |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `prompt` | `string` | Yes | — | Natural-language instructions describing the layout to create, the sections to append, or the changes to apply in edit mode. |
| `mode` | `string` | Yes | — | Generation mode: "create", "edit", or "append". |
| `previewData` | `object` | No | — | Sample verification JSON (for example inputData, results, batchName) used to ground generated dataPath expressions and columns. |
| `currentSections` | `object[]` | No | — | Existing ReportSection array. Recommended in "append" mode so newly generated sections continue the existing order sequence. |
| `selectedSection` | `object / null` | No | — | Target ReportSection object to modify when mode is "edit". If null or omitted in "edit" mode, behavior falls back to "create". |

### Example Request Body

```json
{
  "prompt": "Create a clean 2-column driver summary section followed by a table of traffic citations.",
  "mode": "create",
  "previewData": {
    "batchName": "Driver Onboarding",
    "rowIndex": 0,
    "inputData": {
      "documentType": "CC",
      "documentNumber": "1020304050"
    },
    "results": {
      "identity": {
        "fullName": "Mateo Rojas",
        "status": "active"
      },
      "fines": [
        {
          "code": "C02",
          "amount": 580000,
          "status": "pending"
        }
      ]
    }
  }
}
```

### Sample Responses

#### 200 (create / append)

```json
{
  "data": [
    {
      "id": "sec-driver-summary",
      "type": "keyValueGrid",
      "order": 0,
      "label": "Driver Summary",
      "dataPath": "results.identity",
      "columnsPerRow": 2
    },
    {
      "id": "sec-traffic-fines",
      "type": "dataTable",
      "order": 1,
      "label": "Traffic Citations",
      "dataPath": "results.fines",
      "columns": [
        {
          "key": "code",
          "label": "Code"
        },
        {
          "key": "amount",
          "label": "Amount"
        },
        {
          "key": "status",
          "label": "Status"
        }
      ]
    }
  ]
}
```

#### 200 (edit)

```json
{
  "data": {
    "id": "sec-driver-summary",
    "type": "keyValueGrid",
    "order": 0,
    "label": "Driver Identity Summary",
    "dataPath": "results.identity",
    "columnsPerRow": 3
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

#### 409

```json
{
  "message": "\"prompt\" is required",
  "code": "MissingParameter"
}
```

#### 500

```json
{
  "message": "Failed to generate valid report layout from AI response",
  "code": "InternalServerError"
}
```

Generate, append, or edit structured `ReportSection` definitions from a natural-language `prompt` using Verifik's layout model (temperature `0.2`). Pass sample verification data in `previewData` so the model aligns section `dataPath` bindings and column layouts with your actual payload structure.

In headless report builders and AI agent pipelines, use this endpoint to scaffold complete layouts (`"create"`), add follow-up sections onto an existing template (`"append"`), or refine a single section (`"edit"`) without writing section JSON by hand. Pair this call with [Preview template HTML](/smart-reports/preview-template-html) to inspect the rendered output before persisting with [Create a report template](/smart-reports/create-a-report-template) or [Update a report template](/smart-reports/update-a-report-template).

### Notes

- `"create"` and `"append"` modes return `{ "data": [ ...ReportSection ] }` (an array), while `"edit"` mode with a non-null `selectedSection` returns `{ "data": { ...ReportSection } }` (a single object).
- Calling `"edit"` with `selectedSection: null` or omitting `selectedSection` falls back to `"create"` mode and returns an array.
- This endpoint does not write to the database. Pass the returned `sections` into [Preview template HTML](/smart-reports/preview-template-html) to inspect the HTML or into [Create a report template](/smart-reports/create-a-report-template) to save it.

### Related

- [Smart Reports Overview](/smart-reports)
- [Headless API Guide](/smart-reports/headless-api-guide)
- [MCP & AI Agents](/smart-reports/mcp-and-ai-agents)
- [Smart Reports Webhooks](/resources/smart-reports-webhooks)
- [Introspect sample data](/smart-reports/introspect-sample-data)
- [Preview template HTML](/smart-reports/preview-template-html)
- [Create a report template](/smart-reports/create-a-report-template)
- [Update a report template](/smart-reports/update-a-report-template)

Plaintext Markdown Reference

### Endpoint

```
POST https://api.verifik.co/v2/smart-report-templates/generate-layout
```

- Body params: `prompt`, `mode`, `previewData`, `currentSections`, `selectedSection`
