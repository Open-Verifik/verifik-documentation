# Buenos Aires Technical Inspection

> Check Buenos Aires vehicle technical inspection history by Argentine license plate.
> Canonical docs: https://docs.verifik.co/vehicle-validation/argentina/buenos-aires-technical-inspection/

### Endpoint

**GET** `https://api.verifik.co/v2/ar/buenos-aires/technical-inspection`

Use this endpoint to check Buenos Aires vehicle technical inspection history by license plate. The response returns inspection records with verification identifiers, verification and expiration dates, result type, sticker number, comments, vehicle brand and model, and inspection plant name.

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
        "verificationId": "10000001",
        "verificationDate": "2026-01-15 10:30:00",
        "resultTypeId": "2",
        "comments": "Observada",
        "stickerNumber": "OB-10000001",
        "expirationDate": "2027-01-15",
        "isReverification": false,
        "brand": "TOYOTA",
        "model": "COROLLA",
        "plantName": "Planta VTV Buenos Aires"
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
| `totalRecords` | string | Number of technical inspection records returned. |
| `inspections` | object[] | Technical inspection records. |
| `inspections[].verificationId` | string \| null | Verification identifier. |
| `inspections[].verificationDate` | string \| null | Inspection verification date. |
| `inspections[].resultTypeId` | string \| null | Result type identifier returned by the source. |
| `inspections[].stickerNumber` | string \| null | Inspection sticker number. |
| `inspections[].expirationDate` | string \| null | Inspection expiration date. |
| `inspections[].brand` | string \| null | Vehicle brand. |
| `inspections[].model` | string \| null | Vehicle model. |
| `inspections[].plantName` | string \| null | Inspection plant name. |

### Notes

- This endpoint is scoped to Buenos Aires technical inspection records.
- Date fields are normalized where the source returns a recognizable day/month/year value.

Plaintext Markdown Reference

### Endpoint

```
GET https://api.verifik.co/v2/ar/buenos-aires/technical-inspection
```

- Query params: `plate`
