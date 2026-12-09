# Delete Account

> Canonical docs: https://docs.verifik.co/api/accounts/delete-account/

Delete a client account by ID.

### Endpoint

```
DELETE /api/clients/{id}
```

## Description

This endpoint allows you to delete a client account by their ID. Requires API key authentication.

### Parameters

| Parameter | Type | Required | Description |
|-----------|------|----------|-------------|
| `id` | string | Yes | Client ID (path parameter) |

## Authentication

This endpoint requires an API key in the request header:
```
x-api-key: YOUR_API_KEY
```

### Response

#### 200 OK

```json
{
  "data": {
    "message": "Client deleted successfully"
  }
}
```

#### 403 Forbidden

```json
{
  "validationError": "ApiKey not valid"
}
```

#### 404 Not Found

```json
{
  "validationError": "Client not found"
}
```

#### 409 Conflict

```json
{
  "validationError": "Validation error message"
}
```

## Examples

#### cURL

```bash
curl -X DELETE "https://api.zelf.world/api/clients/client_id" \
  -H "x-api-key: YOUR_API_KEY"
```

#### Node.js

```javascript
const axios = require('axios');

const config = {
  method: 'delete',
  url: 'https://api.zelf.world/api/clients/client_id',
  headers: {
    'x-api-key': 'YOUR_API_KEY'
  }
};

axios.request(config)
.then((response) => {
  console.log(JSON.stringify(response.data));
})
.catch((error) => {
  console.log(error);
});
```

#### Python

```python
import requests

url = "https://api.zelf.world/api/clients/client_id"

headers = {
    "x-api-key": "YOUR_API_KEY"
}

response = requests.delete(url, headers=headers)
print(response.json())
```

#### PHP

```php
<?php
$url = "https://api.zelf.world/api/clients/client_id";

$options = array(
    'http' => array(
        'header'  => "x-api-key: YOUR_API_KEY\r\n",
        'method'  => 'DELETE'
    )
);

$context  = stream_context_create($options);
$result = file_get_contents($url, false, $context);
echo $result;
?>
```

#### Rust

```rust
use reqwest;

#[tokio::main]
async fn main() -> Result<(), Box<dyn std::error::Error>> {
    let client = reqwest::Client::new();

    let response = client
        .delete("https://api.zelf.world/api/clients/client_id")
        .header("x-api-key", "YOUR_API_KEY")
        .send()
        .await?;

    let body = response.text().await?;
    println!("{}", body);

    Ok(())
}
```

## Notes

- Requires API key authentication
- Client ID must be valid
- This action is irreversible
- All associated data will be permanently deleted
- Use with caution - consider data backup before deletion
