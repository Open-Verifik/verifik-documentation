# 🇨🇴 Colombie — Certificat de validité de cédula (Registraduría)

> Certificat officiel de validité de la cédula colombienne (CC) via numéro et date d’émission.

> Canonical docs: https://docs.verifik.co/verifik-fr/identity/colombia-registraduria-certificate/
### Point d'accès

```
GET https://api.verifik.co/v2/co/registraduria/certificado
```

Titulaires **CC** uniquement. Production exige **`documentType=CC`**, **`documentNumber`** et **`date`** (`DD/MM/YYYY`). Les mêmes champs sont acceptés en **`POST`** JSON.

### En-têtes

| Name | Value |
| --- | --- |
| Accept | `application/json` |
| Authorization | `Bearer <token>` |

### Paramètres

| name | type | required | description |
| --- | --- | --- | --- |
| `documentType` | string | oui | Doit être **`CC`**. |
| `documentNumber` | string | oui | Numéro CC sans espaces ni ponctuation. |
| `date` | string | oui | **Date d’émission** du document **`DD/MM/YYYY`**. |

### Requête

#### Node.js

```javascript
import axios from "axios";

const { data } = await axios.get("https://api.verifik.co/v2/co/registraduria/certificado", {
	params: { documentType: "CC", documentNumber: "123456789", date: "10/10/2020" },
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

url = "https://api.verifik.co/v2/co/registraduria/certificado"
headers = {"Accept": "application/json", "Authorization": f"Bearer {os.getenv('VERIFIK_TOKEN')}"}
params = {"documentType": "CC", "documentNumber": "123456789", "date": "10/10/2020"}
r = requests.get(url, headers=headers, params=params)
print(r.json())
```

### Réponse

#### 200

```json
{
	"data": {
		"codigoVerificacion": "ABC123XYZ",
		"novedad": "VIGENTE",
		"pdfBase64": "JVBERi0xLjQK...",
		"documento": {
			"cedula": "123456789",
			"fechaExpedicion": "10/10/2020",
			"lugarExpedicion": "BOGOTA D.C.",
			"nombre": "JUAN PEREZ"
		}
	},
	"signature": {
		"dateTime": "August 23, 2022 11:42 AM",
		"message": "Certified by Verifik.co"
	}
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
	"message": "date format required: DD/MM/YYYY\n"
}
```

### Remarques

- **`date`** est la **date d’émission**, pas la date de naissance.
- **`GET`** et **`POST`** partagent le même handler.
- **pdfBase64** peut contenir des données personnelles.
