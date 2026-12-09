# Peru - Vehicle Capture Order (SAT Lima)

> Look up a Lima SAT vehicle capture order by license plate via GET /v2/pe/vehiculo/captura-lima. A plate with no order still returns HTTP 200.
> Canonical docs: https://docs.verifik.co/vehicle-validation/peru/captura-lima/

### Endpoint

```
GET https://api.verifik.co/v2/pe/vehiculo/captura-lima
```

Check with Lima's tax authority (**SAT**) whether a vehicle **`plate`** has a capture order in the province of Lima. A plate with no order is a successful response: `hasCaptureOrder` is `false` and `orders` is empty. When an order exists, `message` carries the official SAT text and each item in `orders` includes `concept`, `amount` in soles, `period`, and `documentNumber`. `status` is filled only when SAT sends it. `columns` keeps the original source labels when the public form provides them.

### Headers

| Name          | Value              |
| ------------- | ------------------ |
| Accept        | `application/json` |
| Authorization | `Bearer <token>`   |

### Parameters

| Name    | Type   | Required | Description                                                                 | Example  |
| ------- | ------ | -------- | --------------------------------------------------------------------------- | -------- |
| `plate` | string | Yes      | Vehicle license plate, 5 to 8 letters or digits, without spaces. `F1E120` has an order. `V0R660` does not.  | `F1E120` |
| `force` | boolean | No      | Optional. Pass `true` or `1` to skip the stored result and query SAT again.  | `true` |

### Request

#### JavaScript

```javascript
import axios from 'axios';

const options = {
  method: 'GET',
  url: 'https://api.verifik.co/v2/pe/vehiculo/captura-lima',
  params: { plate: 'F1E120' },
  headers: {
    Accept: 'application/json',
    Authorization: 'Bearer <your_token>',
  },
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
    "Accept": "application/json",
    "Authorization": "Bearer <your_token>",
}
conn.request("GET", "/v2/pe/vehiculo/captura-lima?plate=F1E120", headers=headers)
res = conn.getresponse()
print(res.read().decode("utf-8"))
```

#### Swift

```swift
var request = URLRequest(
  url: URL(string: "https://api.verifik.co/v2/pe/vehiculo/captura-lima?plate=F1E120")!,
  timeoutInterval: Double.infinity
)
request.httpMethod = "GET"
request.setValue("application/json", forHTTPHeaderField: "Accept")
request.setValue("Bearer <your_token>", forHTTPHeaderField: "Authorization")

let task = URLSession.shared.dataTask(with: request) { data, response, error in
  guard let data = data else { return }
  print(String(data: data, encoding: .utf8)!)
}
task.resume()
```

#### PHP

```php
<?php
require_once 'HTTP/Request2.php';
$request = new HTTP_Request2();
$request->setUrl('https://api.verifik.co/v2/pe/vehiculo/captura-lima?plate=F1E120');
$request->setMethod(HTTP_Request2::METHOD_GET);
$request->setHeader('Accept', 'application/json');
$request->setHeader('Authorization', 'Bearer <your_token>');
$response = $request->send();
echo $response->getBody();
```

### Response

#### No capture order

```json
{
  "data": {
    "hasCaptureOrder": false,
    "message": "El vehículo de placa V0R660 no tiene orden de captura en la provincia de Lima.",
    "orders": [],
    "plate": "V0R660",
    "reportDate": "17/11/2026"
  },
  "signature": {
    "message": "Certified by Verifik.co"
  }
}
```

#### Capture order

```json
{
  "data": {
    "hasCaptureOrder": true,
    "message": "El vehículo de placa F1E120 TIENE ORDEN DE CAPTURA por los siguientes conceptos:",
    "orders": [
      {
        "concept": "Imp. Vehicular",
        "amount": "S/ 505.86",
        "status": "",
        "period": "2016",
        "documentNumber": "11614986590",
        "date": "",
        "plate": "F1E120"
      }
    ],
    "plate": "F1E120",
    "reportDate": "17/11/2026"
  },
  "signature": {
    "message": "Certified by Verifik.co"
  }
}
```

#### 404

```json
{
  "code": "NotFound",
  "message": "Placa no encontrada"
}
```

#### 409

```json
{
  "code": "Endpoint_out_of_service",
  "message": "Endpoint_out_of_service"
}
```

### Notes

- The lookup covers the province of Lima only.
- Send `plate` without spaces or hyphens (5 to 8 alphanumeric characters).
- A plate without a capture order still returns **HTTP 200**. **404** is only for a plate that is not 5 to 8 letters or digits.
- `amount` is formatted in soles (`S/ 505.86`). `status` stays empty when SAT does not send a status.
- `F1E120` has a capture order. `V0R660` does not.
- When SAT cannot be queried, the API returns **409** with `Endpoint_out_of_service`.
- In **sandbox mode**, `ABC10001` has a capture order and `ABC10002` does not.
