# Peru - Vehicle Information

> Query Peruvian vehicle details by license plate, including identifiers and technical-sheet data when available via GET /v3/pe/vehiculo/placa.
> Canonical docs: https://docs.verifik.co/vehicle-validation/peru/peruvian-vehicle/

The Peruvian Vehicle Information service returns registered vehicle details for a license plate (**`plate`**): make, model, year, engine and chassis identifiers, status, owners when available, and optional technical-sheet fields.

### Endpoint

```
GET https://api.verifik.co/v3/pe/vehiculo/placa
```

Query a Peruvian vehicle by **`plate`** (no spaces or periods). The response may include `brand`, `model`, `year`, `engineSerial`, `chasisSerial`, `vin`, `serial`, `color`, `status`, `owners`, and `technicalSheet` (`engine`, `performance`, `dimensions`) when available. Use for **verification**, **insurance**, **fleet**, and **compliance** workflows.

### Headers

| Name          | Value              |
| ------------- | ------------------ |
| Accept | `application/json` |
| Authorization | `Bearer <token>`   |

### Parameters

| Name    | Type   | Required | Description | Example |
| ------- | ------ | -------- | ----------- | ------- |
| `plate` | string | **Yes**  | Plate number to consult, without spaces or points. | `ABC123` |

### Request

#### Node.js

```javascript
import axios from 'axios';

const { data } = await axios.get('https://api.verifik.co/v3/pe/vehiculo/placa', {
  params: { plate: 'ABC123' },
  headers: {
    Accept: 'application/json',
    Authorization: `Bearer ${process.env.VERIFIK_TOKEN}`,
  },
});
console.log(data);
```

#### Python

```python
import os
import requests

url = "https://api.verifik.co/v3/pe/vehiculo/placa"
headers = {"Accept": "application/json", "Authorization": f"Bearer {os.getenv('VERIFIK_TOKEN')}"}
params = {"plate": "ABC123"}
response = requests.get(url, headers=headers, params=params)
print(response.json())
```

### Response

#### 200

```json
{
  "data": {
    "brand": "TOYOTA",
    "chasisSerial": "CH000001",
    "color": "PLATA METALICO",
    "engineSerial": "EN000001",
    "model": "COROLLA XLI",
    "office": "LIMA",
    "owners": ["SANDBOX OWNER"],
    "plate": "ABC10001",
    "serial": "CH000001",
    "status": "EN CIRCULACION",
    "technicalSheet": {
      "engine": {
        "engineDescription": "1.5L",
        "fuel": "GASOLINA",
        "powerHp": "105"
      },
      "performance": {
        "cityConsumption": "12 km/L",
        "highwayConsumption": "15 km/L"
      },
      "dimensions": {
        "doors": "5",
        "occupants": "7"
      }
    },
    "vin": "CH000001",
    "year": "2022"
  },
  "signature": {
    "dateTime": "July 17, 2026 3:00 PM",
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

### Notes

- `technicalSheet` can be `null` or partially populated when matching technical data is unavailable.
- Sandbox plates such as `ABC10001`–`ABC10010` return stable demo profiles.
