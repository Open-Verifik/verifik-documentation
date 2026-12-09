# 🇨🇴 Colombie — SIGEP par nom

> Recherche dans le répertoire SIGEP par nom complet (fonction publique / contractants).

> Canonical docs: https://docs.verifik.co/verifik-fr/legal/sigep-public-servant-by-name/
### Point d'accès

```
GET https://api.verifik.co/v2/co/sigep/name
```

Paramètre **`fullName`**. Avec **numéro de document**, préférez [SIGEP par document](/verifik-fr/legal/sigep-public-servant-by-number).

### En-têtes

| Name | Value |
| --- | --- |
| Accept | `application/json` |
| Authorization | `Bearer <token>` |

### Paramètres

| name | type | required | description |
| --- | --- | --- | --- |
| `fullName` | string | yes | Nom complet à rechercher. |

### Requête

#### Node.js

```javascript
import axios from "axios";

const { data } = await axios.get("https://api.verifik.co/v2/co/sigep/name", {
	params: { fullName: "FRANCIA ELENA MARQUEZ MINA" },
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

url = "https://api.verifik.co/v2/co/sigep/name"
headers = {"Accept": "application/json", "Authorization": f"Bearer {os.getenv('VERIFIK_TOKEN')}"}
params = {"fullName": "FRANCIA ELENA MARQUEZ MINA"}
r = requests.get(url, headers=headers, params=params)
print(r.json())
```

### Réponse

#### 200

```json
{
	"data": {
		"fullName": "FRANCIA ELENA MARQUEZ MINA",
		"legend": "",
		"records": []
	},
	"signature": {
		"message": "Certified by Verifik.co",
		"dateTime": "October 27, 2025 8:46 AM"
	},
	"id": "4ROH0"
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
	"message": "missing fullName\n"
}
```

### Remarques

- **`fullName`** requis (sinon **409**).
- **200** avec **`records`** vide possible.
- Indisponibilité SIGEP : **409** `Endpoint_out_of_service`.
