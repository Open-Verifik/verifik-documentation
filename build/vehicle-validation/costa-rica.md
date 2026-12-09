# 🇨🇷 Costa Rica - Vehicle Information

> Costa Rican vehicle lookup by license plate via GET /v2/cr/vehicle with required plate; returns owner, specs, infractions, and owner history when available.
> Canonical docs: https://docs.verifik.co/vehicle-validation/costa-rica/

### Endpoint

**GET** `https://api.verifik.co/v2/cr/vehicle`

Send a GET request with the plate query parameter (no spaces or punctuation). A successful response includes structured vehicle data, owner fields, and history arrays when available.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `plate` | `string` | Yes | — | Plate to consult without spaces or points. Example: `AA123BA`. |

### Example Query

```json
{
  "plate": "AA123BA"
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "currentOwner": "MARIA ELENA LOPEZ GARCIA",
    "dataVehicle": {
      "engineDisplacement": "1600",
      "estateValue": "$15000000",
      "grossWeight": "1850 kg",
      "netWeight": "1420 kg",
      "noVin": "JTD00000001",
      "occupants": "5",
      "power": "120 HP",
      "traction": "4x2"
    },
    "infractions": [],
    "ownerHistory": [
      {
        "date": "15/01/2020",
        "fullName": "MARIA ELENA LOPEZ GARCIA"
      },
      {
        "date": "10/06/2015",
        "fullName": "JOSE ANTONIO PEREZ RODRIGUEZ"
      }
    ],
    "plate": "AA123BA",
    "vehicle": "TOYOTA COROLLA XLI"
  },
  "signature": {
    "dateTime": "July 27, 2026 3:00 PM",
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

This service returns detailed information about a vehicle registered in Costa Rica using its **license plate**. Typical data includes the current owner, vehicle specifications (displacement, fiscal value, weights, capacity, power, traction), **infraction** history, and **previous owners** when exposed by the source.

Use it for fleet checks, insurance, and compliance workflows.

## Features

- **Vehicle Information Retrieval**: Get comprehensive vehicle details from Costa Rican vehicle registry
- **License Plate Validation**: Verify vehicle license plates registered in Costa Rica
- **Current Owner Information**: Retrieve current vehicle owner details
- **Vehicle Specifications**: Get engine displacement, fiscal value, weight, capacity, power, and traction
- **Infraction History**: Access complete history of traffic violations and infractions
- **Owner History**: View chronological list of all previous vehicle owners
- **Judicial Authority**: Get information about judicial authorities handling infractions
- **Ticket Information**: Access ticket numbers and summary numbers for infractions
- **Multiple Programming Languages**: Support for JavaScript, Python, PHP, and Swift
- **Real-time Data**: Access current and up-to-date vehicle information
- **Comprehensive Error Handling**: Detailed error responses for various scenarios
- **Costa Rican Registry Integration**: Direct access to official Costa Rican vehicle database

Plaintext Markdown Reference

### Endpoint

```
GET https://api.verifik.co/v2/cr/vehicle
```

- Query params: `plate`
