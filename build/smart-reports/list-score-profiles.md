# List score profiles

> List available verification score profiles for Smart Report templates and previews

> Canonical docs: https://docs.verifik.co/smart-reports/list-score-profiles/
List all supported verification score profiles that can be attached to a Smart Report template (`reportTheme.scoreProfile`) or passed to [Preview template HTML](/smart-reports/preview-template-html) (`scoreProfile`).

In headless configuration UIs and AI agent workflows, query this endpoint before enabling scoring so your application validates `scoreProfile` identifiers dynamically and avoids `409` (`unknown_score_profile`) errors during HTML preview or report rendering. Available profiles cover driver, identity, business, fleet, vehicle, lending, healthcare, and biometric workflows:

- `cabify_driver`
- `kyc`
- `kyb`
- `fleet`
- `vehicle_purchase`
- `identity_lookup`
- `background_check`
- `lending`
- `healthcare_professional`
- `biometrics`

### Endpoint

```
GET https://api.verifik.co/v2/smart-report-templates/score-profiles
```

The Smart-Agent proxy (`https://ai.verifik.co`) exposes the same `/v2/...` paths and requires your own `Authorization: Bearer ` header.

### Headers

| Name          | Value                    |
| ------------- | ------------------------ |
| Accept        | `application/json`       |
| Authorization | `Bearer `   |

### Parameters

No query or path parameters are required.

### Request

#### Node.js

```javascript
const fetch = require("node-fetch");

async function run() {
  const res = await fetch(
    "https://api.verifik.co/v2/smart-report-templates/score-profiles",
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
$ch = curl_init("https://api.verifik.co/v2/smart-report-templates/score-profiles");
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

url = "https://api.verifik.co/v2/smart-report-templates/score-profiles"
headers = {
    "Accept": "application/json",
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
	req, _ := http.NewRequest("GET", "https://api.verifik.co/v2/smart-report-templates/score-profiles", nil)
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
curl -X GET "https://api.verifik.co/v2/smart-report-templates/score-profiles" \
  -H "Accept: application/json" \
  -H "Authorization: Bearer $VERIFIK_JWT"
```

### Response

#### 200

```json
{
  "data": [
    { "id": "cabify_driver", "name": "Cabify Driver" },
    { "id": "kyc", "name": "KYC" },
    { "id": "kyb", "name": "KYB" },
    { "id": "fleet", "name": "Fleet" },
    { "id": "vehicle_purchase", "name": "Vehicle Purchase" },
    { "id": "identity_lookup", "name": "Identity Lookup" },
    { "id": "background_check", "name": "Background Check" },
    { "id": "lending", "name": "Lending" },
    { "id": "healthcare_professional", "name": "Healthcare Professional" },
    { "id": "biometrics", "name": "Biometrics" }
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

### Notes

- Use the returned `id` value in `reportTheme.scoreProfile` when creating or updating a template, or as `scoreProfile` on [Preview template HTML](/smart-reports/preview-template-html).
- Sending an unrecognized `scoreProfile` to `POST /v2/smart-report-templates/preview-html` returns `409` (`unknown_score_profile`).

### Related

- [Smart Reports Overview](/smart-reports)
- [Headless API Guide](/smart-reports/headless-api-guide)
- [MCP & AI Agents](/smart-reports/mcp-and-ai-agents)
- [Smart Reports Webhooks](/resources/smart-reports-webhooks)
- [Preview template HTML](/smart-reports/preview-template-html)
- [List theme starters](/smart-reports/list-theme-starters)
- [Create a report template](/smart-reports/create-a-report-template)
