# Medellín - Multas de tránsito

> Consulta multas y comparendos locales de vehículos en Medellín mediante GET /v2/co/medellin/vehicle/fines.

> Canonical docs: https://docs.verifik.co/verifik-es/validacion-vehiculos/colombia/medellin-multas-vehiculo/
### Endpoint

```
https://api.verifik.co/v2/co/medellin/vehicle/fines
```

El servicio de **Multas de tránsito en Medellín** devuelve **multas y comparendos locales** para una placa en **Medellín, Colombia**, incluyendo filas de infracciones, montos e infractores cuando estén disponibles. Úselo para **cumplimiento municipal**, **gestión de flotas** y **debida diligencia** vehicular en Medellín.

Campos habituales: **`plate`**, **`informacionComparendo`**, **`valorTotalAdeudado`** y arrays relacionados.

### Headers

| Name | Value |
| --- | --- |
| Accept | `application/json` |
| Authorization | `Bearer <token>` |

### Parámetros

| Name | Type | Required | Description |
| --- | --- | --- | --- |
| `plate` | string | Yes | Placa (5–8 caracteres), sin espacios ni puntos. |

### Solicitud

#### Node.js

```javascript
import axios from "axios";

const { data } = await axios.get("https://api.verifik.co/v2/co/medellin/vehicle/fines", {
  params: { plate: "ABC10001" },
  headers: {
    Accept: "application/json",
    Authorization: `Bearer ${process.env.VERIFIK_TOKEN}`,
  },
});
console.log(data);
```

#### Python

```python
import os, requests

url = "https://api.verifik.co/v2/co/medellin/vehicle/fines"
headers = {"Accept": "application/json", "Authorization": f"Bearer {os.getenv('VERIFIK_TOKEN')}"}
params = {"plate": "ABC10001"}
r = requests.get(url, headers=headers, params=params)
print(r.json())
```

### Respuesta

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
