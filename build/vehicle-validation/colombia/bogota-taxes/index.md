# Taxes in Bogotá

> Bogotá vehicle tax service
> Canonical docs: https://docs.verifik.co/vehicle-validation/colombia/bogota-taxes/

### Endpoint

**GET** `https://api.verifik.co/v2/co/bogota/vehicle/tax`

This service provides information about the tax obligations for a vehicle registered in Bogotá. You need to provide the owner's document type and number, along with the vehicle's license plate. The response includes vehicle details and tax obligation status for specific fiscal years.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `plate` | `string` | Yes | — | Plate to consult, without spaces or points. Example: `ABC123`. |
| `documentNumber` | `string` | Yes | — | Document number to consult, without space or points. Example: `123456789`. |
| `documentType` | `string` | Yes | — | Document type. Allowed: CC, NIT. Values: `CC`, `NIT`. |

### Example Query

```json
{
  "plate": "ABC123",
  "documentType": "CC",
  "documentNumber": "123456789"
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "details": "",
    "documentNumber": "123456789",
    "documentType": "CC",
    "obligation": {
      "vehicle": [
        {
          "brand": "MAZDA",
          "form": "2020003010100010240",
          "linea": "050365",
          "model": "2021",
          "obligation": "1.080.000",
          "obligationStatus": "Moroso",
          "plate": "ABC123",
          "reference": "0000020034588543",
          "taxableYear": "2020",
          "totalToPay": "1.080.000"
        }
      ]
    },
    "plate": "ABC123"
  },
  "signature": {
    "message": "Certified by Verifik.co",
    "dateTime": "July 3, 2024 3:59 PM"
  },
  "id": "5P20N"
}
```

#### 400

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
  "message": "missing plate"
}
```

### Notes

- Use `CC` for Colombian citizenship card or `NIT` for tax identification number.
- If `obligationStatus` is "Moroso", there are outstanding taxes that need to be paid.

Plaintext Markdown Reference

### Endpoint

```
GET https://api.verifik.co/v2/co/bogota/vehicle/tax
```

- Query params: `plate`, `documentNumber`, `documentType`
