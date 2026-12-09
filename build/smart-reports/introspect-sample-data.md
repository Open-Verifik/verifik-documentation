# Introspect sample data

> Inspect sample verification JSON to discover field paths, shapes, and recommended ReportSection configurations

> Canonical docs: https://docs.verifik.co/smart-reports/introspect-sample-data/
Inspect a `sampleData` verification payload and receive a structured map of field paths, value shapes, recommended `sectionType` choices, alternative section types, suggested table columns, and binding suggestions.

In headless report authoring and AI agent pipelines, call this endpoint right after fetching a payload from [Retrieve a simulated response](/smart-reports/retrieve-simulated-response) or capturing a `SmartBatch` row. Instead of guessing `dataPath` strings or writing brittle JSON traversal logic, your UI or agent can use the introspected `nodes` and `batch` metadata to build valid `sections` directly or enrich `prompt` context for [Generate template layout](/smart-reports/generate-template-layout). The walker inspects up to depth `5` and up to `600` nodes.

### Endpoint

```
POST https://api.verifik.co/v2/smart-report-templates/introspect
```

The Smart-Agent proxy (`https://ai.verifik.co`) exposes the same `/v2/...` paths and requires your own `Authorization: Bearer ` header.

### Headers

| Name          | Value                    |
| ------------- | ------------------------ |
| Content-Type  | `application/json`       |
| Accept        | `application/json`       |
| Authorization | `Bearer `   |

### Body

| Name         | Type   | Required | Description                                                                                                                   |
| ------------ | ------ | -------- | ----------------------------------------------------------------------------------------------------------------------------- |
| `sampleData` | object | Yes      | Sample verification payload with optional `batchName` (string), `rowIndex` (number), `inputData` (object), and `results` (object). |

### Request

#### Node.js

```javascript
const fetch = require("node-fetch");

async function run() {
  const res = await fetch(
    "https://api.verifik.co/v2/smart-report-templates/introspect",
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
        Authorization: `Bearer ${process.env.VERIFIK_JWT}`,
      },
      body: JSON.stringify({
        sampleData: {
          batchName: "Driver Onboarding",
          rowIndex: 0,
          inputData: {
            documentType: "CC",
            documentNumber: "1020304050",
          },
          results: {
            identity: {
              fullName: "Mateo Rojas",
              status: "active",
            },
            fines: [
              { code: "C02", amount: 580000, status: "pending" },
            ],
          },
        },
      }),
    }
  );

  console.log(await res.json());
}

run();
```

#### PHP

```php
<?php
$payload = [
    "sampleData" => [
        "batchName" => "Driver Onboarding",
        "rowIndex" => 0,
        "inputData" => [
            "documentType" => "CC",
            "documentNumber" => "1020304050",
        ],
        "results" => [
            "identity" => [
                "fullName" => "Mateo Rojas",
                "status" => "active",
            ],
            "fines" => [
                ["code" => "C02", "amount" => 580000, "status" => "pending"],
            ],
        ],
    ],
];

$ch = curl_init("https://api.verifik.co/v2/smart-report-templates/introspect");
curl_setopt($ch, CURLOPT_POST, true);
curl_setopt($ch, CURLOPT_HTTPHEADER, [
    "Content-Type: application/json",
    "Accept: application/json",
    "Authorization: Bearer " . getenv("VERIFIK_JWT"),
]);
curl_setopt($ch, CURLOPT_POSTFIELDS, json_encode($payload));
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);

echo curl_exec($ch);
curl_close($ch);
```

#### Python

```python
import os
import requests

url = "https://api.verifik.co/v2/smart-report-templates/introspect"
headers = {
    "Content-Type": "application/json",
    "Accept": "application/json",
    "Authorization": f"Bearer {os.getenv('VERIFIK_JWT')}",
}
payload = {
    "sampleData": {
        "batchName": "Driver Onboarding",
        "rowIndex": 0,
        "inputData": {
            "documentType": "CC",
            "documentNumber": "1020304050",
        },
        "results": {
            "identity": {
                "fullName": "Mateo Rojas",
                "status": "active",
            },
            "fines": [
                {"code": "C02", "amount": 580000, "status": "pending"},
            ],
        },
    }
}

r = requests.post(url, json=payload, headers=headers)
print(r.json())
```

