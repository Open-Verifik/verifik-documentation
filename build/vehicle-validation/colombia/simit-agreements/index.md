# SIMIT - Agreements

> SIMIT payment agreements for traffic violations service
> Canonical docs: https://docs.verifik.co/vehicle-validation/colombia/simit-agreements/

### Endpoint

**GET** `https://api.verifik.co/v2/co/simit/acuerdos`

The SIMIT Agreements Service provides an efficient method for retrieving payment agreements related to traffic violations in Colombia's SIMIT system. By querying the service with relevant details, users can obtain comprehensive information about payment agreements including infractor details, resolution numbers, and amounts due.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentType` | `string` | Yes | — | Document type. Valid parameters: CC, PA, CE, TI, RC. |
| `documentNumber` | `string` | Yes | — | Document number to consult, without spaces or points. Example: `123456789`. |

### Example Query

```json
{
  "documentType": "CC",
  "documentNumber": "123456789"
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "acuerdosPagos": [
      {
        "estadosResoluciones": "Acuerdo de pago",
        "fechaComparendo": "1900/01/01",
        "fechaResolucion": "2018/07/05",
        "noComparendo": "NO REPORTADO",
        "nombresInfractores": "PEPE SALGADO",
        "permitePago": "N",
        "resoluciones": "0003030",
        "secretarias": "Barrancabermeja",
        "total": "558864.0"
      }
    ]
  },
  "signature": {
    "message": "Certified by Verifik.co",
    "dateTime": "March 3, 2022 12:11 PM"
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
  "message": "missing documentType. missing documentNumber"
}
```

### Notes

- SIMIT Agreements allow violators to pay traffic fines in installments.
- "Acuerdo de pago" status indicates an active payment agreement.
- `permitePago: "N"` means payment is not currently allowed.
- Amounts are provided in Colombian Pesos (COP).
- Resolution numbers are used to track specific agreements.

Plaintext Markdown Reference

### Endpoint

```
GET https://api.verifik.co/v2/co/simit/acuerdos
```

- Query params: `documentType`, `documentNumber`
