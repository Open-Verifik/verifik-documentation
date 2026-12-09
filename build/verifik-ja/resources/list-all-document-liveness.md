# List All Document Liveness Validations

> Retrieve a paginated, tenant-scoped list of Document Liveness validations with optional filtering and relationship population.
> Canonical docs: https://docs.verifik.co/verifik-ja/resources/list-all-document-liveness/

### Endpoint

**GET** `https://api.verifik.co/v2/document-liveness`

Returns a paginated list of Document Liveness validation records owned by your authenticated client (or active onboarding `AppRegistration`). Saved `imageUrl` fields are automatically returned as time-limited presigned URLs.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Default | Description |
| :--- | :--- | :--- | :--- |
| `page` | `number` | `1` | Page number to retrieve. |
| `perPage` | `number` | `25` | Number of records per page. |
| `sort` | `string` | `-createdAt` | Sort order (e.g., `-createdAt`, `aggregatedScore`). |
| `where_isLive` | `boolean` | — | Filter by overall verdict (`true` or `false`). |
| `where_appRegistration` | `string` | — | Filter by associated `AppRegistration` ObjectId. |
| `populates[]` | `string[]` | — | Optional related objects to expand (`client`, `appRegistration`). |

### Request

#### cURL

```bash
curl -X GET "https://api.verifik.co/v2/document-liveness?page=1&perPage=10&where_isLive=false" \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $VERIFIK_TOKEN"
```

#### Node.js

```javascript
const res = await fetch(
  "https://api.verifik.co/v2/document-liveness?page=1&perPage=10&where_isLive=false",
  {
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${process.env.VERIFIK_TOKEN}`,
    },
  }
);

const { data, total, page, pages } = await res.json();
console.log({ count: data.length, total, page, pages });
```

#### Python

```python
import os, requests

res = requests.get(
    "https://api.verifik.co/v2/document-liveness",
    params={"page": 1, "perPage": 10, "where_isLive": "false"},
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
$ch = curl_init('https://api.verifik.co/v2/document-liveness?page=1&perPage=10&where_isLive=false');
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
	req, _ := http.NewRequest("GET", "https://api.verifik.co/v2/document-liveness?page=1&perPage=10&where_isLive=false", nil)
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

### Response

#### 200 OK

```json
{
  "data": [
    {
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
      "createdAt": "2026-12-08T17:31:00.000Z",
      "updatedAt": "2026-12-08T17:31:00.000Z"
    }
  ],
  "total": 1,
  "limit": 10,
  "page": 1,
  "pages": 1
}
```

#### 401 / 403

```json
{
  "code": "Forbidden",
  "message": "forbidden"
}
```
