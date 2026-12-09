# List simulated responses

> List catalog endpoints that have prepared sandbox simulated responses for Smart Report template design

> Canonical docs: https://docs.verifik.co/smart-reports/list-simulated-responses/
List Verifik catalog endpoints that have prebuilt sandbox simulated responses in the template-design inventory. Filter by `country` or search query (`q`) to discover endpoint `code` identifiers and expected `inputs`.

In headless report builders and AI agent pipelines, use this catalog discovery endpoint to select realistic mock datasets without running live billable queries or handling production PII. Pass any returned `code` to [Retrieve a simulated response](/smart-reports/retrieve-simulated-response) to obtain sample payloads for [Introspect sample data](/smart-reports/introspect-sample-data), [Generate template layout](/smart-reports/generate-template-layout), or [Preview template HTML](/smart-reports/preview-template-html).

### Endpoint

```
GET https://api.verifik.co/v2/smart-report-templates/simulated-responses
```

The Smart-Agent proxy (`https://ai.verifik.co`) exposes the same `/v2/...` paths and requires your own `Authorization: Bearer ` header.

### Headers

| Name          | Value                    |
| ------------- | ------------------------ |
| Accept        | `application/json`       |
| Authorization | `Bearer `   |

### Parameters

| Name      | Type   | Required | Description                                                |
| --------- | ------ | -------- | ---------------------------------------------------------- |
| `country` | string | No       | Filter simulated endpoints by country.                     |
| `q`       | string | No       | Search string to filter endpoints by name, code, or metadata. |

### Request

#### Node.js

```javascript
const fetch = require("node-fetch");

async function run() {
  const params = new URLSearchParams({
    country: "Colombia",
    q: "cedula",
  });

  const res = await fetch(
    `https://api.verifik.co/v2/smart-report-templates/simulated-responses?${params.toString()}`,
    {
      method: "GET",
      headers: {
        Accept: "application/json",
        Authorization: `Bearer ${process.env.VERIFIK_JWT}`,
      },
    }
  );

  console.log(await res.json());
}

run();
```

#### PHP

```php
<?php
$query = http_build_query([
    "country" => "Colombia",
    "q" => "cedula",
]);

$ch = curl_init("https://api.verifik.co/v2/smart-report-templates/simulated-responses?" . $query);
curl_setopt($ch, CURLOPT_HTTPHEADER, [
    "Accept: application/json",
    "Authorization: Bearer " . getenv("VERIFIK_JWT"),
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

url = "https://api.verifik.co/v2/smart-report-templates/simulated-responses"
headers = {
    "Accept": "application/json",
    "Authorization": f"Bearer {os.getenv('VERIFIK_JWT')}",
}
params = {
    "country": "Colombia",
    "q": "cedula",
}

r = requests.get(url, headers=headers, params=params)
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
	url := "https://api.verifik.co/v2/smart-report-templates/simulated-responses?country=Colombia&q=cedula"
	req, _ := http.NewRequest("GET", url, nil)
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
curl -X GET "https://api.verifik.co/v2/smart-report-templates/simulated-responses?country=Colombia&q=cedula" \
  -H "Accept: application/json" \
  -H "Authorization: Bearer $VERIFIK_JWT"
```

### Response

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
        "inputs": ["documentType", "documentNumber"],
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
