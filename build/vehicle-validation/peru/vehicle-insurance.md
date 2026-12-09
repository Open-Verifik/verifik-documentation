# Peru - Vehicle Insurance

> This service provides information on the insurance status of a vehicle in Peru. It returns details including the insurance company name, policy start and end dates, vehicle plate number, policy number, usage type, vehicle class, and policy status.
> Canonical docs: https://docs.verifik.co/vehicle-validation/peru/vehicle-insurance/

### Endpoint

**GET** `https://api.verifik.co/v2/pe/vehiculo/soat`

This service provides information on the insurance status of a vehicle in Peru. It returns details including the insurance company name, policy start and end dates, vehicle plate number, policy number, usage type, vehicle class, and policy status.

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
    "soat": {
      "ConsultarSoatResult": {
        "NombreCompania": "Interseguro",
        "FechaInicio": "27/04/2022",
        "FechaFin": "27/04/2023",
        "Placa": "ABC123",
        "NúmeroPoliza": "000000000000000000001",
        "NombreUsovehiculo": "PARTICULAR",
        "NombreClasevehiculo": "AUTOMOVIL",
        "Estado": "VIGENTE",
        "CodigoUnicoPoliza": "0000000000000000000000008",
        "CodigoSBSAseguradora": "001",
        "FechaControlPolicial": "26/04/2022"
      }
    }
  },
  "signature": {
    "dateTime": "July 19, 2022 3:08 PM",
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

## Use Cases

- **SOAT Verification**: Validate the current status of mandatory traffic accident insurance
- **Insurance Services**: Verify active policies and expiration dates
- **Traffic Control**: Validate compliance with mandatory insurance
- **Transportation Companies**: Verify fleet vehicle insurance
- **Compliance Verification**: Confirm policy validity

## Features

- ✅ Query by license plate number
- ✅ Complete SOAT policy information
- ✅ Insurance company name
- ✅ Policy start and end dates
- ✅ Policy status (ACTIVE/INACTIVE)
- ✅ Unique policy code
- ✅ SBS insurer code
- ✅ Police control date
- ✅ Certified response by Verifik.co

Plaintext Markdown Reference

### Endpoint

```
GET https://api.verifik.co/v2/pe/vehiculo/soat
```

- Query params: `plate`
