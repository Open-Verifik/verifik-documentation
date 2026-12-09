# Argentina RTO

> Check Argentine RTO inspection records by vehicle license plate.
> Canonical docs: https://docs.verifik.co/vehicle-validation/argentina/rto/

### Endpoint

**GET** `https://api.verifik.co/v2/ar/rto`

Use this endpoint to check Argentine RTO inspection records by vehicle license plate. The response includes inspection result, inspection type, inspection and expiration dates, certificate, scalability category, inspection center, and alert type.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `plate` | `string` | Yes | — | Mercosur format AA-123-BB (send as AA123BB, without spaces or punctuation). |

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
    "plate": "AA123BB",
    "totalRecords": "1",
    "inspections": [
      {
        "plate": "AA123BB",
        "result": "CONDICIONAL",
        "inspectionType": "RTO",
        "inspectionDate": "2026-01-15",
        "expirationDate": "2027-01-15",
        "certificate": "RTO-10000001",
        "scalabilityCategory": "L",
        "inspectionCenter": "CENT UTN",
        "alertType": "danger"
      }
    ]
  },
  "signature": {
    "dateTime": "July 1, 2026 10:00 AM",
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
| `plate` | string | Normalized vehicle plate. |
| `totalRecords` | string | Number of RTO records returned. |
| `inspections` | object[] | RTO inspection records. |
| `inspections[].result` | string \| null | Inspection result. |
| `inspections[].inspectionType` | string \| null | Inspection type label. |
| `inspections[].inspectionDate` | string \| null | Inspection date. |
| `inspections[].expirationDate` | string \| null | Expiration date. |
| `inspections[].certificate` | string \| null | Certificate identifier. |
| `inspections[].scalabilityCategory` | string \| null | Scalability category returned by the source. |
| `inspections[].inspectionCenter` | string \| null | Inspection center name. |
| `inspections[].alertType` | string \| null | Source alert type when available. |

### Notes

- Date fields are normalized where the source returns a recognizable day/month/year value.
- RTO records are returned as an `inspections` array so consumers can handle multiple records for the same plate.

Plaintext Markdown Reference

### Endpoint

```
GET https://api.verifik.co/v2/ar/rto
```

- Query params: `plate`
