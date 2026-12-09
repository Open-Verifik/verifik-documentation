# List report templates

> List Smart Report templates available to your client account, including custom templates and built-in system starters

> Canonical docs: https://docs.verifik.co/smart-reports/list-report-templates/
List the Smart Report templates available to the authenticated client. By default, this endpoint returns both your client-owned custom templates and Verifik's built-in `"System"` templates so you can discover reusable template IDs (`_id`), inspect layout and theme configurations, and pick a template before triggering `SmartBatch` runs or sample renders.

In headless verification pipelines and AI agent workflows, call this endpoint first to locate an existing template bound to a `batchConfiguration`, filter built-in `"System"` templates by `country`, `category`, or `tier`, or verify whether a custom template is active before cloning or updating it. Listing templates does not render PDFs or spend credits.

### Endpoint

```
GET https://api.verifik.co/v2/smart-report-templates
```

The Smart-Agent proxy (`https://ai.verifik.co`) exposes the same `/v2/...` paths and requires your own `Authorization: Bearer ` header.

Responses populate `batchConfiguration` and `client` and select `+thumbnail.image` so dashboards and headless previews can inspect template thumbnails without an extra request.

### Headers

| Name          | Value                    |
| ------------- | ------------------------ |
| Accept        | `application/json`       |
| Authorization | `Bearer `   |

### Parameters

All query parameters are optional.

| Name                 | Type    | Required | Description                                                                                                                                      |
| -------------------- | ------- | -------- | ------------------------------------------------------------------------------------------------------------------------------------------------ |
| `batchConfiguration` | string  | No       | Filter templates linked to a specific `SmartBatch` configuration ObjectId.                                                                       |
| `type`               | string  | No       | Filter by origin: `"client"` or `"System"`. When omitted, returns your client's own templates alongside built-in `"System"` templates.           |
| `country`            | string  | No       | Country filter. Automatically uppercased on the server (for example `CO`, `MX`, or `COLOMBIA`).                                                  |
| `category`           | string  | No       | Domain category filter: `"citizen"`, `"company"`, or `"vehicle"`.                                                                                |
| `tier`               | string  | No       | Template tier filter: `"essential"` or `"comprehensive"`.                                                                                        |
| `isActive`           | boolean | No       | Filter by active state (`true` or `false`).                                                                                                      |
| `search`             | string  | No       | Case-insensitive regex search against `name` and `systemKey`. When `search` is sent without `type`, it matches across both your templates and `"System"` templates. |
| `page`               | integer | No       | Page number (1-based). Both `page` and `limit` must be provided together to enable pagination in this module.                                    |
| `limit`              | integer | No       | Page size. Must be provided together with `page` to paginate results.                                                                            |
| `sort`               | string  | No       | Sort specification. Defaults to `type: 1, createdAt: -1` (ordering by template type and newest first).                                           |

### Request

#### Node.js

```javascript
const fetch = require("node-fetch");

async function run() {
  const params = new URLSearchParams({
    category: "citizen",
    isActive: "true",
    page: "1",
    limit: "20",
  });

  const res = await fetch(
    `https://api.verifik.co/v2/smart-report-templates?${params.toString()}`,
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
    "category" => "citizen",
    "isActive" => "true",
    "page" => 1,
    "limit" => 20,
]);

$ch = curl_init("https://api.verifik.co/v2/smart-report-templates?" . $query);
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

url = "https://api.verifik.co/v2/smart-report-templates"
headers = {
    "Accept": "application/json",
    "Authorization": f"Bearer {os.getenv('VERIFIK_JWT')}",
}
params = {
    "category": "citizen",
    "isActive": "true",
    "page": 1,
    "limit": 20,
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
	url := "https://api.verifik.co/v2/smart-report-templates?category=citizen&isActive=true&page=1&limit=20"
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
curl -X GET "https://api.verifik.co/v2/smart-report-templates?category=citizen&isActive=true&page=1&limit=20" \
  -H "Accept: application/json" \
  -H "Authorization: Bearer $VERIFIK_JWT"
```

### Response

#### 200

```json
{
  "data": [
    {
      "_id": "67c1f94b2d8a1c0012a4b301",
      "name": "Driver Background Report",
      "description": "Standard onboarding report for Colombia driver checks",
      "client": {
        "_id": "507f1f77bcf86cd799439013",
        "name": "Acme Mobility"
      },
      "batchConfiguration": {
        "_id": "67c1f8102d8a1c0012a4b210",
        "name": "Colombia Driver Onboarding"
      },
      "country": "CO",
      "category": "citizen",
      "isActive": true,
      "pageSize": "A4",
      "orientation": "portrait",
      "pdfEngine": "puppeteer",
      "primaryColor": "#4F46E5",
      "identityColor": "#000000",
      "pageBackgroundColor": "#ffffff",
      "reportTheme": "light_cards",
      "thumbnail": {
        "image": "data:image/png;base64,iVBORw0KGgo..."
      },
      "createdAt": "2026-09-10T03:32:00.000Z",
      "updatedAt": "2026-09-10T03:35:12.000Z"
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

#### 409

```json
{
  "message": "\"category\" must be one of [citizen, company, vehicle]",
  "code": "MissingParameter"
}
```

### Notes

- Both `page` and `limit` must be supplied together to paginate results. Sending only one parameter without the other does not trigger pagination.
- Built-in `"System"` templates returned in the list are read-only. Attempting to modify or delete them returns `403` (`system_template_readonly`). To customize a starter, pass its layout into [Create a report template](/smart-reports/create-a-report-template).
- Use [List theme starters](/smart-reports/list-theme-starters) when you want clean starter blueprints grouped by `reportTheme`.

### Related

- [Smart Reports Overview](/smart-reports)
- [Headless API Guide](/smart-reports/headless-api-guide)
- [MCP & AI Agents](/smart-reports/mcp-and-ai-agents)
- [Smart Reports Webhooks](/resources/smart-reports-webhooks)
- [Create a report template](/smart-reports/create-a-report-template)
- [Retrieve a report template](/smart-reports/retrieve-a-report-template)
- [List theme starters](/smart-reports/list-theme-starters)
