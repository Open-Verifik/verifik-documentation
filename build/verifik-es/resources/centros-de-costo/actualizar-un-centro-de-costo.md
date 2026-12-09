# Actualizar un centro de costo

> Cambia el nombre, el código, el país o el estado activo de un centro de costo.

> Canonical docs: https://docs.verifik.co/verifik-es/resources/centros-de-costo/actualizar-un-centro-de-costo/
### Endpoint

**PUT** `https://api.verifik.co/v2/cost-centers/{id}`

Actualiza un centro de costo. Envía solo los campos que quieres cambiar. Las solicitudes ya registradas conservan el centro de costo que tenían.

#### encabezados

| Nombre        | Valor              |
| ------------- | ------------------ |
| Content-Type  | `application/json` |
| Authorization | `Bearer <token>`   |

#### parámetros de ruta

#### `id`

**Tipo:** string
**Requerido:** Sí

El id del centro de costo.

#### parámetros del cuerpo

#### `name`

**Tipo:** string
**Requerido:** No

Nombre visible, hasta 120 caracteres.

#### `code`

**Tipo:** string
**Requerido:** No

Nuevo valor del header. Letras, números, `.`, `-` y `_`, hasta 60 caracteres. Único por cuenta.

#### `country`

**Tipo:** string
**Requerido:** No

Código de país ISO-2.

#### `active`

**Tipo:** boolean
**Requerido:** No

Usa `true` para reactivar un centro, o `false` para que no se asigne a nuevas solicitudes.

### Ejemplo de solicitud

#### cURL

```bash
curl -X PUT "https://api.verifik.co/v2/cost-centers/6acfbdda92451bac5d0a7ebe" \
  -H "Authorization: Bearer $VERIFIK_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"name":"Operación España","active":true}'
```

#### Node.js

```javascript
const axios = require("axios");

const config = {
  method: "put",
  url: "https://api.verifik.co/v2/cost-centers/6acfbdda92451bac5d0a7ebe",
  headers: {
    "Content-Type": "application/json",
    "Authorization": "Bearer YOUR_ACCESS_TOKEN"
  },
  data: {
    name: "Operación España",
    active: true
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

response = requests.put(
    "https://api.verifik.co/v2/cost-centers/6acfbdda92451bac5d0a7ebe",
    headers={
        "Authorization": f"Bearer {os.environ['VERIFIK_TOKEN']}",
        "Content-Type": "application/json",
    },
    json={"name": "Operación España", "active": True},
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
    "updatedAt": "2026-10-14T18:02:11.120Z"
  }
}
```

`data` es el [objeto centro de costo](/verifik-es/resources/centros-de-costo/el-objeto-centro-de-costo) actualizado.

## Respuestas de error

Id desconocido:

```json
{
  "message": "cost_center_not_found",
  "code": "NotFound"
}
```

Un `code` que otro centro de la cuenta ya usa:

```json
{
  "message": "cost_center_code_taken",
  "code": "Conflict"
}
```
