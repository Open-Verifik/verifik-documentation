# Vehicle Fines Check

> Bogotá vehicle fines service
> Canonical docs: https://docs.verifik.co/vehicle-validation/colombia/bogota-vehicle-fines/

### Endpoint

**GET** `https://api.verifik.co/v2/co/bogota/vehicle/fines`

This service allows you to check fines associated with a vehicle in Bogotá, Colombia, using its license plate number. The response provides detailed information including fine type, status, number, dates, and payment details.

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
    "fines": [
      {
        "type": "Comparendo - comparendera",
        "status": "vigente",
        "number": "11001000000035429360",
        "plate": "ABC123",
        "impositionDate": "14/11/2022",
        "notificationDate": "14/11/2022",
        "balance": "468500",
        "discountValue": "0",
        "pendingBalance": "549500",
        "interest": "81000",
        "total": "549500",
        "totalCollections": "0",
        "impositionMedium": "Control en vía apoyado en dispositivos móviles",
        "courseAttendanceMessage": null,
        "installmentNumber": "0",
        "installmentStatus": null,
        "installmentCount": "0",
        "documentType": "C",
        "documentNumber": "123456789",
        "name": "MATEO VERIFIK",
        "moratoryInterest": "0"
      }
    ],
    "plate": "ABC123"
  },
  "signature": {
    "message": "Certified by Verifik.co",
    "dateTime": "July 3, 2024 4:03 PM"
  },
  "id": "Y5GS6"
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

- Fine status "vigente" indicates the fine is currently active and requires payment.
- The `total` field includes the original fine amount plus any accumulated interest.
- Use the `number` field to reference specific fines for payment or appeals.

Plaintext Markdown Reference

### Endpoint

```
GET https://api.verifik.co/v2/co/bogota/vehicle/fines
```

- Query params: `plate`
