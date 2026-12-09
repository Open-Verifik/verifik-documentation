# Create a Document Liveness Validation

> Run real-time document presentation attack detection (screen replay, printed copy, portrait substitution, digital manipulation) and optional AI forensic analysis via POST /v2/document-liveness.
> Canonical docs: https://docs.verifik.co/verifik-zh/resources/create-a-document-liveness/

### Endpoint

**POST** `https://api.verifik.co/v2/document-liveness`

Evaluates a single identity document image across any combination of **Screen Replay**, **Printed Copy**, **Portrait Substitution**, and **Digital Manipulation** pipelines, with independent `SOFT` / `REGULAR` / `HARD` thresholds and an optional structured AI `forensicAnalysis` report.

- **Billing**: Charged per enabled pipeline (`$0.24` list, scaling down to `$0.04` on SmartEnterprise). `includeForensicReport: true` is included at `$0.00` extra cost. See [Pricing & Reliability](/resources/document-liveness/capture-pricing-and-reliability).
- **Zero charge on failure**: Validation errors (`4xx`), `503` service unavailability, timeouts (25s ceiling), and client disconnects are never saved or billed.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Body Parameters

| Parameter | Type | Default | Required | Description |
| :--- | :--- | :--- | :--- | :--- |
| `image` | `string` | — | **Yes** | Document photo as raw Base64, `data:image/...;base64,...` data URI, or allowlisted Verifik HTTPS URL (`cdn.verifik.co`, `storage.verifik.co`, Verifik Spaces). Max **`8 MB`** (`JPEG`, `PNG`, `WebP`, `HEIC`). |
| `validateScreenReplay` | `boolean` | `false` | Conditional* | Detect photographs of screens, monitors, tablets, or smartphones. |
| `validatePrintedCopy` | `boolean` | `false` | Conditional* | Detect photocopies and printed reproductions. |
| `validatePortraitSubstitution` | `boolean` | `false` | Conditional* | Detect physically pasted or digitally swapped portraits. |
| `validateDigitalManipulation` | `boolean` | `false` | Conditional* | Detect edited text fields, cloned backgrounds, and synthetic templates. |
| `screenReplayCalibration` | `"SOFT" \| "REGULAR" \| "HARD"` | `"REGULAR"` | No | Threshold for Screen Replay (`SOFT >= 0.35`, `REGULAR >= 0.50`, `HARD >= 0.70`). Legacy alias `sreenReplayCalibration` is also accepted. |
| `printedCopyCalibration` | `"SOFT" \| "REGULAR" \| "HARD"` | `"REGULAR"` | No | Threshold for Printed Copy (`0.35` / `0.50` / `0.70`). |
| `portraitSubstitutionCalibration` | `"SOFT" \| "REGULAR" \| "HARD"` | `"REGULAR"` | No | Threshold for Portrait Substitution (`0.35` / `0.50` / `0.70`). |
| `digitalManipulationCalibration` | `"SOFT" \| "REGULAR" \| "HARD"` | `"REGULAR"` | No | Threshold for Digital Manipulation (`0.35` / `0.50` / `0.70`). |
| `ignoreDocumentCroppedValidation` | `boolean` | `false` | No | Suppress advisory `DOCUMENT_CROPPED` warnings. |
| `ignoreColourLessValidation` | `boolean` | `false` | No | Suppress advisory `COLORLESS_DOCUMENT` warnings. |
| `includeForensicReport` | `boolean` | `false` | No | Include a structured `forensicAnalysis` report (`summary`, `suspiciousRegions`, `visualIndicators`, `recommendation`) at no extra fee. Increases typical latency from `~1s` to `~6s`. |
| `saveImage` | `boolean` | `false` | No | Persist the submitted image in private storage (uploaded only on success, governed by Data Retention policy). |
| `documentValidationId` | `string` | — | No | Optional 24-hex `DocumentValidation` ID (owned by your tenant) to link this liveness check to. |

*\*At least one of the four `validate*` parameters must be `true`, otherwise the API returns `409 Conflict`.*

### Request

#### cURL

```bash
curl -X POST "https://api.verifik.co/v2/document-liveness" \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $VERIFIK_TOKEN" \
  -d '{
    "image": "<base64-or-allowlisted-https-url>",
    "validateScreenReplay": true,
    "validatePrintedCopy": true,
    "validatePortraitSubstitution": true,
    "validateDigitalManipulation": true,
    "screenReplayCalibration": "REGULAR",
    "printedCopyCalibration": "REGULAR",
    "portraitSubstitutionCalibration": "HARD",
    "digitalManipulationCalibration": "HARD",
    "includeForensicReport": true,
    "saveImage": false
  }'
```

#### Node.js

