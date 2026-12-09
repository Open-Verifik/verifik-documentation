# 🇨🇱 Chile - Driver License

> Look up a Chilean driver license by license number: class, restrictions, control dates, RUT, and address from official motor-vehicle records for fleet and workforce compliance.
> Canonical docs: https://docs.verifik.co/driver-validation/chile-driver-license/

This service looks up a Chilean driver license by license number (RUN body). Today it queries **Municipalidad de Santiago only** (`tramites.munistgo.cl`). Licenses issued by other communes (for example Ñuñoa) return **404** even when the number is valid. That is expected coverage, not an outage.

### Endpoint

```
GET https://api.verifik.co/v2/cl/driver-license
```

Look up a **Santiago-issued** Chilean driver license by **license number** (query `documentNumber`). Returned fields typically include **RUT**, **license class**, **restrictions**, **control dates**, **municipality**, and **address**, subject to registry availability—useful for **fleet**, **workforce**, and **KYC** checks where driving credentials matter.

### Headers

| Name          | Value              |
| ------------- | ------------------ |
| Accept        | `application/json` |
| Authorization | `Bearer <token>`   |

### Parameters

| Name | Type | Required | Description | Example |
| ---- | ---- | -------- | ----------- | ------- |
| `documentNumber` | string | **Yes** | Eight-digit RUN/license body. Dots, commas, spaces, and an optional `-K` verification digit are stripped (`12.345.678-K` → `12345678`). | `12345678` |

### Request

#### JavaScript

```javascript
import axios from 'axios';

const options = {
  method: 'GET',
  url: 'https://api.verifik.co/v2/cl/driver-license',
  params: {
    documentNumber: '12345678'
  },
  headers: {
    'Accept': 'application/json',
    'Authorization': 'Bearer <tu_token>'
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
payload = ''
headers = {
    "Accept": "application/json",
    "Authorization": "Bearer <tu_token>",
}
conn.request("GET", "/v2/cl/driver-license?documentNumber=12345678", payload, headers)
res = conn.getresponse()
data = res.read()
print(data.decode("utf-8"))
```

#### PHP

```php
<?php
require_once 'HTTP/Request2.php';
$request = new HTTP_Request2();
$request->setUrl('https://api.verifik.co/v2/cl/driver-license?documentNumber=12345678');
$request->setMethod(HTTP_Request2::METHOD_GET);
$request->setHeader('Accept', 'application/json');
$request->setHeader('Authorization', 'Bearer <tu_token>');
$request->setConfig(array(
  'follow_redirects' => TRUE
));
try {
  $response = $request->send();
  if ($response->getStatus() == 200) {
    echo $response->getBody();
  }
  else {
    echo 'Unexpected HTTP status: ' . $response->getStatus() . ' ' .
    $response->getReasonPhrase();
  }
}
catch(HTTP_Request2_Exception $e) {
  echo 'Error: ' . $e->getMessage();
}
?>
```

#### Swift

```swift
var request = URLRequest(url: URL(string: "https://api.verifik.co/v2/cl/driver-license?documentNumber=12345678")!,timeoutInterval: Double.infinity)
request.httpMethod = "GET"
request.setValue("application/json", forHTTPHeaderField: "Accept")
request.setValue("Bearer <tu_token>", forHTTPHeaderField: "Authorization")

let task = URLSession.shared.dataTask(with: request) { data, response, error in
  guard let data = data else {
    print(String(describing: error))
    return
  }
  print(String(data: data, encoding: .utf8)!)
}

task.resume()
```

### Response

#### 200

```json
{
  "data": {
    "RUT": "12.345.678-9",
    "address": "PEDRO LEON UGALDE 1825",
    "class": "B",
    "controlDate": "23/08/2009",
    "documentNumber": "012345678",
    "lastControlDate": "15/07/2003",
    "lastName": "VERIFIK",
    "license": "CA-12345678",
    "municipality": "SANTIAGO",
    "names": "MATEO",
    "procedure": "DUPLICADO",
    "restrictions": ".USAR LENTES O DE CONTACTO. "
  },
  "signature": {
    "dateTime": "November 2, 2023 3:12 PM",
    "message": "Certified by Verifik.co"
  },
  "id": "1tm6q"
}
```

#### 404

```json
{
    "code": "NotFound",
    "message": "Record not found."
}
```

A **404** means this license is not in the Santiago municipal portal. It is not a service outage. Licenses from other communes are out of scope until a national or commune-specific source is added.

#### 409

```json
{
  "code": "MissingParameter",
  "message": "missing documentNumber\n"
}
```

## Features

- **RUT Validation**: Verify Chilean tax identification numbers
- **License Class Information**: Get detailed license class details (A, B, C, etc.)
- **Control Dates**: Access license control and last control dates
- **Driver Information**: Retrieve driver names, addresses, and municipality
- **License Restrictions**: Get information about driving restrictions
- **Procedure Information**: Access license procedure details (duplicate, renewal, etc.)
- **Multiple Programming Languages**: Support for JavaScript, Python, PHP, and Swift
- **Real-time Data**: Access current and up-to-date driver license information
- **Comprehensive Error Handling**: Detailed error responses for various scenarios
- **Structured Responses**: Well-formatted JSON responses with signature verification
- **Santiago municipal portal**: Resolves licenses issued by Municipalidad de Santiago; other communes return 404
