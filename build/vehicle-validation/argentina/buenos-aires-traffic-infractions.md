# Buenos Aires Traffic Infractions

> Check Buenos Aires traffic infractions by Argentine vehicle license plate.
> Canonical docs: https://docs.verifik.co/vehicle-validation/argentina/buenos-aires-traffic-infractions/

### Endpoint

**GET** `https://api.verifik.co/v2/ar/buenos-aires/traffic-infractions`

Use this endpoint to check whether a vehicle plate has traffic infractions in Buenos Aires. The response includes the plate, total record count, case and act numbers, status, amounts, issuing authority, dates, and infraction details when records are found.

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
    "infractions": [
      {
        "caseNumber": "BA-10000001",
        "actNumber": "ACT-10000001",
        "status": "Pendiente",
        "isExpired": false,
        "totalAmount": "10012501",
        "details": [
          {
            "article": "Ley 24.449",
            "description": "Exceso de velocidad"
          }
        ],
        "issuingAuthority": "Buenos Aires",
        "infractionDate": "2026-01-15T12:00:00.000Z",
        "issueDate": "2026-01-16T12:00:00.000Z",
        "dueDate": "2026-02-15T12:00:00.000Z"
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
| `totalRecords` | string | Number of records returned by the source. |
| `infractions` | object[] | Traffic infraction records associated with the plate. |
| `infractions[].caseNumber` | string \| null | Case number. |
| `infractions[].actNumber` | string \| null | Act number. |
| `infractions[].status` | string \| null | Public status of the case. |
| `infractions[].isExpired` | boolean \| null | Whether the record is expired. |
| `infractions[].totalAmount` | string \| null | Total amount returned by the source. |
| `infractions[].details` | object[] | Articles and descriptions for the infraction. |

### Notes

- This endpoint is scoped to Buenos Aires traffic infraction records.
- `infractions` can be an empty array when the plate has no returned infractions.

Plaintext Markdown Reference

### Endpoint

```
GET https://api.verifik.co/v2/ar/buenos-aires/traffic-infractions
```

- Query params: `plate`