```javascript
const fs = require("fs");

async function checkDocumentLiveness(imagePath) {
  const imageBase64 = fs.readFileSync(imagePath).toString("base64");

  const res = await fetch("https://api.verifik.co/v2/document-liveness", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${process.env.VERIFIK_TOKEN}`,
    },
    body: JSON.stringify({
      image: imageBase64,
      validateScreenReplay: true,
      validatePrintedCopy: true,
      validatePortraitSubstitution: true,
      validateDigitalManipulation: true,
      screenReplayCalibration: "REGULAR",
      printedCopyCalibration: "REGULAR",
      portraitSubstitutionCalibration: "HARD",
      digitalManipulationCalibration: "HARD",
      includeForensicReport: true,
      saveImage: false,
    }),
    signal: AbortSignal.timeout(30_000),
  });

  if (!res.ok) {
    const err = await res.json();
    throw new Error(`HTTP ${res.status}: ${err.code} - ${err.message}`);
  }

  return res.json();
}

checkDocumentLiveness("./id-front.jpg").then(console.log).catch(console.error);
```

#### Python

```python
import base64
import os
import requests

with open("id-front.jpg", "rb") as f:
    image_b64 = base64.b64encode(f.read()).decode("utf-8")

response = requests.post(
    "https://api.verifik.co/v2/document-liveness",
    headers={
        "Content-Type": "application/json",
        "Authorization": f"Bearer {os.environ['VERIFIK_TOKEN']}",
    },
    json={
        "image": image_b64,
        "validateScreenReplay": True,
        "validatePrintedCopy": True,
        "validatePortraitSubstitution": True,
        "validateDigitalManipulation": True,
        "screenReplayCalibration": "REGULAR",
        "printedCopyCalibration": "REGULAR",
        "portraitSubstitutionCalibration": "HARD",
        "digitalManipulationCalibration": "HARD",
        "includeForensicReport": True,
        "saveImage": False,
    },
    timeout=30,
)
response.raise_for_status()
print(response.json())
```

#### PHP

```php
<?php
$imageBase64 = base64_encode(file_get_contents('id-front.jpg'));

$ch = curl_init('https://api.verifik.co/v2/document-liveness');
curl_setopt_array($ch, [
    CURLOPT_POST => true,
    CURLOPT_RETURNTRANSFER => true,
    CURLOPT_TIMEOUT => 30,
    CURLOPT_HTTPHEADER => [
        'Content-Type: application/json',
        'Authorization: Bearer ' . getenv('VERIFIK_TOKEN'),
    ],
    CURLOPT_POSTFIELDS => json_encode([
        'image' => $imageBase64,
        'validateScreenReplay' => true,
        'validatePrintedCopy' => true,
        'validatePortraitSubstitution' => true,
        'validateDigitalManipulation' => true,
        'screenReplayCalibration' => 'REGULAR',
        'printedCopyCalibration' => 'REGULAR',
        'portraitSubstitutionCalibration' => 'HARD',
        'digitalManipulationCalibration' => 'HARD',
        'includeForensicReport' => true,
        'saveImage' => false,
    ]),
]);

$response = curl_exec($ch);
curl_close($ch);
echo $response;
```

#### Go

```go
package main

import (
	"bytes"
	"encoding/base64"
	"encoding/json"
	"fmt"
	"io"
	"net/http"
	"os"
	"time"
)

