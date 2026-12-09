# Download Smart Report PDF

> Download the rendered binary PDF stream for a SmartReport row.

> Canonical docs: https://docs.verifik.co/smart-reports/download-smart-report-pdf/
Download the rendered PDF file for a `SmartReport` as a binary stream (`Content-Type: application/pdf`). Use this endpoint whenever your backend, portal, or integration needs raw PDF bytes rather than the base64 JSON envelope returned by [Generate Smart Report PDF](/smart-reports/generate-smart-report-pdf).

The optional `rowIndex` query parameter selects which row in the linked `SmartBatch` to render or download. If `rowIndex` is omitted, the endpoint falls back to `dataSnapshot.rowIndex` on the `SmartReport`, and then to `0`.

### Endpoint

```
GET https://api.verifik.co/v2/smart-reports/{id}/download
```

This endpoint is also reachable through the Smart-Agent proxy at `https://ai.verifik.co/v2/smart-reports/{id}/download` using your own per-client `Authorization: Bearer `. Shared x402 execution is blocked with `403 Forbidden`.

### Headers

| Name            | Value                  | Description                                            |
| --------------- | ---------------------- | ------------------------------------------------------ |
| `Accept`        | `application/pdf`      | Binary PDF response stream.                            |
| `Authorization` | `Bearer ` | Client-scoped JWT (`authUser.clientId`).               |

### Parameters

| Name       | Location | Type   | Required | Description |
| ---------- | -------- | ------ | -------- | ----------- |
| `id`       | path     | string | **Yes**  | `SmartReport` ObjectId. |
| `rowIndex` | query    | number | No       | Zero-based row index to download. Falls back to `dataSnapshot.rowIndex`, then `0`. |

### Request

Because this endpoint streams raw binary PDF bytes rather than JSON, configure your HTTP client to read binary buffers rather than parsing JSON.

#### Node.js

```javascript
import fs from "fs";
import axios from "axios";

const run = async () => {
  const id = "6801a2b3c4d5e6f7a8b9c0d1";
  const response = await axios.get(`https://api.verifik.co/v2/smart-reports/${id}/download`, {
    params: { rowIndex: 0 },
    responseType: "arraybuffer",
    headers: {
      Accept: "application/pdf",
      Authorization: `Bearer ${process.env.VERIFIK_JWT}`,
    },
  });

  fs.writeFileSync("report.pdf", Buffer.from(response.data));
  console.log(`Saved report.pdf (${response.data.byteLength} bytes)`);
};

run();
```

#### PHP

```php
<?php
$id = "6801a2b3c4d5e6f7a8b9c0d1";
$ch = curl_init("https://api.verifik.co/v2/smart-reports/" . $id . "/download?rowIndex=0");
curl_setopt($ch, CURLOPT_HTTPHEADER, [
    "Accept: application/pdf",
    "Authorization: Bearer " . getenv("VERIFIK_JWT"),
]);
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);

$pdfBytes = curl_exec($ch);
$httpCode = curl_getinfo($ch, CURLINFO_HTTP_CODE);
curl_close($ch);

if ($httpCode === 200) {
    file_put_contents("report.pdf", $pdfBytes);
    echo "Saved report.pdf (" . strlen($pdfBytes) . " bytes)\n";
} else {
    echo "Download failed ($httpCode): $pdfBytes\n";
}
```

#### Python

```python
import os
import requests

report_id = "6801a2b3c4d5e6f7a8b9c0d1"
url = f"https://api.verifik.co/v2/smart-reports/{report_id}/download"
headers = {
    "Accept": "application/pdf",
    "Authorization": f"Bearer {os.getenv('VERIFIK_JWT')}",
}
params = {"rowIndex": 0}

resp = requests.get(url, params=params, headers=headers)
resp.raise_for_status()

with open("report.pdf", "wb") as f:
    f.write(resp.content)

print(f"Saved report.pdf ({len(resp.content)} bytes)")
```

#### Go

```go
package main

import (
	"fmt"
	"io"
	"net/http"
	"os"
)

