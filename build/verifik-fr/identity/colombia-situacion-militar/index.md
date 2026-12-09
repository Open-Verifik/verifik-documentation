# 🇨🇴 Colombie — Situation militaire

> Consultez la situation militaire en Colombie avec la cédula de ciudadanía (CC).

> Canonical docs: https://docs.verifik.co/verifik-fr/identity/colombia-situacion-militar/
### Point d'accès

```
GET https://api.verifik.co/v2/co/situacion-militar
```

Envoyez **`documentType=CC`** et **`documentNumber`** en **query**. Seule la **CC** (cédula de ciudadanía) est acceptée.

### En-têtes

| Name | Value |
| --- | --- |
| Accept | `application/json` |
| Authorization | `Bearer <token>` |

### Paramètres

| name | type | required | description |
| --- | --- | --- | --- |
| `documentType` | string | yes | Doit être `CC`. CE, PPT, etc. sont refusés sur cet endpoint. |
| `documentNumber` | string | yes | Numéro de la cédula à interroger. |

### Requête

#### Node.js

```javascript
import axios from "axios";

const { data } = await axios.get("https://api.verifik.co/v2/co/situacion-militar", {
	params: { documentType: "CC", documentNumber: "1121329661" },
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

url = "https://api.verifik.co/v2/co/situacion-militar"
headers = {"Accept": "application/json", "Authorization": f"Bearer {os.getenv('VERIFIK_TOKEN')}"}
params = {"documentType": "CC", "documentNumber": "1121329661"}
r = requests.get(url, headers=headers, params=params)
print(r.json())
```

### Réponse

#### 200

```json
{
	"data": {
		"adress": "Adresse ou texte d’orientation selon la source",
		"documentNumber": "1121329661",
		"documentType": "CC",
		"fullName": "NOM PRÉNOM",
		"place": "Texte de lieu du dossier",
		"remissSince": "Date ou texte de statut si applicable",
		"state": "Texte de situation militaire"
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
	"message": "Erreur de validation (paramètre manquant ou documentType différent de CC)."
}
```

Le champ `adress` reprend l’orthographe renvoyée par l’API.

### Remarques

- Seul **`CC`** est valide pour **`documentType`**.
- Le contenu des champs dépend du dossier auprès de la source officielle.
