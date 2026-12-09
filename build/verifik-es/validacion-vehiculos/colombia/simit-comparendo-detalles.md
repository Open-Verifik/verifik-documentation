# SIMIT - Detalles de comparendo

> Obtén información detallada de un comparendo SIMIT específico mediante GET /v2/co/simit/comparendo.

> Canonical docs: https://docs.verifik.co/verifik-es/validacion-vehiculos/colombia/simit-comparendo-detalles/
### Endpoint

```
https://api.verifik.co/v2/co/simit/comparendo
```

El servicio de **Detalles de comparendo SIMIT** devuelve **información detallada de un comparendo** cuando proporciona el documento, el número de comparendo y el identificador del organismo de tránsito. Complementa el endpoint de **listado** [SIMIT - Multas](/verifik-es/validacion-vehiculos/colombia/multas-simit) (`GET /v2/co/simit/comparendos`), que devuelve todos los comparendos de una persona.

Úselo para **verificación de multas**, **revisión de disputas** y **cumplimiento de flotas**.

### Headers

| Name | Value |
| --- | --- |
| Accept | `application/json` |
| Authorization | `Bearer <token>` |

### Parámetros

| Name | Type | Required | Description |
| --- | --- | --- | --- |
| `documentType` | string | Yes | Tipo de documento. Valores válidos: `CC`, `CE`, `PA`, `PPT`, `NIT`, `RC`, `TI`. |
| `documentNumber` | string | Yes | Número de documento a consultar, sin espacios ni puntos. |
| `numeroComparendo` | string | Yes | Número de comparendo SIMIT. |
| `idOrganismoTransito` | string | Yes | Identificador del organismo de tránsito en SIMIT. |

### Solicitud

#### Node.js

```javascript
import axios from "axios";

const { data } = await axios.get("https://api.verifik.co/v2/co/simit/comparendo", {
  params: {
    documentType: "CC",
    documentNumber: "10000001",
    numeroComparendo: "2561200100010000000001",
    idOrganismoTransito: "25612100",
  },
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

url = "https://api.verifik.co/v2/co/simit/comparendo"
headers = {"Accept": "application/json", "Authorization": f"Bearer {os.getenv('VERIFIK_TOKEN')}"}
params = {
    "documentType": "CC",
    "documentNumber": "10000001",
    "numeroComparendo": "2561200100010000000001",
    "idOrganismoTransito": "25612100",
}
r = requests.get(url, headers=headers, params=params)
print(r.json())
```

### Respuesta

#### 200

```json
{
  "data": {
    "numeroComparendo": "2561200100010000000001",
    "idOrganismoTransito": "25612100",
    "documentType": "CC",
    "documentNumber": "10000001",
    "direccionComparendo": "CARRERA 43A CON CALLE 10 EL POBLADO",
    "infractorComparendo": "ANDRES ACOSTA",
    "tipoVehiculo": "AUTOMOVIL",
    "servicioVehiculo": "Particular"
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
  "message": "\"numeroComparendo\" is required"
}
```

### Notas

- Para **listar** todos los comparendos de un documento, use **`GET /v2/co/simit/comparendos`** ([SIMIT - Multas](/verifik-es/validacion-vehiculos/colombia/multas-simit)).
- **Sandbox:** `documentNumber` **`10000001`**–**`10000010`** con comparendo/organismo coincidentes; **`90040401`** → **404**.
- La **disponibilidad** del portal SIMIT y el manejo de **captcha** dependen del entorno.
