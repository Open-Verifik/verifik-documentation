# Peru - Driver License

> Look up Peruvian driver licenses by DNI via GET /v2/pe/driver-license. Returns category, status, expiration, restrictions, and issuance details when available from official records.
> Canonical docs: https://docs.verifik.co/driver-validation/peru-driver-license/

### Endpoint

```
GET https://api.verifik.co/v2/pe/driver-license
```

Look up a Peruvian **driver license** by **DNI**. Returns license **category**, **status**, **expiration**, **restrictions**, **procedures**, **regulatory courses**, and related fields when available from official transport records.

### Headers

| Name          | Value              |
| ------------- | ------------------ |
| Accept        | `application/json` |
| Authorization | `Bearer <token>`   |

### Parameters

| Name             | Type   | Required | Description                                      | Example     |
| ---------------- | ------ | -------- | ------------------------------------------------ | ----------- |
| `documentType`   | string | Yes      | Document type. Valid value: `DNI`.               | `DNI`       |
| `documentNumber` | string | Yes      | DNI number (6–8 digits), without spaces.         | `10000001`  |

### Request

#### JavaScript

```javascript
import axios from 'axios';

const options = {
  method: 'GET',
  url: 'https://api.verifik.co/v2/pe/driver-license',
  params: {
    documentType: 'DNI',
    documentNumber: '10000001',
  },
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
conn.request(
    "GET",
    "/v2/pe/driver-license?documentType=DNI&documentNumber=10000001",
    headers=headers,
)
res = conn.getresponse()
print(res.read().decode("utf-8"))
```

#### Swift

```swift
var request = URLRequest(
  url: URL(string: "https://api.verifik.co/v2/pe/driver-license?documentType=DNI&documentNumber=10000001")!,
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
$request->setUrl('https://api.verifik.co/v2/pe/driver-license?documentType=DNI&documentNumber=10000001');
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
    "bloodType": "O+",
    "departmentCode": "15",
    "documentNumber": "10000001",
    "documentType": "DNI",
    "firstName": "MARIA ELENA",
    "fullName": "MARIA ELENA LOPEZ GARCIA",
    "hasLicensesA": true,
    "hasLicensesAIV": false,
    "hasLicensesB": false,
    "hasProcedureInProgress": false,
    "hasProcedureInProgressA": false,
    "hasProcedureInProgressB": false,
    "hasProvisionalPermit": false,
    "hasRegulatoryCourses": true,
    "hasSexualHarassmentCourse": false,
    "lastName": "LOPEZ GARCIA",
    "licenses": [
      {
        "licenseNumber": "R10000001",
        "correlation": "10",
        "licenseCategory": "A IIb",
        "expirationDate": "14/12/2027",
        "licenseStatus": "Vigente",
        "electronicLicense": 0,
        "restrictions": "SIN RESTRICCIONES",
        "issuanceCenter": "Direc. Reg. Transporte - Lima",
        "issueDate": "10/05/2005"
      }
    ],
    "maternalLastName": "GARCIA",
    "organDonation": "NO",
    "paternalLastName": "LOPEZ",
    "procedures": [
      {
        "licenseNumber": "R10000001",
        "correlation": 10,
        "procedure": "Revalidación",
        "category": "A IIb",
        "issueDate": "14/12/2022",
        "expeditionDate": "10/05/2005",
        "revalidationDate": "14/12/2027",
        "status": "Vigente",
        "electronicLicense": 0,
        "restriction1": "SIN RESTRICCIONES",
        "restriction2": null,
        "issuanceCenter": "Direc. Reg. Transporte - Lima"
      }
    ],
    "proceduresAIV": null,
    "proceduresB": null,
    "provisionalPermit": null,
    "regulatoryCourses": [
      {
        "certificateStatus": "001316",
        "serviceType": "Personas",
        "enrollmentDate": "05/12/2025",
        "startDate": "05/12/2025",
        "endDate": "05/12/2025",
        "hours": 6
      }
    ],
    "sanctions": null,
    "sexualHarassmentCourses": [],
    "tickets": []
  },
  "signature": {
    "dateTime": "June 23, 2026 10:00 AM",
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

#### 409 (Missing Parameters)

```json
{
  "code": "MissingParameter",
  "message": "missing documentType\n. missing documentNumber\n"
}
```

#### 409 (Invalid Document Type)

```json
{
  "code": "MissingParameter",
  "message": "documentType must be one of: [DNI]"
}
```

### Notes

- Only `documentType=DNI` is supported.
- `documentNumber` must be **6–8** digits.
- `hasProcedureInProgress` is `true` if either `hasProcedureInProgressA` or `hasProcedureInProgressB` indicates an active licensing procedure in progress.
- In **sandbox mode**, use `documentNumber` values **10000001**–**10000010** for stable sample responses; `90040401` returns **404**.
