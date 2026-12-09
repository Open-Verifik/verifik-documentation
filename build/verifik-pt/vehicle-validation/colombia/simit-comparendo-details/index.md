# 🇨🇴 SIMIT - Detalhes comparendo

> Detalhe de um comparendo SIMIT via GET /v2/co/simit/comparendo.

> Canonical docs: https://docs.verifik.co/verifik-pt/vehicle-validation/colombia/simit-comparendo-details/
### Endpoint

```
https://api.verifik.co/v2/co/simit/comparendo
```

Este serviço retorna o **detalhe de um comparendo SIMIT** quando você informa documento, número do comparendo e ID do órgão de trânsito. Complementa o endpoint de **lista** [SIMIT - Multas](/vehicle-validation/colombia/simit-fines) (`GET /v2/co/simit/comparendos`).

### Cabeçalhos

| Name | Value |
| --- | --- |
| Accept | `application/json` |
| Authorization | `Bearer <token>` |

### Parâmetros

| Name | Type | Required | Description |
| --- | --- | --- | --- |
| `documentType` | string | Yes | `CC`, `CE`, `PA`, `PPT`, `NIT`, `RC`, `TI`. |
| `documentNumber` | string | Yes | Número do documento sem espaços. |
| `numeroComparendo` | string | Yes | Número do comparendo SIMIT. |
| `idOrganismoTransito` | string | Yes | ID do órgão de trânsito. |

### Requisição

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

### Resposta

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

### Notas

- Para **listar** comparendos: [SIMIT - Multas](/vehicle-validation/colombia/simit-fines).
- Sandbox: CC `10000001`–`10000010`; `90040401` → 404.