func main() {
	id := "6801a2b3c4d5e6f7a8b9c0d1"
	req, _ := http.NewRequest("GET", "https://api.verifik.co/v2/smart-reports/"+id+"/download?rowIndex=0", nil)
	req.Header.Set("Accept", "application/pdf")
	req.Header.Set("Authorization", "Bearer "+os.Getenv("VERIFIK_JWT"))

	resp, err := http.DefaultClient.Do(req)
	if err != nil {
		panic(err)
	}
	defer resp.Body.Close()

	pdfBytes, err := io.ReadAll(resp.Body)
	if err != nil {
		panic(err)
	}

	if resp.StatusCode != http.StatusOK {
		fmt.Printf("Download failed (%d): %s\n", resp.StatusCode, string(pdfBytes))
		return
	}

	if err := os.WriteFile("report.pdf", pdfBytes, 0644); err != nil {
		panic(err)
	}
	fmt.Printf("Saved report.pdf (%d bytes)\n", len(pdfBytes))
}
```

#### cURL

```bash
curl -X GET "https://api.verifik.co/v2/smart-reports/6801a2b3c4d5e6f7a8b9c0d1/download?rowIndex=0" \
  -H "Accept: application/pdf" \
  -H "Authorization: Bearer $VERIFIK_JWT" \
  -o report.pdf
```

### Response

#### 200 OK (Binary PDF)

```http
HTTP/1.1 200 OK
Content-Type: application/pdf
Content-Disposition: attachment; filename="Consulta_1.pdf"
Content-Length: 148320

%PDF-1.4
... (binary PDF stream) ...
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
  "message": "Shared x402 execution is forbidden on this endpoint",
  "code": "Forbidden"
}
```

#### 404

```json
{
  "message": "template_not_found",
  "code": "NotFound"
}
```

#### 409

```json
{
  "message": "row_not_found",
  "code": "row_not_found"
}
```

#### 422

```json
{
  "message": "UnprocessableEntity",
  "code": "UnprocessableEntity"
}
```

#### Response headers (`200 OK`)

| Header                | Value / Format                                             | Description |
| --------------------- | ---------------------------------------------------------- | ----------- |
| `Content-Type`        | `application/pdf`                                          | Binary PDF MIME type. |
| `Content-Disposition` | `attachment; filename="Consulta_<rowIndex+1>.pdf"`         | Attachment filename using one-based row numbering (e.g. `Consulta_1.pdf` for `rowIndex: 0`). |
| `Content-Length`      | Integer byte length                                        | Exact byte size of the streamed PDF. |

#### Error codes

| Status | Error Code / Type | Cause |
| ------ | ----------------- | ----- |
| `401` | `Unauthorized` | Missing or invalid JWT. |
| `403` | `Forbidden` | Shared x402 execution was attempted; use your own per-client JWT. |
| `404` | `not_found` | Report ID does not exist or belongs to another client. |
| `404` | `template_not_found` | Linked template could not be found. |
| `409` | `MissingParameter` | Joi validation failed on query or path parameters. |
| `409` | `row_not_found` | The resolved `rowIndex` does not exist in the batch. |
| `422` | `UnprocessableEntity` | Mongoose validation error. |

### Short-Lived Signed Links (Up to 24h)

Need to share a PDF download URL with an external portal, email recipient, or ticket without exposing your account Bearer JWT?

1. Mint a signed link via `POST /v2/smart-reports/{id}/signed-link` (requires `smartReportsResults.export`):

```json
{
  "ttlSeconds": 3600,
  "rowIndex": 0
}
```

- `ttlSeconds`: Optional integer from `60` to `86400` seconds (24 hours max; defaults to `3600`).
- Response returns `{ "data": { "reportId", "url", "relativeUrl", "expiresAt", "ttlSeconds" } }`.

2. Anyone holding that URL can `GET /v2/smart-reports/{id}/download?exp=<epoch>&sig=<hmac>` until `expiresAt` without an `Authorization` header. Expired or tampered links return `403` (`link_expired` / `invalid_signature`), and every signed download is recorded in the tenant `StaffAuditLog` (`smart_report.signed_download`).

---

### Webhooks & MCP Integration

- **Webhooks**: Both `downloadUrl` (`/v2/smart-reports/{id}/download`) and `signedDownloadUrl` (24h pre-signed link) are emitted in lifecycle webhook payloads documented in [Smart Reports Webhooks](/resources/smart-reports-webhooks).
- **MCP Equivalent**: AI agents can fetch PDFs with `smart_report_download_pdf` or mint pre-signed links via `smart_report_create_signed_link`. See [MCP and AI Agents](/smart-reports/mcp-and-ai-agents).

### Related

- [Smart Reports Overview](/smart-reports)
- [Headless API Guide](/smart-reports/headless-api-guide)
- [MCP and AI Agents](/smart-reports/mcp-and-ai-agents)
- [Smart Reports Webhooks](/resources/smart-reports-webhooks)
- [Generate Smart Report PDF](/smart-reports/generate-smart-report-pdf)
- [Retrieve Smart Report HTML](/smart-reports/retrieve-smart-report-html)