#### Go

```go
package main

import (
	"bytes"
	"encoding/json"
	"fmt"
	"net/http"
	"os"
)

func main() {
	body, _ := json.Marshal(map[string]interface{}{
		"sampleData": map[string]interface{}{
			"batchName": "Driver Onboarding",
			"rowIndex":  0,
			"inputData": map[string]interface{}{
				"documentType":   "CC",
				"documentNumber": "1020304050",
			},
			"results": map[string]interface{}{
				"identity": map[string]interface{}{
					"fullName": "Mateo Rojas",
					"status":   "active",
				},
				"fines": []map[string]interface{}{
					{"code": "C02", "amount": 580000, "status": "pending"},
				},
			},
		},
	})

	req, _ := http.NewRequest("POST", "https://api.verifik.co/v2/smart-report-templates/introspect", bytes.NewReader(body))
	req.Header.Set("Content-Type", "application/json")
	req.Header.Set("Accept", "application/json")
	req.Header.Set("Authorization", "Bearer "+os.Getenv("VERIFIK_JWT"))

	resp, err := http.DefaultClient.Do(req)
	if err != nil {
		panic(err)
	}
	defer resp.Body.Close()

	var out map[string]interface{}
	json.NewDecoder(resp.Body).Decode(&out)
	fmt.Println(out)
}
```

#### cURL

```bash
curl -X POST "https://api.verifik.co/v2/smart-report-templates/introspect" \
  -H "Content-Type: application/json" \
  -H "Accept: application/json" \
  -H "Authorization: Bearer $VERIFIK_JWT" \
  -d '{
    "sampleData": {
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
          { "code": "C02", "amount": 580000, "status": "pending" }
        ]
      }
    }
  }'
```

### Response

#### 200

```json
{
  "data": {
    "nodes": [
      {
        "path": "results.identity",
        "shape": "object",
        "sectionType": "keyValueGrid",
        "alternatives": ["card", "table"],
        "columns": [
          { "key": "fullName", "label": "Full Name" },
          { "key": "status", "label": "Status" }
        ],
        "suggestion": {
          "type": "keyValueGrid",
          "dataPath": "results.identity"
        }
      },
      {
        "path": "results.fines",
        "shape": "array",
        "sectionType": "dataTable",
        "alternatives": ["repeater", "table"],
        "columns": [
          { "key": "code", "label": "Code" },
          { "key": "amount", "label": "Amount" },
          { "key": "status", "label": "Status" }
        ],
        "suggestion": {
          "type": "dataTable",
          "dataPath": "results.fines"
        }
      }
    ],
    "batch": [
      {
        "path": "inputData",
        "shape": "object",
        "sectionType": "keyValueGrid"
      }
    ],
    "count": 2,
    "truncated": false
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
  "message": "\"sampleData\" is required",
  "code": "MissingParameter"
}
```

### Notes

- Traversal stops at depth `5` and caps at `600` nodes. When a very large payload hits the limit, `truncated` is `true`.
- This endpoint is read-only and stateless; it does not save a template or spend verification credits.

### Related

- [Smart Reports Overview](/smart-reports)
- [Headless API Guide](/smart-reports/headless-api-guide)
- [MCP & AI Agents](/smart-reports/mcp-and-ai-agents)
- [Smart Reports Webhooks](/resources/smart-reports-webhooks)
- [Retrieve a simulated response](/smart-reports/retrieve-simulated-response)
- [Generate template layout](/smart-reports/generate-template-layout)
- [Create a report template](/smart-reports/create-a-report-template)
