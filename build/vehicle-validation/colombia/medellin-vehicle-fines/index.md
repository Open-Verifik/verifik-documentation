# Medellín - Transit Fines

> Query local traffic fines and subpoenas for vehicles registered in Medellín via GET /v2/co/medellin/vehicle/fines.
> Canonical docs: https://docs.verifik.co/vehicle-validation/colombia/medellin-vehicle-fines/

### Endpoint

**GET** `https://api.verifik.co/v2/co/medellin/vehicle/fines`

The Medellín Transit Fines service returns local traffic fines and subpoenas for a vehicle plate in Medellín, Colombia, including infraction rows, amounts, and offender details when available. Use it for municipal compliance, fleet management, and vehicle due diligence limited to Medellín mobility records.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `plate` | `string` | Yes | — | License plate (5–8 characters), without spaces or points. Example: `ABC10001`. |

### Example Query

```json
{
  "plate": "ABC10001"
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "plate": "ABC10001",
    "informacionComparendo": [
      {
        "numeroComparendo": "MDL202400000001",
        "placa": "ABC10001",
        "fecha": "15/01/2024",
        "valor": 180000,
        "estado": "Pendiente",
        "codigoInfraccion": "C29",
        "descripcionInfraccion": "Transitar en sitios prohibidos."
      }
    ],
    "valorTotalAdeudado": 180000,
    "valorTotalPago": 0
  },
  "signature": {
    "dateTime": "January 16, 2024 3:44 PM",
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
  "message": "\"plate\" is required"
}
```

### Notes

- **Sandbox mode:** plates **`ABC10001`**–**`ABC10010`** return fixed fixtures; **`ERR404`** returns **404**.
- This endpoint covers **Medellín only**; for national SIMIT data see [SIMIT - Fines](/vehicle-validation/colombia/simit-fines).
- Municipal portal **availability** may vary; outages can return **5xx** errors.

Plaintext Markdown Reference

### Endpoint

```
GET https://api.verifik.co/v2/co/medellin/vehicle/fines
```

- Query params: `plate`
