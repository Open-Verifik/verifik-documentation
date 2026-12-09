# Peru - Vehicle Capture Order (SAT Lima)

> Look up a Lima SAT vehicle capture order by license plate via GET /v2/pe/vehiculo/captura-lima. A plate with no order still returns HTTP 200.
> Canonical docs: https://docs.verifik.co/vehicle-validation/peru/captura-lima/

### Endpoint

**GET** `https://api.verifik.co/v2/pe/vehiculo/captura-lima`

Check with Lima's tax authority (SAT) whether a vehicle plate has a capture order in the province of Lima. A plate with no order is a successful response: hasCaptureOrder is false and orders is empty. When an order exists, message carries the official SAT text and each item in orders includes concept, amount in soles, period, and docum…

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `plate` | `string` | Yes | — | Vehicle license plate, 5 to 8 letters or digits, without spaces. F1E120 has an order. V0R660 does not. |
| `force` | `boolean` | No | — | Optional. Pass true or 1 to skip the stored result and query SAT again. |

### Example Query

```json
{
  "plate": "F1E120",
  "force": "true"
}
```

### Sample Responses

#### No capture order

```json
{
  "data": {
    "hasCaptureOrder": false,
    "message": "El vehículo de placa V0R660 no tiene orden de captura en la provincia de Lima.",
    "orders": [],
    "plate": "V0R660",
    "reportDate": "17/11/2026"
  },
  "signature": {
    "message": "Certified by Verifik.co"
  }
}
```

#### Capture order

```json
{
  "data": {
    "hasCaptureOrder": true,
    "message": "El vehículo de placa F1E120 TIENE ORDEN DE CAPTURA por los siguientes conceptos:",
    "orders": [
      {
        "concept": "Imp. Vehicular",
        "amount": "S/ 505.86",
        "status": "",
        "period": "2016",
        "documentNumber": "11614986590",
        "date": "",
        "plate": "F1E120"
      }
    ],
    "plate": "F1E120",
    "reportDate": "17/11/2026"
  },
  "signature": {
    "message": "Certified by Verifik.co"
  }
}
```

#### 404

```json
{
  "code": "NotFound",
  "message": "Placa no encontrada"
}
```

#### 409

```json
{
  "code": "Endpoint_out_of_service",
  "message": "Endpoint_out_of_service"
}
```

### Notes

- The lookup covers the province of Lima only.
- Send `plate` without spaces or hyphens (5 to 8 alphanumeric characters).
- A plate without a capture order still returns **HTTP 200**. **404** is only for a plate that is not 5 to 8 letters or digits.
- `amount` is formatted in soles (`S/ 505.86`). `status` stays empty when SAT does not send a status.
- `F1E120` has a capture order. `V0R660` does not.
- When SAT cannot be queried, the API returns **409** with `Endpoint_out_of_service`.
- In **sandbox mode**, `ABC10001` has a capture order and `ABC10002` does not.

Plaintext Markdown Reference

### Endpoint

```
GET https://api.verifik.co/v2/pe/vehiculo/captura-lima
```

- Query params: `plate`, `force`
