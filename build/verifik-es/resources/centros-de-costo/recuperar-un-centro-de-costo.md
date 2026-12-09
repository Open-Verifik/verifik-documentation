# Consultar un centro de costo

> Consulta un centro de costo por su id.

> Canonical docs: https://docs.verifik.co/verifik-es/resources/centros-de-costo/recuperar-un-centro-de-costo/
### Endpoint

**GET** `https://api.verifik.co/v2/cost-centers/{id}`

Devuelve un centro de costo de tu cuenta, con su código, su país y si está activo.

#### encabezados

| Nombre        | Valor              |
| ------------- | ------------------ |
| Content-Type  | `application/json` |
| Authorization | `Bearer <token>`   |

#### parámetros de ruta

#### `id`

**Tipo:** string
**Requerido:** Sí

El id del centro de costo que recibiste al crearlo.

### Ejemplo de solicitud

#### cURL

```bash
curl "https://api.verifik.co/v2/cost-centers/6acfbdda92451bac5d0a7ebe" \
  -H "Authorization: Bearer $VERIFIK_TOKEN"
```

#### Node.js

```javascript
const axios = require("axios");

const config = {
  method: "get",
  url: "https://api.verifik.co/v2/cost-centers/6acfbdda92451bac5d0a7ebe",
  headers: {
    "Content-Type": "application/json",
    "Authorization": "Bearer YOUR_ACCESS_TOKEN"
  }
};

axios.request(config)
.then((response) => {
  console.log(JSON.stringify(response.data));
})
.catch((error) => {
  console.log(error);
});
```

#### Python

```python
import os
import requests

response = requests.get(
    "https://api.verifik.co/v2/cost-centers/6acfbdda92451bac5d0a7ebe",
    headers={"Authorization": f"Bearer {os.environ['VERIFIK_TOKEN']}"},
)

print(response.json())
```

### Ejemplo de respuesta

#### 200 OK

```json
{
  "data": {
    "_id": "6acfbdda92451bac5d0a7ebe",
    "client": "69c2b824295cd7d276e478ad",
    "name": "Operación España",
    "code": "SPAIN-OPS",
    "country": "ES",
    "active": true,
    "createdAt": "2026-10-14T17:37:30.469Z",
    "updatedAt": "2026-10-14T17:37:30.469Z"
  }
}
```

`data` es el [objeto centro de costo](/verifik-es/resources/centros-de-costo/el-objeto-centro-de-costo).

## Respuestas de error

```json
{
  "message": "cost_center_not_found",
  "code": "NotFound"
}
```
