# Impuestos en Bogotá

> Servicio de impuestos de vehículos de Bogotá
> Canonical docs: https://docs.verifik.co/verifik-es/vehicle-validation/colombia/taxes-in-bogota/

### Endpoint

**GET** `https://api.verifik.co/v2/co/bogota/impuestos`

Servicio de impuestos de vehículos de Bogotá

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `plate` | `string` | Yes | — | Placa del vehículo a consultar. Example: `ABC123`. |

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
    "plate": "ABC123",
    "taxes": {
      "amount": "150000",
      "status": "PAGADO",
      "year": "2024"
    }
  },
  "signature": {
    "dateTime": "January 16, 2024 3:44 PM",
    "message": "Certified by Verifik.co"
  }
}
```

Este servicio te permite consultar información sobre impuestos de vehículos en Bogotá, Colombia.

Referencia Markdown en texto plano

### Endpoint

```
GET https://api.verifik.co/v2/co/bogota/impuestos
```

- Query params: `plate`
