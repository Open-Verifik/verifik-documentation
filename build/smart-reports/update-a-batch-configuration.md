# Update a batch configuration

> Update a Batch Configuration''s workflow steps, formats, notifications, template link, or active status
> Canonical docs: https://docs.verifik.co/smart-reports/update-a-batch-configuration/

### Endpoint

**PUT** `https://api.verifik.co/v2/batch-configurations/{id}`

Also reachable via the Smart-Agent proxy at https://ai.verifik.co/v2/batch-configurations/{id} using your own per-client Authorization: Bearer  header. Shared x402 execution is blocked with 403 Forbidden.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer ` | Yes |

### Path Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `id` | `string` | Yes | — | BatchConfiguration ObjectId to update. |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `name` | `string` | No | — | Display name for the configuration. Trimmed, maximum 150 characters. Example: `Colombia KYC Workflow (Updated)`. |
| `description` | `string` | No | — | Optional summary of the workflow. Maximum 800 characters. |
| `country` | `string` | No | — | Country scope. Trimmed and uppercased by the server. |
| `steps` | `object[]` | No | `s` | Replaces the ordered step array. Missing sequence defaults to index + 1; retryDelayBaseSeconds is clamped to >= 1 and timeoutSeconds is clamped to >= 5. |
| `inputFormat` | `string` | No | `input` | Default input format: csv, jsonl, or xlsx. |
| `outputFormat` | `string` | No | `output` | Default output format: csv, jsonl, or xlsx. |
| `mergeStrategy` | `string` | No | — | Step execution strategy: sequential, parallel-independent, or parallel-with-fallback. |
| `notification` | `object` | No | — | Completion notification settings (webhookUrl and emailOnCompletion). Automatically syncs an active Verifik Webhook when webhookUrl is set. |
| `scheduleExpression` | `string` | No | — | Schedule expression for automated runs. |
| `preferredReportTemplate` | `string` | No | — | SmartReportTemplate ObjectId linked to this configuration. |
| `visitaFlow` | `object` | No | — | Visual node graph defining step chaining ({{results.N.field}} expressions are excluded from manual inputs in the derived input schema). |
| `isActive` | `boolean` | No | — | Whether the configuration is active. Example: `true`. |
| `executor` | `string` | No | — | Execution target: queue, featureRunner, or browser (featureRunner is persisted as browser). Syncs non-terminal child batches when changed. |

### Example Path Parameters

```json
{
  "id": "id_123456"
}
```

### Example Request Body

```json
{
  "name": "Colombia KYC Workflow (Updated)",
  "mergeStrategy": "parallel-independent",
  "notification": {
    "webhookUrl": "https://example.com/webhooks/smart-reports",
    "emailOnCompletion": [
      "compliance@example.com"
    ]
  },
  "isActive": true
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "_id": "67d1b4a0e4f5a60718293b12",
    "name": "Colombia KYC Workflow (Updated)",
    "description": "Core Colombian identity and registry verification for citizens.",
    "country": "CO",
    "executor": "browser",
    "inputFormat": "csv",
    "outputFormat": "csv",
    "mergeStrategy": "parallel-independent",
    "preferredReportTemplate": "67d1b4a1e4f5a60718293b15",
    "notification": {
      "webhookUrl": "https://example.com/webhooks/smart-reports",
      "emailOnCompletion": [
        "compliance@example.com"
      ]
    },
    "isActive": true,
    "steps": [
      {
        "_id": "67d1b4a0e4f5a60718293b13",
        "appFeature": {
          "_id": "65f0a1b2c3d4e5f607182901",
          "name": "Colombian Cédula Validation",
          "code": "co-cedula",
          "url": "/v2/co/cedula",
          "method": "GET",
          "price": 0.05,
          "smartCheckPrice": 0.05,
          "country": "Colombia"
        },
        "sequence": 1,
        "enabled": true,
        "parameterDefaults": {},
        "queryMode": "byDocument",
        "inputFieldMapping": {},
        "outputFieldsToKeep": [],
        "maxRetries": 3,
        "retryDelayBaseSeconds": 4,
        "timeoutSeconds": 30
      }
    ],
    "createdAt": "2026-10-15T14:20:00.000Z",
    "updatedAt": "2026-10-15T15:45:00.000Z"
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
  "message": "Access forbidden",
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

#### 422

```json
{
  "message": "BatchConfiguration validation failed: mergeStrategy: `invalid` is not a valid enum value for path `mergeStrategy`.",
  "code": "UnprocessableEntity"
}
```

Update an existing `BatchConfiguration` owned by your client account. Send only the fields you want to change; omitted fields retain their current values.

When `steps` is provided, the server normalizes missing `sequence` values to `index + 1` and clamps `retryDelayBaseSeconds` (`>= 1`) and `timeoutSeconds` (`>= 5`). Updating `notification` automatically syncs the associated Verifik Webhook, and changing `executor` propagates the new executor to non-terminal child batches. Updating a configuration does not run lookups and does not consume credits.

### Notes

- Sending `steps` replaces the entire `steps` array on the configuration; it does not patch individual steps in place.
- Missing `sequence` values inside `steps` are normalized to `index + 1`, `retryDelayBaseSeconds` is clamped to `>= 1`, and `timeoutSeconds` is clamped to `>= 5`.
- Changing `executor` synchronizes any non-terminal child batches belonging to this configuration.
- Missing or cross-client IDs return `404` (`not_found`), while Mongoose schema validation errors return `422` (`UnprocessableEntity`).

### Related

- [Retrieve a batch configuration](/smart-reports/retrieve-a-batch-configuration)
- [Retrieve configuration input schema](/smart-reports/retrieve-configuration-input-schema)
- [Delete a batch configuration](/smart-reports/delete-a-batch-configuration)
- [Smart Reports overview](/smart-reports)
- [Headless API guide](/smart-reports/headless-api-guide)
- [MCP and AI agents](/smart-reports/mcp-and-ai-agents)
- [Smart Reports webhooks](/resources/smart-reports-webhooks)
- [Run a Smart Report](/smart-reports/run-a-smart-report)

Plaintext Markdown Reference

### Endpoint

```
PUT https://api.verifik.co/v2/batch-configurations/{id}
```

- Path params: `id`
- Body params: `name`, `description`, `country`, `steps`, `inputFormat`, `outputFormat`, `mergeStrategy`, `notification`, `scheduleExpression`, `preferredReportTemplate`, `visitaFlow`, `isActive`, `executor`
