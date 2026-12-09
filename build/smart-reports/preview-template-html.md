# Preview template HTML

> Render a Smart Report template to HTML in memory without saving to the database or launching Chromium

> Canonical docs: https://docs.verifik.co/smart-reports/preview-template-html/
Render any Smart Report template definition into a standalone HTML document completely in memory. No database record is created or updated, and Chromium is not launched during preview rendering, keeping response times fast for interactive template editors, CI verification checks, and AI design loops.

In headless and AI pipelines, use this endpoint to iterate on `sections`, `reportTheme`, margins, and verification score settings (`score`, `scoreProfile`, `scoreScale`) before persisting the template with [Create a report template](/smart-reports/create-a-report-template) or [Update a report template](/smart-reports/update-a-report-template). If you render a themed or scored template without providing `steps` or `results` inside `sampleData`, the renderer automatically injects synthetic driver sample data so your preview stays complete.

### Endpoint

```
POST https://api.verifik.co/v2/smart-report-templates/preview-html
```

The Smart-Agent proxy (`https://ai.verifik.co`) exposes the same `/v2/...` paths and requires your own `Authorization: Bearer ` header.

### Headers

| Name          | Value                    |
| ------------- | ------------------------ |
| Content-Type  | `application/json`       |
| Accept        | `application/json`       |
| Authorization | `Bearer `   |

### Body

This endpoint accepts preview/scoring helpers plus all public template design fields (`sections`, `reportTheme`, `sampleData`, `margins`, `pageSize`, `orientation`, `pdfEngine`, `primaryColor`, `identityColor`, `pageBackgroundColor`, `logo`, `header`, `footer`, `legend`, `termsAndConditions`, `watermark`, `showPageNumbers`, `customFonts`, etc.).

| Name            | Type            | Required | Description                                                                                                                                    |
| --------------- | --------------- | -------- | ---------------------------------------------------------------------------------------------------------------------------------------------- |
| `name`          | string          | No       | Optional report title shown in the preview header/metadata.                                                                                    |
| `preview`       | boolean         | No       | Preview mode toggle. Defaults to `true`.                                                                                                       |
| `score`         | boolean         | No       | Enable verification score computation and include `verificationScore` in the response.                                                         |
| `scoreProfile`  | string          | No       | Score profile ID from [List score profiles](/smart-reports/list-score-profiles). Maximum `64` characters.                                      |
| `scoreScale`    | string          | No       | Score display scale: `"unit"` or `"percent"`. Top-level preview helper; save under `reportTheme.scoreScale` when persisting.                   |
| `themeTokens`   | object          | No       | Custom theme token overrides. Top-level preview helper; save under `reportTheme.tokens` when persisting.                                       |
| `scoreSettings` | object          | No       | Score presentation settings. Top-level preview helper; save under `reportTheme` (`scoreEnabled`, `scoreProfile`) when persisting.              |
| `sections`      | object[]        | No       | Array of `ReportSection` blocks to render.                                                                                                     |
| `reportTheme`   | string / object | No       | Theme preset ID (`"premium_dark"`, `"light_cards"`, `"editorial"`, `"dashboard"`) or full `reportTheme` configuration object.                  |
| `sampleData`    | object          | No       | Verification sample payload (`inputData`, `results`, `batchName`, `rowIndex`). If omitted on themed/scored previews, a synthetic driver sample is injected. |
| `pageSize`      | string          | No       | `"A4"`, `"Letter"`, or `"Legal"`. Defaults to `"A4"`.                                                                                          |
| `orientation`   | string          | No       | `"portrait"` or `"landscape"`. Defaults to `"portrait"`.                                                                                       |
| `margins`       | object          | No       | Margin object `` `{ "top": 40, "right": 40, "bottom": 40, "left": 40 }` ``.                                                                   |

### Request

#### Node.js

