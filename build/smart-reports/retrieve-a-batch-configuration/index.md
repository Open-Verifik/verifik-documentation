# Retrieve a batch configuration

> Retrieve a single Batch Configuration by ID on your client account
> Canonical docs: https://docs.verifik.co/smart-reports/retrieve-a-batch-configuration/

### Endpoint

**GET** `https://api.verifik.co/v2/batch-configurations/{id}`

Also reachable via the Smart-Agent proxy at https://ai.verifik.co/v2/batch-configurations/{id} using your own per-client Authorization: Bearer  header. Shared x402 execution is blocked with 403 Forbidden.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer ` | Yes |

### Path Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `id` | `string` | Yes | — | BatchConfiguration ObjectId from create, clone, or list. |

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
    "updatedAt": "2026-10-15T14:20:00.000Z"
  }
}
```

#### 200 not found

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
  "message": "Access forbidden",
  "code": "Forbidden"
}
```

Retrieve a single `BatchConfiguration` by its ObjectId (`{id}`). The lookup is scoped to the authenticated client JWT and returns populated `steps.appFeature` details enriched with your account's `ClientFeature` prices.

If no matching configuration exists or the ID belongs to another client account, the endpoint returns HTTP `200` with `data: null`. Reading a configuration does not run lookups and does not consume credits.

### Notes

- If `{id}` does not exist or belongs to another client account, this endpoint returns HTTP `200` with `{ "data": null }`.
- Check `data !== null` in your integration before reading properties from `data`.
- To inspect resolved required/optional inputs and an `exampleInput` payload for a configuration, call [Retrieve configuration input schema](/smart-reports/retrieve-configuration-input-schema).

### Related

- [Retrieve configuration input schema](/smart-reports/retrieve-configuration-input-schema)
- [Update a batch configuration](/smart-reports/update-a-batch-configuration)
- [Delete a batch configuration](/smart-reports/delete-a-batch-configuration)
- [Smart Reports overview](/smart-reports)
- [Headless API guide](/smart-reports/headless-api-guide)
- [MCP and AI agents](/smart-reports/mcp-and-ai-agents)
- [Smart Reports webhooks](/resources/smart-reports-webhooks)
- [Run a Smart Report](/smart-reports/run-a-smart-report)

Plaintext Markdown Reference

### Endpoint

```
GET https://api.verifik.co/v2/batch-configurations/{id}
```

- Path params: `id`
