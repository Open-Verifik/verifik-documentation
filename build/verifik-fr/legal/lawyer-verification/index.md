# 🇨🇴 Colombie — Recherche d’avocats

> Interrogez le registre public des avocats en Colombie (CC, CE ou NIT).

> Canonical docs: https://docs.verifik.co/verifik-fr/legal/lawyer-verification/
### Point d'accès

```
GET https://api.verifik.co/v2/co/rama/abogados
```

Envoyez **`documentType`** (`CC`, `CE` ou `NIT`) et **`documentNumber`** en **query**. Les fiches sont dans le tableau **`results`**.

### En-têtes

| Name | Value |
| --- | --- |
| Accept | `application/json` |
| Authorization | `Bearer <token>` |

### Paramètres

| name | type | required | description |
| --- | --- | --- | --- |
| `documentType` | string | yes | `CC`, `CE` ou `NIT`. |
| `documentNumber` | string | yes | Numéro à interroger. |

### Requête

#### Node.js

```javascript
import axios from "axios";

const { data } = await axios.get("https://api.verifik.co/v2/co/rama/abogados", {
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

url = "https://api.verifik.co/v2/co/rama/abogados"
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
		"documentNumber": "123456789",
		"documentType": "CC",
		"firstName": "María",
		"fullName": "María González López",
		"lastName": "González López",
		"results": [
			{
				"documentNumber": "123456789",
				"documentTypeName": "Cédula de ciudadanía",
				"firstName": "María",
				"lastName": "González López",
				"statusName": "Vigente",
				"tarcarliceNumber": "987654"
			}
		]
	},
	"signature": {
		"message": "Certified by Verifik.co",
		"dateTime": "April 20, 2026 10:00 AM"
	},
	"id": "ABC12"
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
	"message": "Erreur de validation (documentType doit être CC, NIT ou CE)."
}
```

### Remarques

- Seuls **`CC`**, **`CE`** et **`NIT`** sont acceptés pour **`documentType`**.
