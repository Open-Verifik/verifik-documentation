# Send template sample

> Render a sample Smart Report PDF and email it to one or more recipients for stakeholder review

> Canonical docs: https://docs.verifik.co/smart-reports/send-template-sample/
Render a saved Smart Report template (`{id}`) with `sampleData` and email the resulting PDF directly to one or more `recipients`. Optionally supply `printHtml` to bypass HTML generation or `pdfBase64` to attach a pre-rendered PDF buffer.

In headless CI/CD pipelines, template approval workflows, and AI agent automations, use this endpoint to distribute formatted report previews to compliance reviewers or product stakeholders without standing up your own email infrastructure. JSON request bodies up to `64MB` are accepted to accommodate embedded fonts, logos, pre-rendered HTML, or base64 PDFs.

### Endpoint

```
POST https://api.verifik.co/v2/smart-report-templates/{id}/send-sample
```

The Smart-Agent proxy (`https://ai.verifik.co`) exposes the same `/v2/...` paths and requires your own `Authorization: Bearer ` header.

### Headers

| Name          | Value                    |
| ------------- | ------------------------ |
| Content-Type  | `application/json`       |
| Accept        | `application/json`       |
| Authorization | `Bearer `   |

### Parameters

| Name | Type   | Required | Description                        |
| ---- | ------ | -------- | ---------------------------------- |
| `id` | string | Yes      | Smart Report template ObjectId.    |

### Body

Supports JSON payloads up to `64MB`.

| Name         | Type     | Required | Description                                                                                                                   |
| ------------ | -------- | -------- | ----------------------------------------------------------------------------------------------------------------------------- |
| `recipients` | string[] | Yes      | Array of valid recipient email addresses (minimum `1`).                                                                       |
| `sampleData` | object   | Yes      | Sample payload containing `inputData`, `results`, `batchName`, and `rowIndex`.                                                |
| `subject`    | string   | No       | Custom email subject line. Defaults to `` `Sample Report: <name>` `` using the template's `name`.                             |
| `language`   | string   | No       | Email copy language: `"en"` or `"es"`. Defaults to `"es"`.                                                                    |
| `printHtml`  | string   | No       | Optional pre-rendered HTML document to convert to PDF instead of rendering from template `sections`.                          |
| `pdfBase64`  | string   | No       | Optional base64-encoded PDF attachment to send directly without server-side PDF generation.                                   |

### Request

#### Node.js

```javascript
const fetch = require("node-fetch");

async function run() {
  const id = "67c1f94b2d8a1c0012a4b301";
  const res = await fetch(
    `https://api.verifik.co/v2/smart-report-templates/${id}/send-sample`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
        Authorization: `Bearer ${process.env.VERIFIK_JWT}`,
      },
      body: JSON.stringify({
        recipients: ["compliance@acme.example"],
        subject: "Sample Report: Colombia Driver Onboarding",
        language: "en",
        sampleData: {
          batchName: "Driver Onboarding Sample",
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
$id = "67c1f94b2d8a1c0012a4b301";
$payload = [
    "recipients" => ["compliance@acme.example"],
    "subject" => "Sample Report: Colombia Driver Onboarding",
    "language" => "en",
    "sampleData" => [
        "batchName" => "Driver Onboarding Sample",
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
        ],
    ],
];

$ch = curl_init("https://api.verifik.co/v2/smart-report-templates/" . $id . "/send-sample");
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

template_id = "67c1f94b2d8a1c0012a4b301"
url = f"https://api.verifik.co/v2/smart-report-templates/{template_id}/send-sample"
headers = {
    "Content-Type": "application/json",
    "Accept": "application/json",
    "Authorization": f"Bearer {os.getenv('VERIFIK_JWT')}",
}
payload = {
    "recipients": ["compliance@acme.example"],
    "subject": "Sample Report: Colombia Driver Onboarding",
    "language": "en",
    "sampleData": {
        "batchName": "Driver Onboarding Sample",
        "rowIndex": 0,
        "inputData": {
            "documentType": "CC",
            "documentNumber": "1020304050",
        },
        "results": {
            "identity": {
                "fullName": "Mateo Rojas",
                "status": "active",
            }
        },
    },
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
	id := "67c1f94b2d8a1c0012a4b301"
	body, _ := json.Marshal(map[string]interface{}{
		"recipients": []string{"compliance@acme.example"},
		"subject":    "Sample Report: Colombia Driver Onboarding",
		"language":   "en",
		"sampleData": map[string]interface{}{
			"batchName": "Driver Onboarding Sample",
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
			},
		},
	})

	req, _ := http.NewRequest("POST", "https://api.verifik.co/v2/smart-report-templates/"+id+"/send-sample", bytes.NewReader(body))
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
curl -X POST "https://api.verifik.co/v2/smart-report-templates/67c1f94b2d8a1c0012a4b301/send-sample" \
  -H "Content-Type: application/json" \
  -H "Accept: application/json" \
  -H "Authorization: Bearer $VERIFIK_JWT" \
  -d '{
    "recipients": ["compliance@acme.example"],
    "subject": "Sample Report: Colombia Driver Onboarding",
    "language": "en",
    "sampleData": {
      "batchName": "Driver Onboarding Sample",
      "rowIndex": 0,
      "inputData": {
        "documentType": "CC",
        "documentNumber": "1020304050"
      },
      "results": {
        "identity": {
          "fullName": "Mateo Rojas",
          "status": "active"
        }
      }
    }
  }'
```

### Response

#### 200

```json
{
  "success": true,
  "message": "Sample email sent successfully",
  "recipients": ["compliance@acme.example"],
  "messageId": "<a1b2c3d4-5678-90ef-1234-567890abcdef@verifik.co>",
  "delivery": {
    "sentAt": "2026-09-10T04:15:22.000Z",
    "recipients": ["compliance@acme.example"],
    "subject": "Sample Report: Colombia Driver Onboarding",
    "status": "sent",
    "messageId": "<a1b2c3d4-5678-90ef-1234-567890abcdef@verifik.co>",
    "errorMessage": null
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

#### 404

```json
{
  "message": "Template not found",
  "code": "template_not_found"
}
```

#### 409

```json
{
  "message": "\"recipients\" must contain at least 1 items",
  "code": "MissingParameter"
}
```

### Notes

- Unlike other template endpoints that wrap payloads in `{ "data": ... }`, `send-sample` returns top-level `success`, `message`, `recipients`, `messageId`, and `delivery` fields.
- If `language` is omitted, the email defaults to `"es"`. Pass `"en"` for English stakeholder notifications.
- To save the rendered PDF locally instead of emailing it, use [Download template sample](/smart-reports/download-template-sample).

### Related

- [Smart Reports Overview](/smart-reports)
- [Headless API Guide](/smart-reports/headless-api-guide)
- [MCP & AI Agents](/smart-reports/mcp-and-ai-agents)
- [Smart Reports Webhooks](/resources/smart-reports-webhooks)
- [Download template sample](/smart-reports/download-template-sample)
- [Preview template HTML](/smart-reports/preview-template-html)
- [Retrieve a report template](/smart-reports/retrieve-a-report-template)
