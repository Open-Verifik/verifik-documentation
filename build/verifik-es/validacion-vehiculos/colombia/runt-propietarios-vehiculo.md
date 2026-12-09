# RUNT - Propietarios de vehículo por placa

> Consulta un vehículo colombiano y sus registros de propiedad usando únicamente la placa.

> Canonical docs: https://docs.verifik.co/verifik-es/validacion-vehiculos/colombia/runt-propietarios-vehiculo/
Consulta los datos básicos de un vehículo colombiano y sus registros de propiedad usando únicamente la placa. Es útil para verificar titularidad, vincular vehículos y realizar procesos de debida diligencia.

### Endpoint

```
GET https://api.verifik.co/v2/co/runt/propietarios
```

La respuesta incluye `plate`, `brand`, `line`, `model` y un arreglo `owners` con identidad del propietario, período de propiedad, financiación, prenda y registro cuando estén disponibles. `GET /v2/co/runt/vehiculo/owners` es un alias legado del mismo handler; las integraciones nuevas deben usar `propietarios`.

### Headers

| Nombre | Valor |
| --- | --- |
| Accept | `application/json` |
| Authorization | `Bearer <token>` |

### Parámetros

| Nombre | Tipo | Obligatorio | Descripción | Ejemplo |
| --- | --- | --- | --- | --- |
| `plate` | string | Sí | Placa colombiana de 5 a 9 caracteres alfanuméricos. | `CRL299` |

### Solicitud

#### Node.js

```javascript
import axios from "axios";

const { data } = await axios.get("https://api.verifik.co/v2/co/runt/propietarios", {
	params: { plate: "CRL299" },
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

url = "https://api.verifik.co/v2/co/runt/propietarios"
headers = {"Accept": "application/json", "Authorization": f"Bearer {os.getenv('VERIFIK_TOKEN')}"}
response = requests.get(url, headers=headers, params={"plate": "CRL299"})
print(response.json())
```

### Respuesta

#### 200

```json
{
	"data": {
		"plate": "CRL299",
		"brand": "CHEVROLET",
		"line": "CRUZE",
		"model": "2012",
		"owners": [
			{
				"documentIssueDate": null,
				"documentNumber": "********",
				"documentType": "CC",
				"entity": "ENTIDAD FINANCIERA",
				"financingTime": 42.03,
				"financingType": "Prenda",
				"firstName": "PROPIETARIO",
				"fullName": "PROPIETARIO EJEMPLO",
				"lastName": "EJEMPLO",
				"ownerId": 10000001,
				"ownershipDuration": { "days": 23, "months": 6, "years": 8 },
				"ownershipEndDate": "2020-02-13T05:00:00.000+0000",
				"ownershipStartDate": "2011-07-21T05:00:00.000+0000",
				"pledge": "Prenda levantada",
				"registraduriaStatus": null,
				"vehicleRegistryNumber": "15514772"
			}
		]
	},
	"signature": {
		"dateTime": "September 8, 2026 11:00 PM",
		"message": "Certified by Verifik.co"
	},
	"id": "ABCDE"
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
	"message": "missing plate"
}
```

### Notas

- El código AppFeature es **`colombia_api_runt_owners`**.
- Usa **`CRL299`** en el sandbox.
- Los campos del propietario pueden ser `null` y `owners` puede contener varios registros históricos.
- **`GET /v2/co/runt/vehiculo/owners`** es un alias legado del mismo endpoint; no cambia el resultado ni el cobro.