func main() {
	imgBytes, err := os.ReadFile("id-front.jpg")
	if err != nil {
		panic(err)
	}

	payload := map[string]any{
		"image":                           base64.StdEncoding.EncodeToString(imgBytes),
		"validateScreenReplay":            true,
		"validatePrintedCopy":             true,
		"validatePortraitSubstitution":    true,
		"validateDigitalManipulation":     true,
		"screenReplayCalibration":         "REGULAR",
		"printedCopyCalibration":          "REGULAR",
		"portraitSubstitutionCalibration": "HARD",
		"digitalManipulationCalibration":  "HARD",
		"includeForensicReport":           true,
		"saveImage":                       false,
	}

	body, _ := json.Marshal(payload)
	req, _ := http.NewRequest("POST", "https://api.verifik.co/v2/document-liveness", bytes.NewReader(body))
	req.Header.Set("Content-Type", "application/json")
	req.Header.Set("Authorization", "Bearer "+os.Getenv("VERIFIK_TOKEN"))

	client := &http.Client{Timeout: 30 * time.Second}
	resp, err := client.Do(req)
	if err != nil {
		panic(err)
	}
	defer resp.Body.Close()

	out, _ := io.ReadAll(resp.Body)
	fmt.Println(string(out))
}
```

### Responses

#### 200 OK (Live)

```json
{
  "id": "DL9X2",
  "data": {
    "_id": "69001b0d3440483cbaae2d68",
    "client": "68f18d25aafc7dbd2a0bd416",
    "imageSaved": false,
    "imageUrl": null,
    "validateScreenReplay": true,
    "validatePrintedCopy": true,
    "validatePortraitSubstitution": true,
    "validateDigitalManipulation": true,
    "sreenReplayCalibration": "REGULAR",
    "printedCopyCalibration": "REGULAR",
    "portraitSubstitutionCalibration": "HARD",
    "digitalManipulationCalibration": "HARD",
    "screenReplayProbability": 0.9412,
    "printedCopyProbability": 0.7764,
    "portraitSubstitutionProbability": 0.9688,
    "digitalManipulationProbability": 0.9521,
    "isLive": true,
    "aggregatedScore": 0.7764,
    "aggregateWarnings": [],
    "chargesCount": 4,
    "decisionConfidence": {
      "screenReplay": 0.9412,
      "printedCopy": 0.8841,
      "portraitSubstitution": 0.9688,
      "digitalManipulation": 0.9521,
      "overall": 0.8841
    },
    "forensicAnalysis": {
      "summary": "Document exhibits natural physical card texture, consistent field typography, and an intact portrait region with no signs of screen replay or digital tampering.",
      "suspiciousRegions": [],
      "visualIndicators": [
        "Natural surface specular response",
        "Uniform typography and baseline alignment"
      ],
      "recommendation": "APPROVE"
    }
  },
  "signature": {
    "dateTime": "December 8, 2026 5:30 PM",
    "message": "Certified by Verifik.co"
  }
}
```

#### 200 OK (Spoof Detected)

```json
{
  "id": "DL9X3",
  "data": {
    "_id": "69001b0d3440483cbaae2d69",
    "client": "68f18d25aafc7dbd2a0bd416",
    "imageSaved": false,
    "imageUrl": null,
    "validateScreenReplay": true,
    "validatePrintedCopy": true,
    "validatePortraitSubstitution": true,
    "validateDigitalManipulation": true,
    "screenReplayProbability": 0.085,
    "printedCopyProbability": 0.842,
    "portraitSubstitutionProbability": 0.911,
    "digitalManipulationProbability": 0.887,
    "isLive": false,
    "aggregatedScore": 0.085,
    "aggregateWarnings": [],
    "chargesCount": 4,
    "decisionConfidence": {
      "screenReplay": 0.962,
      "printedCopy": 0.891,
      "portraitSubstitution": 0.914,
      "digitalManipulation": 0.889,
      "overall": 0.889
    },
    "forensicAnalysis": {
      "summary": "Visible RGB moire interference and dark display bezel along the upper border indicate a photograph of an electronic screen rather than a physical ID card.",
      "suspiciousRegions": [
        {
          "region": "Upper border",
          "finding": "Visible LCD bezel and backlit glow",
          "severity": "HIGH"
        },
        {
          "region": "Card background",
          "finding": "Repeating diagonal subpixel moire grid",
          "severity": "HIGH"
        }
      ],
      "visualIndicators": [
        "LCD subpixel moire grid",
        "Monitor bezel visible at top edge"
      ],
      "recommendation": "REJECT"
    }
  },
  "signature": {
    "dateTime": "December 8, 2026 5:31 PM",
    "message": "Certified by Verifik.co"
  }
}
```

#### 400 / 409 / 413 / 422

```json
{
  "code": "PayloadTooLarge",
  "message": "IMAGE_TOO_LARGE"
}
```

#### 503 Unavailable

```json
{
  "code": "ServiceUnavailable",
  "message": "document_liveness_unavailable"
}
```

### Error Reference

| HTTP Status | `code` | Typical `message` | Meaning & Action | Billed? |
| :--- | :--- | :--- | :--- | :--- |
| `400` | `BadRequest` | `INVALID_IMAGE_FORMAT` / `invalid_image_url` / `image_fetch_failed` | Unsupported image bytes, non-allowlisted URL, or URL fetch exceeded 10s cap. | No |
| `401` | `Unauthorized` | `Authentication required` | Missing or invalid Bearer token. | No |
| `403` | `Forbidden` | `forbidden` | Token/staff lacks permission for Document Liveness. | No |
| `409` | `Conflict` | `At least one validation must be selected` / `insufficient_credits` | Enable at least one `validate*` flag, or top up account/team credits. | No |
| `413` | `PayloadTooLarge` | `IMAGE_TOO_LARGE` | Decoded image exceeds the `8 MB` limit. Resize/compress before sending. | No |
| `422` | `UnprocessableEntity` | `document_liveness_input_blocked` | Submitted image could not be processed due to safety/content restrictions. | No |
| `503` | `ServiceUnavailable` | `document_liveness_unavailable` | Transient upstream error or 25s deadline exceeded. Safe to retry with backoff. | No |
