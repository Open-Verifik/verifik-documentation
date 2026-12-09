# RUNT — Propriétaires du véhicule par plaque

> Consultez un véhicule colombien et ses historiques de propriété uniquement avec la plaque.

> Canonical docs: https://docs.verifik.co/verifik-fr/vehicle-validation/colombia/runt-vehicle-owners/
Consultez les données de base d’un véhicule colombien et ses historiques de propriété uniquement avec sa plaque. Ce service convient à la vérification de propriété, à l’intégration et aux contrôles préalables.

### Endpoint

```
GET https://api.verifik.co/v2/co/runt/propietarios
```

La réponse contient `plate`, `brand`, `line`, `model` et un tableau `owners` avec l’identité, la période de propriété, le financement, le gage et l’immatriculation lorsqu’ils sont disponibles. `GET /v2/co/runt/vehiculo/owners` est un alias historique du même handler ; les nouvelles intégrations doivent utiliser `propietarios`.

### En-têtes

| Nom | Valeur |
| --- | --- |
| Accept | `application/json` |
| Authorization | `Bearer <token>` |

### Paramètres

| Nom | Type | Obligatoire | Description | Exemple |
| --- | --- | --- | --- | --- |
| `plate` | string | Oui | Plaque colombienne composée de 5 à 9 caractères alphanumériques. | `CRL299` |

### Requête

#### Node.js

```javascript
import axios from "axios";

const { data } = await axios.get("https://api.verifik.co/v2/co/runt/propietarios", {
	params: { plate: "CRL299" },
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

url = "https://api.verifik.co/v2/co/runt/propietarios"
headers = {"Accept": "application/json", "Authorization": f"Bearer {os.getenv('VERIFIK_TOKEN')}"}
response = requests.get(url, headers=headers, params={"plate": "CRL299"})
print(response.json())
```

### Réponse

#### 200

```json
{
	"data": {
		"plate": "CRL299",
		"brand": "CHEVROLET",
		"line": "CRUZE",
		"model": "2012",
		"owners": [
			{
				"documentIssueDate": null,
				"documentNumber": "********",
				"documentType": "CC",
				"entity": "ENTITE FINANCIERE",
				"financingTime": 42.03,
				"financingType": "Prenda",
				"firstName": "PROPRIETAIRE",
				"fullName": "PROPRIETAIRE EXEMPLE",
				"lastName": "EXEMPLE",
				"ownerId": 10000001,
				"ownershipDuration": { "days": 23, "months": 6, "years": 8 },
				"ownershipEndDate": "2020-02-13T05:00:00.000+0000",
				"ownershipStartDate": "2011-07-21T05:00:00.000+0000",
				"pledge": "Prenda levantada",
				"registraduriaStatus": null,
				"vehicleRegistryNumber": "15514772"
			}
		]
	},
	"signature": {
		"dateTime": "September 8, 2026 11:00 PM",
		"message": "Certified by Verifik.co"
	},
	"id": "ABCDE"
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
	"message": "missing plate"
}
```

### Notes

- Le code AppFeature est **`colombia_api_runt_owners`**.
- Utilisez **`CRL299`** dans le sandbox.
- Les propriétés d’un propriétaire peuvent être `null` et `owners` peut contenir plusieurs historiques.
- **`GET /v2/co/runt/vehiculo/owners`** est un alias historique du même endpoint ; il ne change ni le résultat ni la facturation.
