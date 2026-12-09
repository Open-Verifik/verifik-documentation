# Crear un centro de costo

> Crea un centro de costo con un nombre visible, un código único y un país ISO-2.

> Canonical docs: https://docs.verifik.co/verifik-es/resources/centros-de-costo/crear-un-centro-de-costo/
### Endpoint

**POST** `https://api.verifik.co/v2/cost-centers`

Crea un centro de costo en tu cuenta. Administrar centros de costo no consume créditos.

#### encabezados

| Nombre        | Valor              |
| ------------- | ------------------ |
| Content-Type  | `application/json` |
| Authorization | `Bearer <token>`   |

#### parámetros del cuerpo

#### `name`

**Tipo:** string
**Requerido:** Sí

Nombre visible, hasta 120 caracteres.

#### `code`

**Tipo:** string
**Requerido:** Sí

Valor que enviarás en `x-cost-center`. Letras, números, `.`, `-` y `_`, hasta 60 caracteres. Único por cuenta.

#### `country`

**Tipo:** string
**Requerido:** Sí

Código de país ISO-2, por ejemplo `ES`.

#### `active`

**Tipo:** boolean
**Requerido:** No

Por defecto, `true`.

### Ejemplo de solicitud

#### cURL

```bash
curl -X POST "https://api.verifik.co/v2/cost-centers" \
  -H "Authorization: Bearer $VERIFIK_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"name":"Operación España","code":"SPAIN-OPS","country":"ES"}'
```

#### Node.js

```javascript
const axios = require("axios");

const config = {
  method: "post",
  url: "https://api.verifik.co/v2/cost-centers",
  headers: {
    "Content-Type": "application/json",
    "Authorization": "Bearer YOUR_ACCESS_TOKEN"
  },
  data: {
    name: "Operación España",
    code: "SPAIN-OPS",
    country: "ES"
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

response = requests.post(
    "https://api.verifik.co/v2/cost-centers",
    headers={
        "Authorization": f"Bearer {os.environ['VERIFIK_TOKEN']}",
        "Content-Type": "application/json",
    },
    json={"name": "Operación España", "code": "SPAIN-OPS", "country": "ES"},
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

Un código que ya existe en la cuenta:

```json
{
  "message": "cost_center_code_taken",
  "code": "Conflict"
}
```

Un campo ausente o inválido, como `name`, `code` o `country`:

```json
{
  "message": "\"name\" is required",
  "code": "MissingParameter"
}
```
