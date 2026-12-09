# Desactivar un centro de costo

> Desactiva un centro de costo para que no se asigne a nuevas solicitudes. El historial de uso se conserva.

> Canonical docs: https://docs.verifik.co/verifik-es/resources/centros-de-costo/desactivar-un-centro-de-costo/
### Endpoint

**DELETE** `https://api.verifik.co/v2/cost-centers/{id}`

Desactiva un centro de costo. El registro no se borra: `active` pasa a `false` y el historial de uso sigue ligado a él. Las solicitudes nuevas ya no pueden usar este centro.

#### encabezados

| Nombre        | Valor              |
| ------------- | ------------------ |
| Content-Type  | `application/json` |
| Authorization | `Bearer <token>`   |

#### parámetros de ruta

#### `id`

**Tipo:** string
**Requerido:** Sí

El id del centro de costo que quieres desactivar.

### Ejemplo de solicitud

#### cURL

```bash
curl -X DELETE "https://api.verifik.co/v2/cost-centers/6acfbdda92451bac5d0a7ebe" \
  -H "Authorization: Bearer $VERIFIK_TOKEN"
```

#### Node.js

```javascript
const axios = require("axios");

const config = {
  method: "delete",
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

response = requests.delete(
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
    "active": false,
    "createdAt": "2026-10-14T17:37:30.469Z",
    "updatedAt": "2026-10-14T18:05:44.010Z"
  }
}
```

Envía `active: true` en [Actualizar un centro de costo](/verifik-es/resources/centros-de-costo/actualizar-un-centro-de-costo) para volver a activarlo.

## Respuestas de error

```json
{
  "message": "cost_center_not_found",
  "code": "NotFound"
}
```
