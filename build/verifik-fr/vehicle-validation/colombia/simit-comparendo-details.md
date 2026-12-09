# 🇨🇴 SIMIT - Détail comparendo

> Détail d'un comparendo SIMIT via GET /v2/co/simit/comparendo.

> Canonical docs: https://docs.verifik.co/verifik-fr/vehicle-validation/colombia/simit-comparendo-details/
### Endpoint

```
https://api.verifik.co/v2/co/simit/comparendo
```

Ce service renvoie le **détail d'un comparendo SIMIT** lorsque vous fournissez le document, le numéro de comparendo et l'identifiant de l'organisme de transit. Il complète l'endpoint de **liste** [SIMIT - Amendes](/vehicle-validation/colombia/simit-fines) (`GET /v2/co/simit/comparendos`).

### En-têtes

| Name | Value |
| --- | --- |
| Accept | `application/json` |
| Authorization | `Bearer <token>` |

### Paramètres

| Name | Type | Required | Description |
| --- | --- | --- | --- |
| `documentType` | string | Yes | `CC`, `CE`, `PA`, `PPT`, `NIT`, `RC`, `TI`. |
| `documentNumber` | string | Yes | Numéro de document sans espaces. |
| `numeroComparendo` | string | Yes | Numéro de comparendo SIMIT. |
| `idOrganismoTransito` | string | Yes | Identifiant organismo de tránsito. |

### Requête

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

### Réponse

#### 200

```json
{
  "data": {
    "numeroComparendo": "2561200100010000000001",
    "idOrganismoTransito": "25612100",
    "direccionComparendo": "CARRERA 43A CON CALLE 10 EL POBLADO",
    "infractorComparendo": "ANDRES ACOSTA",
    "tipoVehiculo": "AUTOMOVIL",
    "servicioVehiculo": "Particular"
  },
  "signature": { "message": "Certified by Verifik.co" }
}
```

#### 404

```json
{ "code": "NotFound", "message": "Record not found." }
```

### Remarques

- Pour **lister** les comparendos : [SIMIT - Amendes](/vehicle-validation/colombia/simit-fines).
- Sandbox : CC `10000001`–`10000010` ; `90040401` → 404.
