# Peru - Vehicle Information

> The Peruvian Vehicle Information service provides detailed data about registered vehicles in Peru based on their license plate number. The response includes key details such as the vehicle''s make, model, year, engine and chassis serial numbers, seating capacity, and usage type.
> Canonical docs: https://docs.verifik.co/vehicle-validation/peru/vehicle-information/

### Endpoint

**GET** `https://api.verifik.co/v2/pe/vehiculo/placa`

The Peruvian Vehicle Information service provides detailed data about registered vehicles in Peru based on their license plate number. The response includes key details such as the vehicle's make, model, year, engine and chassis serial numbers, seating capacity, and usage type.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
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
    "plate": "ABC123",
    "use": "PARTICULAR",
    "type": "AUTOMOVIL",
    "brand": "NISSAN",
    "model": "VERSA",
    "year": "2014",
    "engineSerial": "HR123456789J",
    "chasisSerial": "1234567890",
    "seats": "5",
    "validFormat": true,
    "serial": "1234567890"
  },
  "signature": {
    "dateTime": "August 1, 2022 5:23 PM",
    "message": "Certified by [Verifik.co](<http://verifik.co/>)"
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

## Use Cases

- **Vehicle Verification**: Validate basic information of vehicles registered in Peru
- **Insurance Services**: Verify vehicle data for insurance processes
- **Traffic Agencies**: Consult official vehicle information
- **Transportation Companies**: Validate commercial vehicle data
- **Property Verification**: Confirm technical details of the vehicle

## Features

- ✅ Query by license plate number
- ✅ Complete technical information (brand, model, year)
- ✅ Engine and chassis serial numbers
- ✅ Seating capacity
- ✅ Vehicle usage type
- ✅ License plate format validation
- ✅ Certified response by Verifik.co

Plaintext Markdown Reference

### Endpoint

```
GET https://api.verifik.co/v2/pe/vehiculo/placa
```

- Query params: `plate`
