# Medellín - Multas de tránsito

> Consulta multas y comparendos locales de vehículos en Medellín mediante GET /v2/co/medellin/vehicle/fines.
> Canonical docs: https://docs.verifik.co/verifik-es/validacion-vehiculos/colombia/medellin-multas-vehiculo/

### Endpoint

**GET** `https://api.verifik.co/v2/co/medellin/vehicle/fines`

El servicio de Multas de tránsito en Medellín devuelve multas y comparendos locales para una placa en Medellín, Colombia, incluyendo filas de infracciones, montos e infractores cuando estén disponibles. Úselo para cumplimiento municipal, gestión de flotas y debida diligencia vehicular en Medellín.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `plate` | `string` | Yes | — | Placa (5–8 caracteres), sin espacios ni puntos. Example: `ABC10001`. |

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

### Notas

- **Sandbox:** placas **`ABC10001`**–**`ABC10010`**; **`ERR404`** → **404**.
- Solo cubre **Medellín**; para SIMIT nacional ver [SIMIT - Multas](/verifik-es/validacion-vehiculos/colombia/multas-simit).
- La **disponibilidad** del portal municipal puede variar.

Referencia Markdown en texto plano

### Endpoint

```
GET https://api.verifik.co/v2/co/medellin/vehicle/fines
```

- Query params: `plate`
