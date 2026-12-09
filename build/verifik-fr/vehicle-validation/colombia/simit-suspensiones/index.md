# SIMIT — Suspensions de permis

> Vérifie dans le SIMIT colombien les suspensions ou annulations de permis de conduire par pièce d’identité.

> Canonical docs: https://docs.verifik.co/verifik-fr/vehicle-validation/colombia/simit-suspensiones/
### Endpoint

```
GET https://api.verifik.co/v2/co/simit/suspensiones
```

Interroge le **SIMIT** pour connaître les **suspensions ou annulations** du permis de conduire (et données associées lorsque la source les fournit). Identifie le titulaire avec **`documentType`** et **`documentNumber`**.

### En-têtes

| Nom | Valeur |
| --- | --- |
| Accept | `application/json` |
| Authorization | `Bearer <token>` |

### Paramètres

| Nom | Type | Obligatoire | Description |
| --- | --- | --- | --- |
| `documentType` | string | Oui | Type de pièce du titulaire : `CC`, `PA`, `CE`, `TI`, `RC`, `NIT`, etc. |
| `documentNumber` | string | Oui | Numéro sans espaces ni ponctuation. Une longueur excessive peut renvoyer `409`. |

### Requête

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

### Réponse

#### 200

```json
{
	"data": {
		"documentType": "CC",
		"documentNumber": "123456789",
		"firstName": "JUAN CARLOS",
		"lastName": "PEREZ LOPEZ",
		"fullName": "JUAN CARLOS PEREZ LOPEZ",
		"suspensiones": [
			{
				"numeroResolucion": "RES-2024-000123",
				"fechaSuspension": "2024/03/15",
				"estado": "VIGENTE",
				"motivo": "Sanción por acumulación de puntos"
			}
		]
	},
	"signature": {
		"message": "Certified by Verifik.co",
		"dateTime": "April 8, 2026 11:00 PM"
	},
	"id": "IDNT1"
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
	"message": "missing documentType. missing documentNumber"
}
```

### Notes

- Le **SIMIT** est le registre national colombien des infractions et sanctions routières.
- La structure exacte de **`data`** dépend du téléchargement **SIMIT** (l’exemple est indicatif).
