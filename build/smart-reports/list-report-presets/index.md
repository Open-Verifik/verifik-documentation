# List report presets

> List curated system Smart Report presets with account availability, workflow steps, and resolved input schemas
> Canonical docs: https://docs.verifik.co/smart-reports/list-report-presets/

### Endpoint

**GET** `https://api.verifik.co/v2/smart-batch-presets`

Also reachable via the Smart-Agent proxy at https://ai.verifik.co/v2/smart-batch-presets using your own per-client Authorization: Bearer  header. Shared x402 execution is blocked on this route with 403 Forbidden.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer ` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `country` | `string` | No | — | Country code filter. Trimmed and uppercased by the server (for example, CO). |
| `category` | `string` | No | — | Preset category filter. Allowed values: citizen, company, or vehicle. Values: `citizen`, `company`, `vehicle`. |
| `tier` | `string` | No | — | Preset depth filter. Allowed values: essential or comprehensive. Values: `essential`, `comprehensive`. |
| `search` | `string` | No | — | Case-insensitive regex match across name, description, and systemKey. |
| `text` | `string` | No | — | Alias for search. |

### Example Query

```json
{
  "country": "CO",
  "category": "citizen",
  "tier": "essential"
}
```

### Sample Responses

#### 200

```json
{
  "data": [
    {
      "templateId": "67d1b2c3e4f5a60718293a01",
      "systemKey": "co.citizen.essential",
      "name": "Colombia Citizen Essential",
      "description": "Core Colombian identity and registry verification for citizens.",
      "country": "CO",
      "category": "citizen",
      "tier": "essential",
      "stepCount": 2,
      "available": true,
      "presetSteps": [
        {
          "sequence": 1,
          "appFeatureCode": "co-cedula",
          "queryMode": "byDocument",
          "featureName": "Colombian Cédula Validation"
        },
        {
          "sequence": 2,
          "appFeatureCode": "co-procuraduria",
          "queryMode": "byDocument",
          "featureName": "Colombian Procuraduría Check"
        }
      ],
      "inputSchema": {
        "stepCount": 2,
        "estimatedCreditsPerRow": 0.15,
        "requiredFields": [
          {
            "field": "documentType",
            "apiField": "documentType",
            "type": "string",
            "required": true,
            "enum": [
              "CC",
              "CE"
            ]
          },
          {
            "field": "documentNumber",
            "apiField": "documentNumber",
            "type": "string",
            "required": true
          }
        ],
        "optionalFields": [],
        "jsonSchema": {
          "type": "object",
          "properties": {
            "documentType": {
              "type": "string",
              "enum": [
                "CC",
                "CE"
              ]
            },
            "documentNumber": {
              "type": "string"
            }
          },
          "required": [
            "documentType",
            "documentNumber"
          ]
        },
        "exampleInput": {
          "documentType": "CC",
          "documentNumber": "123456789"
        }
      }
    }
  ]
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
  "message": "Access forbidden",
  "code": "Forbidden"
}
```

List curated system Smart Report presets available for your account. Each preset includes its `systemKey`, metadata (`country`, `category`, `tier`), account availability (`available`), ordered `presetSteps`, and a resolved `inputSchema` with `exampleInput` ready for headless execution or AI agents.

The resolved `inputSchema` automatically excludes internal execution parameters and step inputs already supplied through chained `visitaFlow` dependencies, leaving only the fields your caller needs to provide. Listing presets is a read-only discovery call and does not consume credits. This endpoint is also exposed as the `smart_report_list_presets` MCP tool.

### Notes

- `country` is trimmed and uppercased before filtering (for example, `co` matches `CO`).
- `search` and `text` run the same case-insensitive regular-expression match against `name`, `description`, and `systemKey`.
- `inputSchema.estimatedCreditsPerRow` estimates the per-row credit cost across the preset's enabled steps.
- When `available` is `true`, all features in `presetSteps` are active for the environment and ready to clone with [Clone a report preset](/smart-reports/clone-a-report-preset).
- For AI agent integrations, this endpoint corresponds to the `smart_report_list_presets` MCP tool.

### Related

- [Clone a report preset](/smart-reports/clone-a-report-preset)
- [Smart Reports overview](/smart-reports)
- [Headless API guide](/smart-reports/headless-api-guide)
- [MCP and AI agents](/smart-reports/mcp-and-ai-agents)
- [Smart Reports webhooks](/resources/smart-reports-webhooks)
- [Run a Smart Report](/smart-reports/run-a-smart-report)

Plaintext Markdown Reference

### Endpoint

```
GET https://api.verifik.co/v2/smart-batch-presets
```

- Query params: `country`, `category`, `tier`, `search`, `text`
