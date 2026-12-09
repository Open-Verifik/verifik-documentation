# Clone a report preset

> Clone a system Smart Report preset into an editable Batch Configuration and linked Smart Report Template
> Canonical docs: https://docs.verifik.co/smart-reports/clone-a-report-preset/

### Endpoint

**POST** `https://api.verifik.co/v2/smart-batch-presets/{systemKey}/clone`

Also reachable via the Smart-Agent proxy at https://ai.verifik.co/v2/smart-batch-presets/{systemKey}/clone using your own per-client Authorization: Bearer  header. Shared x402 execution is blocked with 403 Forbidden.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer ` | Yes |

### Path Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `systemKey` | `string` | Yes | — | Preset key from List report presets. Trimmed, max 120 characters, must match /^[a-z0-9][a-z0-9._-]{1,118}$/i. |

### Example Path Parameters

```json
{
  "systemKey": "systemKey_123456"
}
```

### Sample Responses

#### 200 created

```json
{
  "data": {
    "batchConfiguration": {
      "_id": "67d1b4a0e4f5a60718293b12",
      "name": "Colombia Citizen Essential",
      "description": "Core Colombian identity and registry verification for citizens.",
      "country": "CO",
      "executor": "browser",
      "inputFormat": "csv",
      "outputFormat": "csv",
      "mergeStrategy": "sequential",
      "preferredReportTemplate": "67d1b4a1e4f5a60718293b15",
      "isActive": true,
      "steps": [
        {
          "_id": "67d1b4a0e4f5a60718293b13",
          "appFeature": {
            "_id": "65f0a1b2c3d4e5f607182901",
            "name": "Colombian Cédula Validation",
            "code": "co-cedula",
            "price": 0.05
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
      "updatedAt": "2026-10-15T14:20:00.000Z"
    },
    "template": {
      "_id": "67d1b4a1e4f5a60718293b15",
      "name": "Colombia Citizen Essential",
      "clonedFromSystemKey": "co.citizen.essential",
      "batchConfiguration": "67d1b4a0e4f5a60718293b12",
      "isActive": true,
      "createdAt": "2026-10-15T14:20:00.000Z",
      "updatedAt": "2026-10-15T14:20:00.000Z"
    },
    "reused": false
  }
}
```

#### 200 reused

```json
{
  "data": {
    "batchConfiguration": {
      "_id": "67d1b4a0e4f5a60718293b12",
      "name": "Colombia Citizen Essential",
      "country": "CO",
      "executor": "browser",
      "inputFormat": "csv",
      "outputFormat": "csv",
      "mergeStrategy": "sequential",
      "preferredReportTemplate": "67d1b4a1e4f5a60718293b15",
      "isActive": true,
      "steps": []
    },
    "template": {
      "_id": "67d1b4a1e4f5a60718293b15",
      "name": "Colombia Citizen Essential",
      "clonedFromSystemKey": "co.citizen.essential",
      "batchConfiguration": "67d1b4a0e4f5a60718293b12",
      "isActive": true
    },
    "reused": true
  }
}
```

#### 401

```json
{
  "message": "unauthorized",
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
  "message": "preset_not_found",
  "code": "NotFound"
}
```

Clone a curated system Smart Report preset into your client account. The operation returns both a `BatchConfiguration` and a linked `SmartReportTemplate`, ready to run immediately or customize further.

This endpoint is **idempotent** for client accounts. If an active client template cloned from `{systemKey}` already exists, the server reuses that configuration and template (remapping step sequences if needed) and returns `reused: true`. Otherwise, it creates a new `BatchConfiguration` (with `inputFormat: "csv"`, `outputFormat: "csv"`, `mergeStrategy: "sequential"`) and a new client `SmartReportTemplate` (`clonedFromSystemKey` set to `{systemKey}`) linked via `preferredReportTemplate` with `reused: false`. This endpoint is also exposed as the `smart_report_clone_preset` MCP tool.

### Notes

- Cloning a preset does not run lookups and does not spend credits.
- Calling this endpoint repeatedly with the same `{systemKey}` is safe and idempotent for a client account: the existing cloned configuration and template are returned with `reused: true`.
- `409 MissingParameter` is returned when `{systemKey}` fails Joi path validation (for example, exceeding `120` characters or containing unsupported characters). `409` with `preset_has_no_steps` is returned if the matched preset has no steps configured.
- `500 InternalServerError` can occur if a required preset feature is unavailable in your account.
- Once cloned, call [Retrieve configuration input schema](/smart-reports/retrieve-configuration-input-schema) with `batchConfiguration._id` before submitting rows, or use the `smart_report_clone_preset` MCP tool.

### Related

- [List report presets](/smart-reports/list-report-presets)
- [Retrieve configuration input schema](/smart-reports/retrieve-configuration-input-schema)
- [Smart Reports overview](/smart-reports)
- [Headless API guide](/smart-reports/headless-api-guide)
- [MCP and AI agents](/smart-reports/mcp-and-ai-agents)
- [Smart Reports webhooks](/resources/smart-reports-webhooks)
- [Run a Smart Report](/smart-reports/run-a-smart-report)

Plaintext Markdown Reference

### Endpoint

```
POST https://api.verifik.co/v2/smart-batch-presets/{systemKey}/clone
```

- Path params: `systemKey`
