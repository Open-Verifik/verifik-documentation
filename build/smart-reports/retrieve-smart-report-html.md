# Retrieve Smart Report HTML

> Retrieve rendered report HTML, batch row data, and optional verification scoring inside a JSON envelope.
> Canonical docs: https://docs.verifik.co/smart-reports/retrieve-smart-report-html/

### Endpoint

**GET** `https://api.verifik.co/v2/smart-reports/{id}/html`

This endpoint is also reachable through the Smart-Agent proxy at https://ai.verifik.co/v2/smart-reports/{id}/html using your own per-client Authorization: Bearer </head><body><h1>Verification Report</h1></body></html>",
    "verificationScore": {},
    "row": {
      "rowIndex": 0,
      "status": "completed",
      "inputData": {
        "documentType": "CC",
        "documentNumber": "1032386359"
      },
      "results": {},
      "errors": []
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
  "message": "template_not_found",
  "code": "NotFound"
}
```

#### 409

```json
{
  "message": "unknown_score_profile",
  "code": "unknown_score_profile"
}
```

Retrieve the rendered HTML for a `SmartReport`, together with its linked `batchId`, `templateId`, `rowIndex`, optional `verificationScore`, and the corresponding `row` payload (`rowIndex`, `status`, `inputData`, `results`, `errors`).

**Important**: This endpoint responds with `Content-Type: application/json` and returns the HTML string inside `data.html`, **not** as a raw `text/html` document.

#### Error codes

| Status | Error Code / Type | Cause |
| ------ | ----------------- | ----- |
| `401` | `Unauthorized` | Missing or invalid JWT. |
| `403` | `Forbidden` | Shared x402 execution was attempted; use your own per-client JWT. |
| `404` | `not_found` | Report ID does not exist or belongs to another client. |
| `404` | `template_not_found` | Linked template could not be found. |
| `409` | `MissingParameter` | Joi validation failed on query or path parameters. |
| `409` | `row_not_found` | The requested `rowIndex` does not exist in the batch. |
| `409` | `unknown_score_profile` | The supplied `scoreProfile` is not recognized. |
| `422` | `UnprocessableEntity` | Mongoose validation error. |

### Webhooks & MCP Integration

- **MCP Equivalent**: AI agents can retrieve the rendered report HTML and row structure via the `smart_report_get_html` MCP tool. See [MCP and AI Agents](/smart-reports/mcp-and-ai-agents).
- **Webhooks**: The `htmlUrl` path (`/v2/smart-reports/{id}/html`) is included in [Run a Smart Report](/smart-reports/run-a-smart-report), [Retrieve a Smart Report](/smart-reports/retrieve-a-smart-report), and [Generate Smart Report PDF](/smart-reports/generate-smart-report-pdf) responses. See [Smart Reports Webhooks](/resources/smart-reports-webhooks).

### Notes

- Because the HTTP response uses `application/json`, extract `data.html` from the JSON payload before embedding it in a webview, iframe, or PDF renderer.
- `data.verificationScore` is present when `score=true` is passed.
- `data.row` is `null` if no batch row object is attached for the context.

### Related

- [Smart Reports Overview](/smart-reports)
- [Headless API Guide](/smart-reports/headless-api-guide)
- [MCP and AI Agents](/smart-reports/mcp-and-ai-agents)
- [Smart Reports Webhooks](/resources/smart-reports-webhooks)
- [Generate Smart Report PDF](/smart-reports/generate-smart-report-pdf)
- [Download Smart Report PDF](/smart-reports/download-smart-report-pdf)

Plaintext Markdown Reference

### Endpoint

```
GET https://api.verifik.co/v2/smart-reports/{id}/html
```

- Path params: `id`
- Query params: `rowIndex`, `preview`, `score`, `scoreProfile`
