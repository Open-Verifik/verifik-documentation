# Retrieve a simulated response

> Retrieve a sandbox simulated payload, field outline, and empty/missing variants for a specific catalog endpoint code
> Canonical docs: https://docs.verifik.co/smart-reports/retrieve-simulated-response/

### Endpoint

**GET** `https://api.verifik.co/v2/smart-report-templates/simulated-responses/{code}`

The Smart-Agent proxy (https://ai.verifik.co) exposes the same /v2/... paths and requires your own Authorization: Bearer  header.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer ` | Yes |

### Path Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `code` | `string` | Yes | — | Catalog endpoint code from List simulated responses. |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `availability` | `string` | No | `s` | Simulated state to place in sample: "data", "empty", or "missing". Defaults to "data". |
| `listSize` | `integer` | No | — | Number of synthetic items to generate for array/list fields. Valid range: 2 to 30. Example: `5`. |

### Example Path Parameters

```json
{
  "code": "code_123456"
}
```

### Example Query

```json
{
  "availability": "data",
  "listSize": 5
}
```

### Sample Responses

#### 200 (Found)

```json
{
  "data": {
    "code": "co_cedula",
    "found": true,
    "name": "Colombia National ID Verification",
    "country": "Colombia",
    "category": "citizen",
    "method": "GET",
    "url": "https://api.verifik.co/v2/co/cedula",
    "inputs": [
      "documentType",
      "documentNumber"
    ],
    "availability": "data",
    "outline": {
      "fullName": "string",
      "documentNumber": "string",
      "status": "string"
    },
    "sample": {
      "fullName": "MATEO ROJAS",
      "documentNumber": "1020304050",
      "status": "VIGENTE"
    },
    "dataSample": {
      "fullName": "MATEO ROJAS",
      "documentNumber": "1020304050",
      "status": "VIGENTE"
    },
    "emptySample": {}
  }
}
```

#### 200 (Not found)

```json
{
  "data": {
    "code": "unknown_code",
    "found": false,
    "outline": {},
    "sample": {},
    "note": "No simulated response found in sandbox endpoint inventory for the requested code."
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
  "message": "\"availability\" must be one of [data, empty, missing]",
  "code": "MissingParameter"
}
```

Retrieve the simulated sandbox response, field `outline`, `dataSample`, and `emptySample` for a catalog endpoint `code` discovered via [List simulated responses](/smart-reports/list-simulated-responses). You can switch the returned `sample` state between populated records (`"data"`), empty matches (`"empty"`), or missing data (`"missing"`), and control array row counts with `listSize`.

In headless template design and automated QA workflows, this endpoint lets you validate how your template renders edge cases — such as empty tables, missing optional fields, or multi-page arrays (`listSize` from `2` to `30`) — before saving or shipping a template to production `SmartBatch` pipelines.

### Notes

- If `{code}` is not present in the sandbox inventory, the endpoint returns HTTP `200` with `found: false`, empty `outline` and `sample` objects, and an explanatory `note`.
- `listSize` accepts integers from `2` to `30` and is useful for testing multi-page PDF pagination via [Download template sample](/smart-reports/download-template-sample).
- This endpoint does not run live verifications and does not spend credits.

### Related

- [Smart Reports Overview](/smart-reports)
- [Headless API Guide](/smart-reports/headless-api-guide)
- [MCP & AI Agents](/smart-reports/mcp-and-ai-agents)
- [Smart Reports Webhooks](/resources/smart-reports-webhooks)
- [List simulated responses](/smart-reports/list-simulated-responses)
- [Introspect sample data](/smart-reports/introspect-sample-data)
- [Generate template layout](/smart-reports/generate-template-layout)
- [Preview template HTML](/smart-reports/preview-template-html)

Plaintext Markdown Reference

### Endpoint

```
GET https://api.verifik.co/v2/smart-report-templates/simulated-responses/{code}
```

- Path params: `code`
- Query params: `availability`, `listSize`
