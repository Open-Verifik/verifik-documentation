# Vehicle Information

> Brazilian plate lookup: registry-style vehicle attributes (make, model, years, VIN/chassis, FIPE codes when available) for fleet, insurance, collateral, and marketplace checks.
> Canonical docs: https://docs.verifik.co/vehicle-validation/brazil/

## Vehicle information lookup

### Endpoint

```
GET https://api.verifik.co/v2/br/vehicle
```

Given a Brazilian **license plate**, **Verifik** returns structured vehicle data in one request so you can tie a real-world asset to verified, normalized attributes. It is aimed at **fleet and mobility onboarding**, **insurance quoting and claims**, **secured finance and collateral review**, and **marketplace or dealer checks** where the plate is the primary identifier.

The Verifik API returns a **normalized vehicle record** for that plate, including **plate**, **brand**, **model**, **model year** and **year of manufacture**, **chassis (VIN)**, **engine**, **color**, **body type**, **fuel type**, **transmission**, **doors**, **manufacturer or plant**, **FIPE codes** where they apply to the vehicle, and **irregularity or restriction indicators** when they exist for that registration. Use it to confirm the unit in front of you matches the official line before you continue.

### Headers

| Name          | Value              |
| ------------- | ------------------ |
| Accept        | `application/json` |
| Authorization | `Bearer <token>`   |

### Parameters

| Name | Type | Required | Description |
| ---- | ---- | -------- | ----------- |
| `plate` | string | **Yes** | License plate to query (letters and digits; casing is normalized). Example: `PZY7H82`. |

### Request

#### JavaScript

```javascript
import axios from 'axios';

const options = {
  method: 'GET',
  url: 'https://api.verifik.co/v2/br/vehicle',
  params: {
    plate: 'PZY7H82',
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
conn.request("GET", "/v2/br/vehicle?plate=PZY7H82", "", headers)
res = conn.getresponse()
print(res.read().decode("utf-8"))
```

#### PHP

```php
<?php
$client = new \GuzzleHttp\Client();
$response = $client->request('GET', 'https://api.verifik.co/v2/br/vehicle', [
  'query' => ['plate' => 'PZY7H82'],
  'headers' => [
    'Accept' => 'application/json',
    'Authorization' => 'Bearer <your_token>',
  ],
]);
echo $response->getBody();
```

#### Swift

```swift
var request = URLRequest(url: URL(string: "https://api.verifik.co/v2/br/vehicle?plate=PZY7H82")!)
request.httpMethod = "GET"
request.setValue("application/json", forHTTPHeaderField: "Accept")
request.setValue("Bearer <your_token>", forHTTPHeaderField: "Authorization")
let task = URLSession.shared.dataTask(with: request) { data, _, _ in
  print(String(data: data ?? Data(), encoding: .utf8) ?? "")
}
task.resume()
```

### Response

#### 200

```json
{
  "data": {
    "bodyType": "AU - HATCH PEQUENO",
    "brand": "HYUNDAI",
    "chassis": "9BHBG51CAJP791679",
    "color": "BRANCA",
    "country": "Brasil",
    "denatranWarning": "",
    "doors": "0",
    "engine": "998",
    "factory": "NACIONAL",
    "fipeCodes": [],
    "fuelType": "ALCOOL / GASOLINA",
    "irregularitiesCount": 0,
    "irregularityCode": "",
    "manufacturer": "HYUNDAI",
    "model": "HYUNDAI/HB20 1.0M COMFOR",
    "modelYear": "2018",
    "plate": "PZY7H82",
    "transmission": "",
    "vehicle": "AUTOMOVEL",
    "version": "HB20",
    "yearOfManufacture": "2017"
  },
  "signature": {
    "dateTime": "June 30, 2026 3:10 PM",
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

### Response fields

| Field | Type | Description |
| ----- | ---- | ----------- |
| `bodyType` | string | Vehicle type label returned by the registry. |
| `brand` | string | Vehicle make. |
| `chassis` | string | Vehicle chassis or VIN value returned by the registry. |
| `color` | string | Registered vehicle color. |
| `country` | string | Country of the vehicle record. |
| `denatranWarning` | string | Denatran or registry status notice when available; often an empty string. |
| `doors` | string | Passenger capacity returned by the registry; may be `"0"` when the source does not provide it. |
| `engine` | string | Engine displacement or engine reference from the registry. |
| `factory` | string | Origin or manufacturing region. |
| `fipeCodes` | string[] | FIPE reference codes related to the vehicle when available. |
| `fuelType` | string | Registered fuel type. |
| `irregularitiesCount` | number | Number of active restrictions or irregularities found. |
| `irregularityCode` | string | Active restriction labels joined in one string; empty when there are no restrictions. |
| `manufacturer` | string | Manufacturer name returned by the registry. |
| `model` | string | Registered model description. |
| `modelYear` | string | Model year. |
| `plate` | string | Normalized plate returned by the lookup. |
| `transmission` | string | Transmission value when available; registry-sourced records can return an empty string. |
| `vehicle` | string | Registry vehicle category. |
| `version` | string | Best FIPE model/version match when available. |
| `yearOfManufacture` | string | Manufacturing year. |

### Notes

- Only **`plate`** is required on the query string.
- Registry-sourced records can return an empty **`transmission`** or **`denatranWarning`** value.
- **`doors`** may be `"0"` when the registry source does not return passenger capacity.
- **`fipeCodes`** may be an empty array when there is no FIPE match.
- Fallback providers can return slightly different field coverage when the primary source has no match.
- Some accounts also enable an **extended data sheet by plate** product; use the URL from your AppFeature catalog when that feature is active.
