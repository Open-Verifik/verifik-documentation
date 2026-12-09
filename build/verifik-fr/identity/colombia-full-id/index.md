# 🇨🇴 Colombie — CNI avec données étendues

> CC avec date d’émission en DD/MM/YYYY (données étendues).

> Canonical docs: https://docs.verifik.co/verifik-fr/identity/colombia-full-id/
### Point d'accès

```
GET https://api.verifik.co/v2/co/cedula/extra
```

**`documentType`**=`CC`, **`documentNumber`**, date d’émission **`date`** (`DD/MM/YYYY`). Même schéma en **`POST`**.

### En-têtes

| Name | Value |
| --- | --- |
| Accept | `application/json` |
| Authorization | `Bearer <token>` |

### Paramètres

| name | type | required | description |
| --- | --- | --- | --- |
| `documentType` | string | yes | **`CC`** uniquement. |
| `documentNumber` | string | yes | Numéro sans espaces. |
| `date` | string | yes | **Date d’émission** **`JJ/MM/AAAA`**. |

### Requête

#### Node.js

```javascript
import axios from "axios";

const { data } = await axios.get("https://api.verifik.co/v2/co/cedula/extra", {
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

url = "https://api.verifik.co/v2/co/cedula/extra"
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
		"documentType": "CC",
		"documentNumber": "123456789",
		"fullName": "MATEO VERIFIK",
		"gender": "HOMBRE",
		"isAlive": true
	},
	"signature": {
		"message": "Certified by Verifik.co",
		"dateTime": "August 23, 2022 11:42 AM"
	}
}
```

#### 404 (Non trouvé)

```json
{
	"code": "NotFound",
	"message": "Record not found."
}
```

Renvoyé lorsque le registre officiel confirme que le document n’existe pas ou que la date d’émission ne correspond pas (après double vérification).

#### 409 (Indisponible / Paramètre manquant)

```json
{
	"code": "Conflict",
	"message": "Endpoint_out_of_service"
}
```

Renvoyé en cas de panne temporaire, maintenance ou délai d'attente du registre gouvernemental (RNEC / SIMO). **Aucun crédit n’est déduit**.

```json
{
	"code": "MissingParameter",
	"message": "date format required: DD/MM/YYYY\n"
}
```

### Remarques

- **`date`** = date d’**émission**, pas de naissance.
- **Sémantique 404 vs 409** : 404 est strictement réservé aux documents inexistants confirmés. En cas de panne de la source gouvernementale, l'API renvoie **409 `Endpoint_out_of_service`** sans facturation.
- Données sensibles possibles.
