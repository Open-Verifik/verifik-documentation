# Retrieve a Document Liveness Validation

> Retrieve a single stored Document Liveness validation by ID with tenant scoping and time-limited presigned image URLs.
> Canonical docs: https://docs.verifik.co/verifik-pt/resources/retrieve-a-document-liveness/

### Endpoint

**GET** `https://api.verifik.co/v2/document-liveness/{id}`

Retrieves a single stored Document Liveness validation owned by your client (or active onboarding `AppRegistration`). If the check was created with `saveImage: true` and retained under your Data Retention policy, `imageUrl` is automatically returned as a **time-limited presigned URL**.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Path & Query Parameters

| Parameter | Location | Type | Required | Description |
| :--- | :--- | :--- | :--- | :--- |
| `id` | Path | `string` | **Yes** | 24-character hexadecimal MongoDB ObjectId of the Document Liveness record (e.g., `69001b0d3440483cbaae2d68`). Malformed IDs return `400:invalid_id`. |
| `populates[]` | Query | `string[]` | No | Optional related objects to expand (`client`, `appRegistration`). |

### Request

#### cURL

```bash
curl -X GET "https://api.verifik.co/v2/document-liveness/69001b0d3440483cbaae2d68" \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $VERIFIK_TOKEN"
```

#### Node.js

```javascript
const res = await fetch("https://api.verifik.co/v2/document-liveness/69001b0d3440483cbaae2d68", {
  headers: {
    "Content-Type": "application/json",
    Authorization: `Bearer ${process.env.VERIFIK_TOKEN}`,
  },
});

const payload = await res.json();
console.log(payload.data);
```

#### Python

```python
import os, requests

res = requests.get(
    "https://api.verifik.co/v2/document-liveness/69001b0d3440483cbaae2d68",
    headers={
        "Content-Type": "application/json",
        "Authorization": f"Bearer {os.environ['VERIFIK_TOKEN']}",
    },
    timeout=15,
)
print(res.json())
```

#### PHP

```php
<?php
$ch = curl_init('https://api.verifik.co/v2/document-liveness/69001b0d3440483cbaae2d68');
curl_setopt_array($ch, [
    CURLOPT_RETURNTRANSFER => true,
    CURLOPT_HTTPHEADER => [
        'Content-Type: application/json',
        'Authorization: Bearer ' . getenv('VERIFIK_TOKEN'),
    ],
]);
echo curl_exec($ch);
curl_close($ch);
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
	req, _ := http.NewRequest("GET", "https://api.verifik.co/v2/document-liveness/69001b0d3440483cbaae2d68", nil)
	req.Header.Set("Content-Type", "application/json")
	req.Header.Set("Authorization", "Bearer "+os.Getenv("VERIFIK_TOKEN"))
	resp, err := http.DefaultClient.Do(req)
	if err != nil {
		panic(err)
	}
	defer resp.Body.Close()
	body, _ := io.ReadAll(resp.Body)
	fmt.Println(string(body))
}
```

### Responses

#### 200 OK

```json
{
  "data": {
    "_id": "69001b0d3440483cbaae2d68",
    "client": "68f18d25aafc7dbd2a0bd416",
    "imageSaved": true,
    "imageUrl": "https://storage.verifik.co/document-liveness/69001b0d3440483cbaae2d68.jpg?X-Amz-Signature=...",
    "validateScreenReplay": true,
    "validatePrintedCopy": true,
    "validatePortraitSubstitution": true,
    "validateDigitalManipulation": true,
    "screenReplayProbability": 0.9412,
    "printedCopyProbability": 0.7764,
    "portraitSubstitutionProbability": 0.9688,
    "digitalManipulationProbability": 0.9521,
    "isLive": true,
    "aggregatedScore": 0.7764,
    "aggregateWarnings": [],
    "decisionConfidence": {
      "screenReplay": 0.9412,
      "printedCopy": 0.8841,
      "portraitSubstitution": 0.9688,
      "digitalManipulation": 0.9521,
      "overall": 0.8841
    },
    "forensicAnalysis": null,
    "createdAt": "2026-12-08T17:30:00.000Z",
    "updatedAt": "2026-12-08T17:30:00.000Z"
  }
}
```

#### 400 Invalid ID

```json
{
  "code": "BadRequest",
  "message": "invalid_id"
}
```

#### 404 Not Found

```json
{
  "code": "NotFound",
  "message": "The endpoint does not contain the data requested"
}
```

> **INFO: Tenant isolation**
Requests are strictly scoped to the authenticated client (or flow `appRegistration`). Querying a record ID belonging to another tenant returns `404 Not Found`.
