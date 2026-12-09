# Peru - Vehicle Information

> Query Peruvian vehicle details by license plate, including identifiers and technical-sheet data when available via GET /v3/pe/vehiculo/placa.
> Canonical docs: https://docs.verifik.co/vehicle-validation/peru/peruvian-vehicle/

### Endpoint

**GET** `https://api.verifik.co/v3/pe/vehiculo/placa`

Query a Peruvian vehicle by plate (no spaces or periods). The response may include brand, model, year, engineSerial, chasisSerial, vin, serial, color, status, owners, and technicalSheet (engine, performance, dimensions) when available. Use for verification, insurance, fleet, and compliance workflows.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `plate` | `string` | Yes | — | Plate number to consult, without spaces or points. Example: `ABC123`. |

### Example Query

```json
{
  "plate": "ABC123"
}
```

### Sample Responses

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
    "owners": [
      "SANDBOX OWNER"
    ],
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

The Peruvian Vehicle Information service returns registered vehicle details for a license plate (**`plate`**): make, model, year, engine and chassis identifiers, status, owners when available, and optional technical-sheet fields.

### Notes

- `technicalSheet` can be `null` or partially populated when matching technical data is unavailable.
- Sandbox plates such as `ABC10001`–`ABC10010` return stable demo profiles.

Plaintext Markdown Reference

### Endpoint

```
GET https://api.verifik.co/v3/pe/vehiculo/placa
```

- Query params: `plate`
