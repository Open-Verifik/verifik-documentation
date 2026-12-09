# 🇨🇴 Colombie — SIGEP par document

> Interrogez le répertoire SIGEP (fonction publique / contractants) avec CC ou NIT.

> Canonical docs: https://docs.verifik.co/verifik-fr/legal/sigep-public-servant-by-number/
### Point d'accès

```
GET https://api.verifik.co/v2/co/sigep/number
```

Requête avec **`documentType`** et **`documentNumber`**. Pour une recherche par **nom complet**, utilisez [SIGEP par nom](/verifik-fr/legal/sigep-public-servant-by-name).

### En-têtes

| Name | Value |
| --- | --- |
| Accept | `application/json` |
| Authorization | `Bearer <token>` |

### Paramètres

| name | type | required | description |
| --- | --- | --- | --- |
| `documentType` | string | yes | **`CC`** ou **`NIT`** (validation API). |
| `documentNumber` | string | yes | Sans espaces ni ponctuation. |

### Requête

#### Node.js

```javascript
import axios from "axios";

const { data } = await axios.get("https://api.verifik.co/v2/co/sigep/number", {
	params: { documentType: "CC", documentNumber: "34503110" },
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

url = "https://api.verifik.co/v2/co/sigep/number"
headers = {"Accept": "application/json", "Authorization": f"Bearer {os.getenv('VERIFIK_TOKEN')}"}
params = {"documentType": "CC", "documentNumber": "34503110"}
r = requests.get(url, headers=headers, params=params)
print(r.json())
```

### Réponse

#### 200

```json
{
	"data": {
		"fullName": "FRANCIA ELENA MARQUEZ MINA",
		"documentType": "CC",
		"documentNumber": "34503110",
		"records": [],
		"legend": ""
	},
	"signature": {
		"message": "Certified by Verifik.co",
		"dateTime": "October 27, 2025 8:49 AM"
	},
	"id": "VMH0I"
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
	"message": "documentType must be one of: [CC,NIT]"
}
```

### Remarques

- **`documentType`** : **`CC`** ou **`NIT`** uniquement.
- Réponse **200** possible avec **`records`** vide.
