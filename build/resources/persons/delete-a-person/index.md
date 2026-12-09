# Delete a Person

> Delete a person record from the facial recognition system

> Canonical docs: https://docs.verifik.co/resources/persons/delete-a-person/
### Endpoint

```
DELETE https://api.verifik.co/v2/face-recognition/persons/{id}
```

Removes a person (and associated face data) from the system. With optional query **`collection`**, the API may remove the person from that collection only instead of deleting the entire record when other collections remain.

### Headers

| Name | Value |
| --- | --- |
| Content-Type | `application/json` |
| Authorization | `Bearer <token>` |

### Params

| Name | Type | Required | Description |
| --- | --- | --- | --- |
| `id` | string | Yes | Person ID in the URL path (`/persons/{id}`). |
| `collection` | string | No | If set, may detach the person from this collection only (behavior when other collections exist is server-defined). |

### Request

#### Node.js

```javascript
const fetch = require("node-fetch");

async function run() {
  const id = "person_123456789";
  const res = await fetch(`https://api.verifik.co/v2/face-recognition/persons/${id}`, {
    method: "DELETE",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${process.env.VERIFIK_TOKEN}`,
    },
  });
  console.log(await res.json());
}

run();
```

#### PHP

```php
<?php
$id = "person_123456789";
$ch = curl_init("https://api.verifik.co/v2/face-recognition/persons/" . rawurlencode($id));
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, "DELETE");
curl_setopt($ch, CURLOPT_HTTPHEADER, [
    "Content-Type: application/json",
    "Authorization: Bearer " . getenv("VERIFIK_TOKEN"),
]);
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
$response = curl_exec($ch);
curl_close($ch);
echo $response;
```

#### Python

```python
import os, requests

person_id = "person_123456789"
url = f"https://api.verifik.co/v2/face-recognition/persons/{person_id}"
headers = {
    "Content-Type": "application/json",
    "Authorization": f"Bearer {os.getenv('VERIFIK_TOKEN')}",
}
r = requests.delete(url, headers=headers)
print(r.json())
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
    id := "person_123456789"
    url := "https://api.verifik.co/v2/face-recognition/persons/" + id
    req, _ := http.NewRequest("DELETE", url, nil)
    req.Header.Set("Content-Type", "application/json")
    req.Header.Set("Authorization", "Bearer "+os.Getenv("VERIFIK_TOKEN"))
    resp, _ := http.DefaultClient.Do(req)
    defer resp.Body.Close()
    body, _ := io.ReadAll(resp.Body)
    fmt.Println(string(body))
}
```

### Response

#### 200

```json
{
  "id": "…",
  "data": {
    "_id": "person_123456789"
  },
  "signature": {
    "message": "Certified by Verifik.co",
    "dateTime": "…"
  }
}
```

#### 401/403

```json
{
  "message": "Authentication required",
  "code": "UNAUTHORIZED"
}
```

or

```json
{
  "message": "token_expired",
  "code": "FORBIDDEN"
}
```

#### 404

```json
{
  "error": "Person not found",
  "message": "PERSON_NOT_FOUND"
}
```

#### 409

```json
{
  "message": "Validation message",
  "code": "MissingParameter"
}
```

#### 500

```json
{
  "message": "internal_error",
  "code": "ERROR"
}
```

### Notes

- **Permanent deletion**: when the full person is removed, face encodings and related enrollment data are deleted; this cannot be undone.
- **`collection` query**: use when you only need to remove membership from one collection; if the person still belongs to others, the record may remain.
- **404** if `{id}` does not exist or is outside your client scope.
