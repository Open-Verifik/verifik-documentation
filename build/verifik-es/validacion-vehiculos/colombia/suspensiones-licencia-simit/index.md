# SIMIT — Suspensiones de licencia

> Consulta suspensiones o cancelaciones de licencia de conducción en SIMIT por documento del titular.

> Canonical docs: https://docs.verifik.co/verifik-es/validacion-vehiculos/colombia/suspensiones-licencia-simit/
### Service URL

```
GET https://api.verifik.co/v2/co/simit/suspensiones
```

La documentación canónica de API (inventario de endpoint) está en la versión en inglés: página **`/vehicle-validation/colombia/simit-suspensiones`**. Esta página resume el contrato para audiencia hispana.

Servicio **SIMIT** para consultar **suspensiones o cancelaciones** de licencia de conducción (y datos asociados cuando la fuente los provee) usando **`documentType`** y **`documentNumber`**.

### Headers

| Name | Value |
| --- | --- |
| Accept | `application/json` |
| Authorization | `Bearer <token>` |

### Parámetros

| Name | Type | Required | Description |
| --- | --- | --- | --- |
| `documentType` | string | Sí | Tipo de documento del titular. Valores habituales: `CC`, `PA`, `CE`, `TI`, `RC`, `NIT`. |
| `documentNumber` | string | Sí | Número sin espacios ni signos. Si excede la longitud permitida, la API puede responder `409`. |

### Solicitud

#### Node.js

```javascript
import axios from "axios";

const { data } = await axios.get("https://api.verifik.co/v2/co/simit/suspensiones", {
	params: { documentType: "CC", documentNumber: "123456789" },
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

url = "https://api.verifik.co/v2/co/simit/suspensiones"
headers = {"Accept": "application/json", "Authorization": f"Bearer {os.getenv('VERIFIK_TOKEN')}"}
params = {"documentType": "CC", "documentNumber": "123456789"}
r = requests.get(url, headers=headers, params=params)
print(r.json())
```

### Respuesta

Igual estructura que la documentación en inglés (`200` / `404` / `409`). Los nombres de campos en `data` provienen de **SIMIT** y pueden variar frente al ejemplo.
