# 🇨🇴 Colombie — CE (Cédula de Extranjería)

> Consultez la cédula d’étranger (CE) auprès de Migración Colombia.

> Canonical docs: https://docs.verifik.co/verifik-fr/identity/colombia-ce/
### Point d'accès

```
GET https://api.verifik.co/v2/co/foreigner-id/ce
```

Envoyez **`documentNumber`** et **`expeditionDate`** (`DD/MM/YYYY`) en **query**. Même schéma en **`POST`** (JSON).

### En-têtes

| Name | Value |
| --- | --- |
| Accept | `application/json` |
| Authorization | `Bearer <token>` |

### Exigences documentaires

**Pour qui ?** **Ressortissants étrangers** légalement établis en Colombie titulaires d'une *Cédula de Extranjería* (**CE**). Ce n'est **pas** pour les citoyens colombiens (**`CC`** via `/v2/co/cedula`) ni pour le **PPT** ou le **PEP** immigration vénézuéliens.

| Champ | Consignes |
| --- | --- |
| **`documentNumber`** | Numéro CE, **chiffres uniquement** (sans espaces ni ponctuation). En Colombie, le CE fait généralement **6 ou 7 chiffres** (longueur variable). Exemples : `712046`, `1156043`. |
| **`expeditionDate`** | Date d'émission au format **`JJ/MM/AAAA`** (ex. `15/06/2020`). Obligatoire — un mauvais format renvoie souvent **409**. |

Comparaison complète : [Guide des documents d'identité](/verifik-fr/identity-validation/colombia/colombia-identity-documents-guide).

### Paramètres

| name | type | required | description |
| --- | --- | --- | --- |
| `documentNumber` | string | yes | Numéro CE, **chiffres uniquement**. Généralement **6–7 chiffres** en Colombie. Exemples : `712046`, `1156043`. |
| `expeditionDate` | string | yes | Date d'émission au format **`JJ/MM/AAAA`** (ex. `15/06/2020`). Doit correspondre au document. |

### Requête

#### Node.js

```javascript
import axios from "axios";

const { data } = await axios.get("https://api.verifik.co/v2/co/foreigner-id/ce", {
	params: { documentNumber: "987654321", expeditionDate: "15/06/2020" },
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

url = "https://api.verifik.co/v2/co/foreigner-id/ce"
headers = {"Accept": "application/json", "Authorization": f"Bearer {os.getenv('VERIFIK_TOKEN')}"}
params = {"documentNumber": "987654321", "expeditionDate": "15/06/2020"}
r = requests.get(url, headers=headers, params=params)
print(r.json())
```

### Réponse

#### 200

```json
{
	"data": {
		"documentType": "CE",
		"documentNumber": "987654321",
		"status": "VIGENTE",
		"fullName": "MARIA EJEMPLO PEREZ"
	},
	"signature": {
		"message": "Certified by Verifik.co",
		"dateTime": "April 20, 2026 10:00 AM"
	},
	"id": "CE01A"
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
	"message": "expeditionDate must be a valid date in DD/MM/YYYY format"
}
```

### Remarques

- Format de date **`DD/MM/YYYY`**.
- **`GET`** et **`POST`** partagent la même logique.
