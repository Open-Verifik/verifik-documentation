# List simulated responses

> List catalog endpoints that have prepared sandbox simulated responses for Smart Report template design
> Canonical docs: https://docs.verifik.co/smart-reports/list-simulated-responses/

### Endpoint

**GET** `https://api.verifik.co/v2/smart-report-templates/simulated-responses`

The Smart-Agent proxy (https://ai.verifik.co) exposes the same /v2/... paths and requires your own Authorization: Bearer  header.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer ` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `country` | `string` | No | — | Filter simulated endpoints by country. Example: `Colombia`. |
| `q` | `string` | No | — | Search string to filter endpoints by name, code, or metadata. Example: `cedula`. |

### Example Query

```json
{
  "country": "Colombia",
  "q": "cedula"
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "source": "sandbox-endpoint-inventory",
    "total": 1,
    "endpoints": [
      {
        "code": "co_cedula",
        "name": "Colombia National ID Verification",
        "country": "Colombia",
        "category": "citizen",
        "method": "GET",
        "url": "https://api.verifik.co/v2/co/cedula",
        "inputs": [
          "documentType",
          "documentNumber"
        ],
        "hasExample": true
      }
    ]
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

List Verifik catalog endpoints that have prebuilt sandbox simulated responses in the template-design inventory. Filter by `country` or search query (`q`) to discover endpoint `code` identifiers and expected `inputs`.

In headless report builders and AI agent pipelines, use this catalog discovery endpoint to select realistic mock datasets without running live billable queries or handling production PII. Pass any returned `code` to [Retrieve a simulated response](/smart-reports/retrieve-simulated-response) to obtain sample payloads for [Introspect sample data](/smart-reports/introspect-sample-data), [Generate template layout](/smart-reports/generate-template-layout), or [Preview template HTML](/smart-reports/preview-template-html).

### Notes

- Querying simulated responses does not run live catalog lookups and does not spend credits.
- Use each item's `code` with [Retrieve a simulated response](/smart-reports/retrieve-simulated-response) to fetch full `dataSample` and `emptySample` payloads.

### Related

- [Smart Reports Overview](/smart-reports)
- [Headless API Guide](/smart-reports/headless-api-guide)
- [MCP & AI Agents](/smart-reports/mcp-and-ai-agents)
- [Smart Reports Webhooks](/resources/smart-reports-webhooks)
- [Retrieve a simulated response](/smart-reports/retrieve-simulated-response)
- [Introspect sample data](/smart-reports/introspect-sample-data)
- [Generate template layout](/smart-reports/generate-template-layout)

Plaintext Markdown Reference

### Endpoint

```
GET https://api.verifik.co/v2/smart-report-templates/simulated-responses
```

- Query params: `country`, `q`
