# 🇨🇱 Chile - Vehicle Information

> Verify a Chilean vehicle by license plate: technical data, fines flag, owner RUT when available—ideal for fleet, insurance, and asset checks.
> Canonical docs: https://docs.verifik.co/vehicle-validation/chile/

Chilean vehicle validation service provides comprehensive verification capabilities for vehicle information. This service allows you to retrieve detailed information about vehicles registered in Chile.

Related Chile vehicle endpoints:

- **Vehicle Information (`v2/cl/vehicle`)**: commercial vehicle lookup (Reale / getapi). A **404** means the plate is not in that source—not an outage.
- **Vehicle Technical Review (`v3/cl/vehicle`)**: technical review status and inspection history. See [Chile - Vehicle Technical Review](/vehicle-validation/chile/vehicle-technical-review). Use this route for ficha técnica / revisión (`GET /v3/cl/vehicle`, not `/v2/cl/vehicle/v3`).
- **Vehicle SOAP (`v2/cl/vehicle-soap`)**: mandatory personal accident insurance certificate. See [Chile - Vehicle SOAP](/vehicle-validation/chile/vehicle-soap).

## Vehicle Information Lookup

### Endpoint

```
https://api.verifik.co/v2/cl/vehicle
```

Query by **license plate** (`plate`, no spaces or dots). Typical fields include **make**, **model**, **year**, **VIN/chassis**, **engine**, **color**, **vehicle type**, **fines summary**, and **owner RUT** when the provider exposes them—use for **fleet onboarding**, **collateral checks**, and **claims** workflows. This is not official permiso de circulación; a valid plate can still 404 if it is missing from the commercial source.

### Headers

| Name          | Value              |
| ------------- | ------------------ |
| Accept        | `application/json` |
| Authorization | `Bearer <token>`   |

### Parameters

| Name | Type | Required | Description | Example |
| ---- | ---- | -------- | ----------- | ------- |
| `plate` | string | **Yes** | Current format `BB-CC-12` (send as `BBCC12`, four letters + two digits, without spaces or points). | `BBCC12` |

### Request

#### Node.js

```javascript
import axios from "axios";

const { data } = await axios.get("https://api.verifik.co/v2/cl/vehicle", {
  params: { plate: "BBCC12" },
  headers: { Accept: "application/json", Authorization: `Bearer ${process.env.VERIFIK_TOKEN}` },
});
console.log(data);
```

#### JavaScript

```javascript
import axios from 'axios';

const options = {
  method: 'GET',
  url: 'https://api.verifik.co/v2/cl/vehicle',
  params: {
    plate: 'BBCC12'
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
conn.request("GET", "/v2/cl/vehicle?plate=BBCC12", payload, headers)
res = conn.getresponse()
data = res.read()
print(data.decode("utf-8"))
```

#### PHP

```php
<?php
require_once 'HTTP/Request2.php';
$request = new HTTP_Request2();
$request->setUrl('https://api.verifik.co/v2/cl/vehicle?plate=BBCC12');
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
var request = URLRequest(url: URL(string: "https://api.verifik.co/v2/cl/vehicle?plate=BBCC12")!,timeoutInterval: Double.infinity)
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
    "chasisNumber": "ME1KG0447E2066723",
    "color": "NEGRO",
    "engineNumber": "1ES3032465",
    "fines": "NO POSEE MULTAS",
    "manufacturer": "NO DISPONIBLE",
    "mark": "YAMAHA",
    "model": "FZ 16",
    "orderTheft": "NO DISPONIBLE",
    "origin": "NO DISPONIBLE",
    "owner": "",
    "plate": "BBCC12",
    "publicTrans": "NO DISPONIBLE",
    "revision": "NO DISPONIBLE",
    "rut": "26043542-6",
    "type": "MOTO",
    "typeTransPub": "NO DISPONIBLE",
    "year": "2014"
  },
  "signature": {
    "dateTime": "April 21, 2023 8:32 PM",
    "message": "Certified by Verifik.co"
  }
}
```

#### 404

```json
{
    "code": "NotFound",
    "message": "Record not found."
}
```

A **404** means this plate is not in the Reale / getapi source. It is not a service outage. For technical review, call **`GET /v3/cl/vehicle`**.

#### 409

```json
{
  "code": "MissingParameter",
  "message": "missing plate\n"
}
```

#### 500

```json
{
  "code": "InternalServerError",
  "message": "Server error."
}
```

## Features

### Vehicle Information Lookup
- **Vehicle Registration**: Verify vehicle registration in Chile
- **Technical Specifications**: Get chassis number, engine number, manufacturer, model
- **Vehicle Details**: Access year, color, and type information
- **Owner Information**: Retrieve vehicle owner RUT and details
- **Fine Status**: Check for outstanding fines associated with the vehicle
- **Theft Status**: Verify if vehicle has theft orders
- **Public Transport**: Check public transport classification

### General Features
- **Multiple Programming Languages**: Support for JavaScript, Python, PHP, and Swift
- **Real-time Data**: Access current and up-to-date information
- **Comprehensive Error Handling**: Detailed error responses for various scenarios
- **Structured Responses**: Well-formatted JSON responses with signature verification
- **Commercial provider lookup**: Returns data when Reale / getapi has the plate; missing plates are 404, not an outage
