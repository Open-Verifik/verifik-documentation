# Delete a Webhook

> Permanently remove a specific webhook

> Canonical docs: https://docs.verifik.co/verifik-zh/resources/delete-a-webhook/
### Endpoint

**DELETE** `https://api.verifik.co/v2/webhooks/{id}`

To delete a specific webhook, make a DELETE request to the endpoint where `{id}` should be replaced with the unique identifier of the webhook you want to delete.

#### headers

| Name          | Value              |
| ------------- | ------------------ |
| Content-Type  | `application/json` |
| Authorization | `Bearer <token>`   |

#### path parameters

#### `id`

**Type:** string
**Required:** Yes

ID of the webhook that you want to delete.

### Request Example

#### Node.js

```javascript
import axios from 'axios';

const options = {
  method: 'DELETE',
  url: 'https://api.verifik.co/v2/webhooks/66df1c0ad08b9d244bd1c806',
  headers: {
    'Content-Type': 'application/json',
    'Authorization': 'Bearer <your_token>'
  }
};

try {
  const { data } = await axios.request(options);
  console.log(data);
} catch (error) {
  console.error(error);
}
```

#### Python

```python
import http.client

conn = http.client.HTTPSConnection("api.verifik.co")

headers = {
  'Content-Type': 'application/json',
  'Authorization': 'Bearer <your_token>'
}

conn.request("DELETE", "/v2/webhooks/66df1c0ad08b9d244bd1c806", headers=headers)

res = conn.getresponse()
data = res.read()

print(data.decode("utf-8"))
```

#### PHP

```php
<?php

$client = new \GuzzleHttp\Client();

$response = $client->request('DELETE', 'https://api.verifik.co/v2/webhooks/66df1c0ad08b9d244bd1c806', [
  'headers' => [
    'Content-Type': 'application/json',
    'Authorization' => 'Bearer <your_token>',
  ],
]);

echo $response->getBody();
```

#### Go

```go
package main

import (
	"fmt"
	"io"
	"net/http"
)

func main() {
	url := "https://api.verifik.co/v2/webhooks/66df1c0ad08b9d244bd1c806"

	req, _ := http.NewRequest("DELETE", url, nil)
	req.Header.Set("Content-Type", "application/json")
	req.Header.Set("Authorization", "Bearer <your_token>")

	client := &http.Client{}
	resp, err := client.Do(req)
	if err != nil {
		panic(err)
	}
	defer resp.Body.Close()

	body, _ := io.ReadAll(resp.Body)
	fmt.Println(string(body))
}
```

### Response Example

#### 200 OK

```json
{
  "data": {
    "_id": "66df1c0ad08b9d244bd1c806",
    "client": "613375a1eab2fe08527f81e2",
    "projectFlow": [],
    "isActive": true,
    "name": "Postman sample",
    "url": "https://sandbox.verifik.co/v2/webhooks/logs",
    "notification": {
      "success": false,
      "fail": true,
      "_id": "66df1c0ad08b9d244bd1c805"
    },
    "updatedAt": "2024-09-09T16:02:18.713Z",
    "createdAt": "2024-09-09T16:02:18.713Z",
    "__v": 0
  }
}
```

#### Error

```json
{
  "code": "NotFound",
  "message": "Record not found."
}
```
