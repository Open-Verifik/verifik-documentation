# Delete a Document Liveness Validation

> Permanently delete a stored Document Liveness validation record and purge its associated document image from private object storage.
> Canonical docs: https://docs.verifik.co/verifik-pt/resources/delete-a-document-liveness/

### Endpoint

**DELETE** `https://api.verifik.co/v2/document-liveness/{id}`

Permanently deletes a Document Liveness record owned by your authenticated client. If the validation was created with `saveImage: true`, Verifik also removes the stored document image object from private storage.

> **WARNING: Permanent action**
Deletion is irreversible and immediately removes both the validation record and any persisted image file associated with it.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Path Parameters

| Parameter | Type | Required | Description |
| :--- | :--- | :--- | :--- |
| `id` | `string` | **Yes** | 24-character hexadecimal MongoDB ObjectId of the Document Liveness record to delete. Malformed IDs return `400:invalid_id`. |

### Request

#### cURL

```bash
curl -X DELETE "https://api.verifik.co/v2/document-liveness/69001b0d3440483cbaae2d68" \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $VERIFIK_TOKEN"
```

#### Node.js

```javascript
const res = await fetch("https://api.verifik.co/v2/document-liveness/69001b0d3440483cbaae2d68", {
  method: "DELETE",
  headers: {
    "Content-Type": "application/json",
    Authorization: `Bearer ${process.env.VERIFIK_TOKEN}`,
  },
});

const payload = await res.json();
console.log("Deleted:", payload.data._id);
```

#### Python

```python
import os, requests

res = requests.delete(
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
    CURLOPT_CUSTOMREQUEST => 'DELETE',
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
	req, _ := http.NewRequest("DELETE", "https://api.verifik.co/v2/document-liveness/69001b0d3440483cbaae2d68", nil)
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
    "isLive": true,
    "aggregatedScore": 0.7764,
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

#### 403 Forbidden

```json
{
  "code": "Forbidden",
  "message": "forbidden"
}
```

#### 404 Not Found

```json
{
  "code": "NotFound",
  "message": "The endpoint does not contain the data requested"
}
```
