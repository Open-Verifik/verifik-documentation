# Retrieve configuration input schema

> Inspect required fields, optional fields, JSON Schema, template ID, and example input for a Batch Configuration

> Canonical docs: https://docs.verifik.co/smart-reports/retrieve-configuration-input-schema/
Resolve the exact input contract for a saved `BatchConfiguration` before submitting rows. This endpoint returns `preferredReportTemplate` (falling back to the latest active `SmartReportTemplate` linked to the configuration), `webhookUrl`, `stepCount`, `estimatedCreditsPerRow`, `requiredFields`, `optionalFields`, a standard `jsonSchema`, and a ready-to-send `exampleInput` payload.

The resolver automatically skips disabled steps, inactive `dependencyGroup` options, internal flags, and fields already supplied through `parameterDefaults` or `visitaFlow` step chaining (`{{results.N.field}}`), while remapping column names according to `inputFieldMapping`. This route is registered before `/{id}` so `/input-schema` resolves directly, and it is also available as the `smart_report_get_input_schema` MCP tool.

### Endpoint

```
GET https://api.verifik.co/v2/batch-configurations/{id}/input-schema
```

Also reachable via the Smart-Agent proxy at `https://ai.verifik.co/v2/batch-configurations/{id}/input-schema` using your own per-client `Authorization: Bearer ` header. Shared x402 execution is blocked with `403 Forbidden`.

### Headers

| Name | Value |
| ---- | ----- |
| Content-Type | `application/json` |
| Authorization | `Bearer ` |

The token must be a **client JWT**. Missing or invalid credentials return `401 Unauthorized`.

### Parameters

| Name | Type | Required | Description |
| ---- | ---- | -------- | ----------- |
| `id` | string | Yes | `BatchConfiguration` ObjectId to inspect. |

### Request

#### Node.js

```javascript
const fetch = require("node-fetch");

async function run() {
    const id = "67d1b4a0e4f5a60718293b12";
    const res = await fetch(`https://api.verifik.co/v2/batch-configurations/${id}/input-schema`, {
        method: "GET",
        headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${process.env.VERIFIK_JWT}`,
        },
    });
    console.log(await res.json());
}

run();
```

#### PHP

```php
<?php
$id = "67d1b4a0e4f5a60718293b12";
$ch = curl_init("https://api.verifik.co/v2/batch-configurations/" . $id . "/input-schema");
curl_setopt($ch, CURLOPT_HTTPHEADER, [
    "Content-Type: application/json",
    "Authorization: Bearer " . getenv("VERIFIK_JWT")
]);
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
$response = curl_exec($ch);
curl_close($ch);
echo $response;
```

#### Python

```python
import os
import requests

config_id = "67d1b4a0e4f5a60718293b12"
url = f"https://api.verifik.co/v2/batch-configurations/{config_id}/input-schema"
headers = {
    "Content-Type": "application/json",
    "Authorization": f"Bearer {os.getenv('VERIFIK_JWT')}",
}

r = requests.get(url, headers=headers)
print(r.json())
```

#### Go

```go
package main

import (
    "encoding/json"
    "fmt"
    "net/http"
    "os"
)

func main() {
    id := "67d1b4a0e4f5a60718293b12"
    req, _ := http.NewRequest("GET", "https://api.verifik.co/v2/batch-configurations/"+id+"/input-schema", nil)
    req.Header.Set("Content-Type", "application/json")
    req.Header.Set("Authorization", "Bearer "+os.Getenv("VERIFIK_JWT"))

    resp, _ := http.DefaultClient.Do(req)
    defer resp.Body.Close()

    var out map[string]interface{}
    json.NewDecoder(resp.Body).Decode(&out)
    fmt.Println(out)
}
```

#### cURL

```bash
curl -sS "https://api.verifik.co/v2/batch-configurations/67d1b4a0e4f5a60718293b12/input-schema" \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $VERIFIK_JWT"
```

### Response

#### 200

```json
{
    "data": {
        "configurationId": "67d1b4a0e4f5a60718293b12",
        "name": "Colombia Citizen Essential",
        "country": "CO",
        "preferredReportTemplate": "67d1b4a1e4f5a60718293b15",
        "webhookUrl": "https://example.com/webhooks/smart-reports",
        "stepCount": 2,
        "estimatedCreditsPerRow": 0.15,
        "requiredFields": [
            {
                "field": "documentType",
                "apiField": "documentType",
                "type": "string",
                "required": true,
                "enum": ["CC", "CE"]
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
                    "enum": ["CC", "CE"]
                },
                "documentNumber": {
                    "type": "string"
                }
            },
            "required": ["documentType", "documentNumber"]
        },
        "exampleInput": {
            "documentType": "CC",
            "documentNumber": "123456789"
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

### Notes

- Inspecting the input schema does not run lookups and does not consume credits.
- If `preferredReportTemplate` is unset on the configuration, the server falls back to the latest active `SmartReportTemplate` linked to `{id}` (or `null` if none exists).
- When `inputFieldMapping` maps an input column to an API parameter, `requiredFields`, `optionalFields`, `jsonSchema`, and `exampleInput` expose the mapped input column name rather than the raw API parameter name.
- Missing or cross-client `{id}` values return `404` (`not_found`), unlike [Retrieve a batch configuration](/smart-reports/retrieve-a-batch-configuration) which returns `200` with `data: null`.
- For AI agents and headless pipelines, this endpoint corresponds to the `smart_report_get_input_schema` MCP tool.

### Related

- [Retrieve a batch configuration](/smart-reports/retrieve-a-batch-configuration)
- [Clone a report preset](/smart-reports/clone-a-report-preset)
- [Smart Reports overview](/smart-reports)
- [Headless API guide](/smart-reports/headless-api-guide)
- [MCP and AI agents](/smart-reports/mcp-and-ai-agents)
- [Smart Reports webhooks](/resources/smart-reports-webhooks)
- [Run a Smart Report](/smart-reports/run-a-smart-report)
