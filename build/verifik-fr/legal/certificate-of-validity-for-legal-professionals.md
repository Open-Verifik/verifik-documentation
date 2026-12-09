# 🇨🇴 Certificat de validité (professionnels du droit)

> Vérifiez la validité du certificat des professionnels du droit en Colombie (CC/CE, quality).

> Canonical docs: https://docs.verifik.co/verifik-fr/legal/certificate-of-validity-for-legal-professionals/
### Point d'accès

```
GET https://api.verifik.co/v2/co/rama/certificado/vigencia
```

Vérifie le **certificat et la validité** des professionnels du droit en Colombie. Envoyez **`documentType`** (**`CC`** ou **`CE`**), **`documentNumber`** et **`quality`** (par ex. `ABG`, `JUEZPAZ`, `LT`) en **query**. Le champ **`encalidad`** reprend la graphie de l’API.

### En-têtes

| Name | Value |
| --- | --- |
| Accept | `application/json` |
| Authorization | `Bearer <token>` |

### Paramètres

| name | type | required | description |
| --- | --- | --- | --- |
| `documentType` | string | yes | Uniquement `CC` ou `CE`. |
| `documentNumber` | string | yes | Numéro de document à interroger. |
| `quality` | string | yes | Code de catégorie (ex. `ABG`, `JUEZPAZ`, `LT`). |

### Requête

#### Node.js

```javascript
import axios from "axios";

const { data } = await axios.get("https://api.verifik.co/v2/co/rama/certificado/vigencia", {
	params: { documentType: "CC", documentNumber: "123456789", quality: "ABG" },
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

url = "https://api.verifik.co/v2/co/rama/certificado/vigencia"
headers = {"Accept": "application/json", "Authorization": f"Bearer {os.getenv('VERIFIK_TOKEN')}"}
params = {"documentType": "CC", "documentNumber": "123456789", "quality": "ABG"}
r = requests.get(url, headers=headers, params=params)
print(r.json())
```

### Réponse

#### 200

```json
{
	"data": {
		"certificado": "",
		"documentNumber": "123456789",
		"documentType": "CC",
		"encalidad": "Abogado",
		"estado": "Vigente",
		"fechaCreacion": "30/05/2014",
		"fechaExpedicion": "2014/05/30",
		"idHojaDeVida": "5757153a-0e73-e123-80f1-001234b16b17",
		"motivoNoVigencia": " - ",
		"numeroTarCarLice": "123456",
		"observacionesPenaAccesoria": null
	},
	"signature": {
		"dateTime": "April 5, 2024 2:17 PM",
		"message": "Certified by Verifik.co"
	},
	"id": "CHKEH"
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
	"message": "Erreur de validation (paramètre manquant ou invalide, ou documentType différent de CC/CE)."
}
```

### Remarques

- Seuls **`CC`** et **`CE`** sont acceptés pour **`documentType`** (pas de NIT).
