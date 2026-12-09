# SIMIT - Resolutions

> SIMIT traffic violation resolutions service
> Canonical docs: https://docs.verifik.co/vehicle-validation/colombia/simit-resolutions/

### Endpoint

**GET** `https://api.verifik.co/v2/co/simit/resoluciones`

The SIMIT Resolutions Service provides access to detailed information about traffic violation resolutions for a specific person or company in Colombia. This service returns data including the name of the infractor, the resolution status, the date of the resolution, and the amount owed.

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
    "resoluciones": [
      {
        "estadosResoluciones": "Pendiente de pago",
        "fechaComparendo": "20190503",
        "fechaResolucion": "20191001",
        "nombresInfractores": "PEPE SALGADO",
        "NúmeroComparendo": "99999999000000000936",
        "resoluciones": "S709332197",
        "secretarias": "Barrancabermeja",
        "total": "146770.0"
      }
    ]
  },
  "signature": {
    "message": "Certified by Verifik.co",
    "dateTime": "March 3, 2022 4:09 PM"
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

- SIMIT Resolutions are official decisions regarding traffic violations.
- "Pendiente de pago" status indicates the resolution is pending payment.
- Resolution numbers are used to track specific administrative decisions.
- Amounts are provided in Colombian Pesos (COP).

Plaintext Markdown Reference

### Endpoint

```
GET https://api.verifik.co/v2/co/simit/resoluciones
```

- Query params: `documentType`, `documentNumber`
