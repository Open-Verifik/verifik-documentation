# Verify Account

> Canonical docs: https://docs.verifik.co/api/accounts/verify-account/

Verify if a client account exists based on email or phone number.

### Endpoint

```
GET /api/clients
```

## Description

This endpoint allows you to check if a client account exists using either email address or phone number. No authentication is required for this verification.

### Parameters

| Parameter | Type | Required | Description |
|-----------|------|----------|-------------|
| `email` | string | No* | Client email for verification (required if phone not provided) |
| `countryCode` | string | No* | Country code (required if email not provided) |
| `phone` | string | No* | Phone number (required if email not provided) |
| `identificationMethod` | string | No | Identification method used (email or phone) |

*Either email OR countryCode + phone must be provided

### Response

#### 200 OK

```json
{
  "data": {
    "exists": true,
    "client": {
      "id": "client_id",
      "name": "Client Name",
      "email": "client@example.com"
    }
  }
}
```

#### 400 Bad Request

```json
{
  "validationError": "Either email or countryCode + phone must be provided"
}
```

#### 404 Not Found

```json
{
  "validationError": "Client not found"
}
```

## Examples

#### cURL

```bash
curl -X GET "https://api.zelf.world/api/clients?email=client@example.com"
```

#### Node.js

```javascript
const axios = require('axios');

const config = {
  method: 'get',
  url: 'https://api.zelf.world/api/clients',
  params: {
    email: 'client@example.com'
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

url = "https://api.zelf.world/api/clients"
params = {
    "email": "client@example.com"
}

response = requests.get(url, params=params)
print(response.json())
```

#### PHP

```php
<?php
$url = "https://api.zelf.world/api/clients?email=client@example.com";

$context = stream_context_create([
    'http' => [
        'method' => 'GET'
    ]
]);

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
        .get("https://api.zelf.world/api/clients")
        .query(&[("email", "client@example.com")])
        .send()
        .await?;

    let body = response.text().await?;
    println!("{}", body);

    Ok(())
}
```

## Notes

- This endpoint does not require authentication
- Either email OR countryCode + phone must be provided
- Returns client information if account exists
- Useful for checking account status before registration or login
