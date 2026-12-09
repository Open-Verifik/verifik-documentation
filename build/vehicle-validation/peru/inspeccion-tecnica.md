# Peru - Vehicle Technical Inspection (CITV)

> Look up Peru MTC technical inspection certificates (CITV) by license plate via GET /v2/pe/vehiculo/inspeccion-tecnica. Returns the certifying company, certificate number, validity dates, result, and status.
> Canonical docs: https://docs.verifik.co/vehicle-validation/peru/inspeccion-tecnica/

### Endpoint

```
GET https://api.verifik.co/v2/pe/vehiculo/inspeccion-tecnica
```

Look up the technical inspection certificates (**CITV**) registered with Peru's Ministry of Transport (**MTC**) for a license **`plate`**. The response includes whether a certificate was found (`found`), whether one is currently valid (`hasValidCertificate`), the most recent certificate (`latestCertificate`), and every certificate returned by the source (`certificates`).

### Headers

| Name          | Value              |
| ------------- | ------------------ |
| Accept        | `application/json` |
| Authorization | `Bearer <token>`   |

### Parameters

| Name    | Type   | Required | Description                                                                 | Example  |
| ------- | ------ | -------- | --------------------------------------------------------------------------- | -------- |
| `plate` | string | Yes      | Vehicle license plate, 5 to 8 letters or digits, without spaces. Example: `V0R660`.  | `V0R660` |
| `force` | boolean | No      | Optional. Pass `true` or `1` to skip the stored result and query the MTC source again.  | `true` |

### Request

#### JavaScript

```javascript
import axios from 'axios';

const options = {
  method: 'GET',
  url: 'https://api.verifik.co/v2/pe/vehiculo/inspeccion-tecnica',
  params: { plate: 'V0R660' },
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
conn.request("GET", "/v2/pe/vehiculo/inspeccion-tecnica?plate=V0R660", headers=headers)
res = conn.getresponse()
print(res.read().decode("utf-8"))
```

#### Swift

```swift
var request = URLRequest(
  url: URL(string: "https://api.verifik.co/v2/pe/vehiculo/inspeccion-tecnica?plate=V0R660")!,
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
$request->setUrl('https://api.verifik.co/v2/pe/vehiculo/inspeccion-tecnica?plate=V0R660');
$request->setMethod(HTTP_Request2::METHOD_GET);
$request->setHeader('Accept', 'application/json');
$request->setHeader('Authorization', 'Bearer <your_token>');
$response = $request->send();
echo $response->getBody();
```

### Response

#### 200

```json
{
  "data": {
    "certificates": [
      {
        "address": "AV.NICOLAS DE PIEROLA N° 375 - SANTA CLARA - LIMA - LIMA - ATE",
        "certificateNumber": "C-2026-365-657-000392",
        "certifyingCompany": "CENTRO DE INSPECCIONES TECNICO VEHICULARES J&L SOCIEDAD ANÓNIMA CERRADA - C.I.T.V GRUPO J&L S.A.C.",
        "documentType": "NRO DE CERTIFICADO",
        "observations": "Sin observaciones",
        "plate": "V0R660",
        "result": "APROBADO",
        "scope": "NINGUNO",
        "serviceType": "PARTICULAR",
        "status": "VIGENTE",
        "validFrom": "08/03/2026",
        "validUntil": "08/03/2027"
      }
    ],
    "found": true,
    "hasValidCertificate": true,
    "latestCertificate": {
      "address": "AV.NICOLAS DE PIEROLA N° 375 - SANTA CLARA - LIMA - LIMA - ATE",
      "certificateNumber": "C-2026-365-657-000392",
      "certifyingCompany": "CENTRO DE INSPECCIONES TECNICO VEHICULARES J&L SOCIEDAD ANÓNIMA CERRADA - C.I.T.V GRUPO J&L S.A.C.",
      "documentType": "NRO DE CERTIFICADO",
      "observations": "Sin observaciones",
      "plate": "V0R660",
      "result": "APROBADO",
      "scope": "NINGUNO",
      "serviceType": "PARTICULAR",
      "status": "VIGENTE",
      "validFrom": "08/03/2026",
      "validUntil": "08/03/2027"
    },
    "plate": "V0R660"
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

- Send `plate` without spaces or hyphens (5 to 8 alphanumeric characters).
- `hasValidCertificate` is `true` when at least one certificate has status `VIGENTE`.
- `latestCertificate` is the first certificate returned by the MTC. `certificates` lists every record for that plate. `V0R660` currently has two valid certificates.
- A plate with no certificate, or a plate that is not 5 to 8 letters or digits, returns **404**.
- When the MTC source is unavailable, the API returns **409** with `Endpoint_out_of_service`.
- In **sandbox mode**, `ABC10001` returns a valid (`VIGENTE`) certificate and `ABC10002` returns an expired (`VENCIDO`) certificate.
