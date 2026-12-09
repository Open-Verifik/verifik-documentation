# Argentina - Vehicle Information

> Verify Argentine vehicle information using license plate
> Canonical docs: https://docs.verifik.co/vehicle-validation/argentina/

### Endpoint

**GET** `https://api.verifik.co/v2/ar/vehicle`

The Argentine Vehicle Information service provides detailed information about vehicles registered in Argentina using their license plate number. This service returns comprehensive vehicle data including make, model, year, engine specifications, and registration details.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `plate` | `String` | Yes | — | Mercosur format AA-123-BB (send as AA123BB, without spaces or dots). |

### Example Query

```json
{
  "plate": "AA123BB"
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "brand": "HERMANN",
    "codeRegistrySectional": "2097",
    "isPlateMercosur": "true",
    "model": "FURGON",
    "plate": "AA123BB",
    "recordAddress": "AV. CORRIENTES 2063  PISO: 1 DPTO: 35",
    "registrationDenomination": "CAPITAL FEDERAL N° 097",
    "registrationLocality": "CABA",
    "registrationProvince": "",
    "type": "MOTOVEHICULO",
    "version": "S.FP.3E.98 2+1",
    "year": "2021"
  },
  "signature": {
    "dateTime": "October 10, 2025 6:21 PM",
    "message": "Certified by Verifik.co"
  },
  "id": "2SJOD"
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

### Related Argentina Vehicle Services

- [Argentina Vehicle v3](/vehicle-validation/argentina/vehicle-v3) returns vehicle identifiers, active policy status, and technical-sheet data when available.
- [Buenos Aires Traffic Infractions](/vehicle-validation/argentina/buenos-aires-traffic-infractions) checks traffic infraction records by plate.
- [Buenos Aires Technical Inspection](/vehicle-validation/argentina/buenos-aires-technical-inspection) checks VTV-style technical inspection history by plate.
- [Argentina RTO](/vehicle-validation/argentina/rto) checks RTO inspection records by plate.

## Use Cases

- **Insurance Verification**: Verify vehicle details for insurance purposes
- **Car Dealerships**: Validate vehicle information before purchase
- **Fleet Management**: Track company vehicle information
- **Law Enforcement**: Verify vehicle registration and ownership
- **Due Diligence**: Verify vehicle information for transactions

Plaintext Markdown Reference

### Endpoint

```
GET https://api.verifik.co/v2/ar/vehicle
```

- Query params: `plate`
