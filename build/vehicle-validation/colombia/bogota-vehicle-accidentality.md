# Vehicle Accidentality

> Bogotá vehicle accident history service
> Canonical docs: https://docs.verifik.co/vehicle-validation/colombia/bogota-vehicle-accidentality/

### Endpoint

**GET** `https://api.verifik.co/v2/co/bogota/vehicle/accidentality`

This service provides detailed information about the accident history of a vehicle registered in Bogotá, Colombia. The response includes an array of accidents with dates, form numbers, and severity levels.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `plate` | `string` | Yes | — | Plate to consult, without spaces or points. Example: `ABC123`. |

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
    "accident": [
      {
        "date": "VIERNES, 20 FEBRERO 2015 00:00",
        "form": "A1689",
        "seriousness": "SOLO DAÑOS"
      },
      {
        "date": "LUNES, 10 FEBRERO 2014 00:00",
        "form": "A1428611",
        "seriousness": "SOLO DAÑOS"
      },
      {
        "date": "SÁBADO, 9 MARZO 2013 00:00",
        "form": "A1247163",
        "seriousness": "SOLO DAÑOS"
      }
    ],
    "plate": "TSP331"
  },
  "signature": {
    "message": "Certified by Verifik.co",
    "dateTime": "July 3, 2024 3:58 PM"
  },
  "id": "3C9YY"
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
  "message": "missing plate"
}
```

### Notes

- Accident severity "SOLO DAÑOS" indicates property damage only (no injuries).
- The `form` field contains the official accident report number for reference.
- Dates are provided in Spanish format with day of the week and full date.

Plaintext Markdown Reference

### Endpoint

```
GET https://api.verifik.co/v2/co/bogota/vehicle/accidentality
```

- Query params: `plate`
