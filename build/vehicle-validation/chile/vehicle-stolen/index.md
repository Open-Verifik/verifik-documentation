# 🇨🇱 Chile - Stolen Vehicle

> Query whether a Chilean vehicle has an active stolen or theft report (encargo por robo o hurto).
> Canonical docs: https://docs.verifik.co/vehicle-validation/chile/vehicle-stolen/

Check whether a Chilean vehicle has an active **stolen or theft report** (*encargo por robo o hurto*).

Returns a signed payload when the lookup succeeds:

- **`plate`** — Chilean license plate (Patente), **4–7** alphanumeric characters
- **`hasTheftReport`** — `true` when there is an active theft report; `false` otherwise
- **`description`** — status text (e.g. `NO REGISTRA ENCARGO Vigentes`)
- **`theftReport`** — report object: **`typeCode`**, **`plateOriginal`**, **`plateFormatted`**, **`reportDate`**, **`partiallyResolved`**, **`items`**
- **`items[]`** — stolen parts: **`name`**, **`description`**, **`serial`**, **`resolvedDate`**, **`delivered`**, **`deliveryDate`**, **`type`**
- **Signed** Verifik response

Use for **insurance underwriting**, **fleet onboarding**, and **asset due diligence** before registering or financing a Chilean vehicle.

### Endpoint

```
GET v2/cl/vehicle-stolen
```

Typical fields: **`plate`**, **`hasTheftReport`**, **`description`**, and nested **`theftReport`**. A vehicle with no active encargo still returns **HTTP 200**.

### Headers

| Name | Value |
| --- | --- |
| Accept | `application/json` |
| Authorization | `Bearer <token>` |

### Parameters

| Name | Type | Required | Description | Example |
| --- | --- | --- | --- | --- |
| `plate` | string | **Yes** | Chilean license plate (Patente), 4–7 alphanumeric characters. | `PTKX93` |

### Request

#### Node.js

```javascript
const { data } = await axios.get("https://api.verifik.co/v2/cl/vehicle-stolen", {
  params: { plate: "PTKX93" },
  headers: {
    Accept: "application/json",
    Authorization: `Bearer ${process.env.VERIFIK_TOKEN}`,
  },
});
console.log(data);
```

#### Python

```python
url = "https://api.verifik.co/v2/cl/vehicle-stolen"
headers = {"Accept": "application/json", "Authorization": f"Bearer {os.getenv('VERIFIK_TOKEN')}"}
params = {"plate": "PTKX93"}
r = requests.get(url, headers=headers, params=params)
print(r.json())
```

### Response

#### 200 No active report

```json
{
  "data": {
    "description": "NO REGISTRA ENCARGO Vigentes",
    "hasTheftReport": false,
    "plate": "PTKX93",
    "theftReport": {
      "typeCode": 0,
      "plateOriginal": "PTKX93",
      "plateFormatted": null,
      "reportDate": "",
      "partiallyResolved": false,
      "items": []
    }
  },
  "signature": {
    "dateTime": "September 3, 2026 5:00 PM",
    "message": "Certified by Verifik.co"
  }
}
```

#### 200 Stolen report found

```json
{
  "data": {
    "description": "REGISTRA ENCARGO Vigentes",
    "hasTheftReport": true,
    "plate": "NG8245",
    "theftReport": {
      "typeCode": 1,
      "plateOriginal": "NG8245",
      "plateFormatted": "NG☆82·45",
      "reportDate": "22-07-2026 11:40:45",
      "partiallyResolved": false,
      "items": [
        {
          "name": null,
          "description": "Patente Delantera",
          "serial": "NG.8245",
          "resolvedDate": null,
          "delivered": "No",
          "deliveryDate": null,
          "type": 1
        },
        {
          "name": null,
          "description": "VIN",
          "serial": "KMHVF21NPSU188119",
          "resolvedDate": null,
          "delivered": "No",
          "deliveryDate": null,
          "type": 3
        },
        {
          "name": null,
          "description": "MOTOR",
          "serial": "G4EKS443358",
          "resolvedDate": null,
          "delivered": "No",
          "deliveryDate": null,
          "type": 4
        }
      ]
    }
  },
  "signature": {
    "dateTime": "September 3, 2026 5:00 PM",
    "message": "Certified by Verifik.co"
  }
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

- **No active theft report** returns **HTTP 200** with **`hasTheftReport: false`** — not a 404.
- **Sandbox mode:** plate **`PTKX93`** returns a stable no-encargo profile; **`NG8245`** returns a stolen-report profile.
- Invalid plate format returns **409** `invalid_plate_format`.
- Registry **availability** is environment-dependent; outages may return **409** timeout errors.