```javascript
const fetch = require("node-fetch");

async function run() {
  const res = await fetch(
    "https://api.verifik.co/v2/smart-report-templates/preview-html",
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
        Authorization: `Bearer ${process.env.VERIFIK_JWT}`,
      },
      body: JSON.stringify({
        name: "Driver Background Preview",
        preview: true,
        score: true,
        scoreProfile: "cabify_driver",
        scoreScale: "percent",
        pageSize: "A4",
        orientation: "portrait",
        margins: { top: 40, right: 40, bottom: 40, left: 40 },
        reportTheme: "light_cards",
        sections: [
          {
            id: "sec-score",
            type: "scoreGauge",
            order: 0,
            label: "Overall Score",
          },
          {
            id: "sec-breakdown",
            type: "categoryBreakdown",
            order: 1,
            label: "Category Breakdown",
          },
        ],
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
    "name" => "Driver Background Preview",
    "preview" => true,
    "score" => true,
    "scoreProfile" => "cabify_driver",
    "scoreScale" => "percent",
    "pageSize" => "A4",
    "orientation" => "portrait",
    "margins" => ["top" => 40, "right" => 40, "bottom" => 40, "left" => 40],
    "reportTheme" => "light_cards",
    "sections" => [
        ["id" => "sec-score", "type" => "scoreGauge", "order" => 0, "label" => "Overall Score"],
        ["id" => "sec-breakdown", "type" => "categoryBreakdown", "order" => 1, "label" => "Category Breakdown"],
    ],
];

$ch = curl_init("https://api.verifik.co/v2/smart-report-templates/preview-html");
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

url = "https://api.verifik.co/v2/smart-report-templates/preview-html"
headers = {
    "Content-Type": "application/json",
    "Accept": "application/json",
    "Authorization": f"Bearer {os.getenv('VERIFIK_JWT')}",
}
payload = {
    "name": "Driver Background Preview",
    "preview": True,
    "score": True,
    "scoreProfile": "cabify_driver",
    "scoreScale": "percent",
    "pageSize": "A4",
    "orientation": "portrait",
    "margins": {"top": 40, "right": 40, "bottom": 40, "left": 40},
    "reportTheme": "light_cards",
    "sections": [
        {"id": "sec-score", "type": "scoreGauge", "order": 0, "label": "Overall Score"},
        {"id": "sec-breakdown", "type": "categoryBreakdown", "order": 1, "label": "Category Breakdown"},
    ],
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
		"name":         "Driver Background Preview",
		"preview":      true,
		"score":        true,
		"scoreProfile": "cabify_driver",
		"scoreScale":   "percent",
		"pageSize":     "A4",
		"orientation":  "portrait",
		"margins":      map[string]int{"top": 40, "right": 40, "bottom": 40, "left": 40},
		"reportTheme":  "light_cards",
		"sections": []map[string]interface{}{
			{"id": "sec-score", "type": "scoreGauge", "order": 0, "label": "Overall Score"},
			{"id": "sec-breakdown", "type": "categoryBreakdown", "order": 1, "label": "Category Breakdown"},
		},
	})

	req, _ := http.NewRequest("POST", "https://api.verifik.co/v2/smart-report-templates/preview-html", bytes.NewReader(body))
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
curl -X POST "https://api.verifik.co/v2/smart-report-templates/preview-html" \
  -H "Content-Type: application/json" \
  -H "Accept: application/json" \
  -H "Authorization: Bearer $VERIFIK_JWT" \
  -d '{
    "name": "Driver Background Preview",
    "preview": true,
    "score": true,
    "scoreProfile": "cabify_driver",
    "scoreScale": "percent",
    "pageSize": "A4",
    "orientation": "portrait",
    "margins": { "top": 40, "right": 40, "bottom": 40, "left": 40 },
    "reportTheme": "light_cards",
    "sections": [
      { "id": "sec-score", "type": "scoreGauge", "order": 0, "label": "Overall Score" },
      { "id": "sec-breakdown", "type": "categoryBreakdown", "order": 1, "label": "Category Breakdown" }
    ]
  }'
```

### Response

#### 200

```json
{
  "data": {
    "html": "<!DOCTYPE html><html><head><meta charset=\"utf-8\" />...</head><body>...</body></html>",
    "verificationScore": {
      "profile": "cabify_driver",
      "scale": "percent",
      "score": 92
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

#### 409 (unknown_score_profile)

```json
{
  "message": "unknown_score_profile",
  "code": "Conflict"
}
```

#### 409 (MissingParameter)

```json
{
  "message": "\"pageSize\" must be one of [A4, Letter, Legal]",
  "code": "MissingParameter"
}
```

### Notes

- `verificationScore` is included in `data` only when verification scoring is active (`score: true` or enabled in `reportTheme`).
- Because this endpoint renders purely in memory with no database write or Chromium launch, it is ideal for rapid layout iteration before calling [Download template sample](/smart-reports/download-template-sample) for final PDF pagination inspection.
- When persisting a previewed design via [Create a report template](/smart-reports/create-a-report-template) or [Update a report template](/smart-reports/update-a-report-template), place top-level preview helpers (`scoreScale`, `themeTokens`, `scoreSettings`) inside `reportTheme` (`reportTheme.scoreScale`, `reportTheme.tokens`, `reportTheme.scoreEnabled`/`reportTheme.scoreProfile`).

### Related

- [Smart Reports Overview](/smart-reports)
- [Headless API Guide](/smart-reports/headless-api-guide)
- [MCP & AI Agents](/smart-reports/mcp-and-ai-agents)
- [Smart Reports Webhooks](/resources/smart-reports-webhooks)
- [List score profiles](/smart-reports/list-score-profiles)
- [Generate template layout](/smart-reports/generate-template-layout)
- [Download template sample](/smart-reports/download-template-sample)
- [Create a report template](/smart-reports/create-a-report-template)
