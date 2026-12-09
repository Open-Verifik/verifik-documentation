# 🇨🇴 Colombie — Détail d’un procès judiciaire

> Obtenez le détail d’un dossier en Colombie à partir du numéro de procédure (Rama Judicial).

> Canonical docs: https://docs.verifik.co/verifik-fr/legal/retrieve-details-of-a-legal-process-by-number/
### Point d'accès

```
GET https://api.verifik.co/v2/co/rama/proceso
```

Ajoutez **`processNumber`** comme **dernier segment d’URL**. En pratique, le **`llaveProceso`** renvoyé par [Procès judiciaires](/verifik-fr/legal/colombian-legal-processes).

### En-têtes

| Name | Value |
| --- | --- |
| Accept | `application/json` |
| Authorization | `Bearer <token>` |

### Paramètres

| name | type | required | description |
| --- | --- | --- | --- |
| `processNumber` | string | yes | Paramètre de chemin (min. 7 caractères). |

### Requête

#### Node.js

```javascript
import axios from "axios";

const processNumber = "18738473";

const { data } = await axios.get(
	`https://api.verifik.co/v2/co/rama/proceso/${processNumber}`,
	{
		headers: {
			Accept: "application/json",
			Authorization: `Bearer ${process.env.VERIFIK_TOKEN}`,
		},
	},
);
console.log(data);
```

#### Python

```python
import os, requests

process_number = "18738473"
url = f"https://api.verifik.co/v2/co/rama/proceso/{process_number}"
headers = {
    "Accept": "application/json",
    "Authorization": f"Bearer {os.getenv('VERIFIK_TOKEN')}",
}
r = requests.get(url, headers=headers)
print(r.json())
```

### Réponse

#### 200

```json
{
	"data": {
		"processNumber": "18738473",
		"details": {},
		"subjects": [],
		"actions": []
	},
	"signature": {
		"message": "Certified by Verifik.co",
		"dateTime": "August 30, 2022 1:26 PM"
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
	"message": "\"processNumber\" length must be at least 7 characters long"
}
```

### Remarques

- **`processNumber`** est un segment de **chemin** (l’UI peut afficher un champ nommé ainsi).
- **409** indique souvent un paramètre manquant ou trop court.
