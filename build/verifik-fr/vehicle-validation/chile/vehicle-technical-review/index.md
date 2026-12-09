# 🇨🇱 Chili - Contrôle technique véhicule

> Consultez le statut du contrôle technique, l’historique d’inspection et les données de fiche technique lorsqu’elles sont disponibles par plaque via GET /v3/cl/vehicle.
> Canonical docs: https://docs.verifik.co/verifik-fr/vehicle-validation/chile/vehicle-technical-review/

Utilisez cet endpoint lorsque vous avez besoin des données de **contrôle technique / inspection** d’un véhicule chilien par plaque : détails du véhicule, centre d’inspection, numéro de certificat, date d’expiration, statut de révision et champs de fiche technique lorsqu’ils sont disponibles.

Endpoints véhicule Chili associés :

- **Informations véhicule (`v2/cl/vehicle`)** : données générales du registre telles que marque, modèle, RUT du titulaire, moteur, châssis, amendes et indicateurs de vol.
- **Contrôle technique véhicule (`v3/cl/vehicle`)** : statut d’inspection, historique et données de fiche technique lorsqu’elles sont disponibles.
- **SOAP véhicule (`v2/cl/vehicle-soap`)** : certificat d’assurance obligatoire accidents corporels par plaque et numéro de police.

### Endpoint

```text
GET https://api.verifik.co/v3/cl/vehicle
```

Renvoie les données de contrôle technique chiliennes pour une plaque, y compris les attributs du véhicule, l’historique d’inspection et un `technicalSheet` optionnel (`engine`, `performance`, `dimensions`) lorsqu’il est disponible. Utile pour la conformité de flottes, l’assurance, les sinistres ou l’onboarding véhicule.

### Headers

| Name | Value |
| --- | --- |
| Accept | `application/json` |
| Authorization | `Bearer <token>` |

### Parameters

| Name | Type | Required | Description | Example |
| --- | --- | --- | --- | --- |
| `plate` | string | **Yes** | Plaque chilienne au format pris en charge par v3, par exemple quatre lettres et deux chiffres, ou deux lettres et quatre chiffres. | `XH6640` |

### Request

#### Node.js

```javascript
import axios from "axios";

const { data } = await axios.get("https://api.verifik.co/v3/cl/vehicle", {
	params: { plate: "XH6640" },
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

url = "https://api.verifik.co/v3/cl/vehicle"
headers = {"Accept": "application/json", "Authorization": f"Bearer {os.getenv('VERIFIK_TOKEN')}"}
params = {"plate": "XH6640"}
r = requests.get(url, headers=headers, params=params)
print(r.json())
```

### Response

#### 200

```json
{
	"data": {
		"plate": "XH6640",
		"vehicle": {
			"plate": "XH6640",
			"type": "CAMIONETA (CAP. DE CARGA MENOR A 1.750 KGS.) [B] (A2)",
			"mark": "PEUGEOT",
			"model": "PARTNER TOLE 1.9",
			"year": "2004",
			"engineNumber": "10DXDM0003203",
			"chasisNumber": "60548210",
			"vin": null,
			"sealType": "SELLO VERDE"
		},
		"history": [
			{
				"date": "2026-01-12",
				"plantCode": "PRT-014",
				"plantName": "REVISIONES METROPOLITANA",
				"certificateNumber": "RT-XH6640-2026",
				"expirationDate": "2027-01-12",
				"status": "APROBADA"
			}
		],
		"technicalSheet": {
			"engine": {
				"engineDescription": "1.6L",
				"fuel": "Petrol (Gasoline)",
				"powerHp": "110 Hp"
			},
			"performance": {
				"cityConsumption": "8.2 l/100 km",
				"highwayConsumption": "5.9 l/100 km"
			},
			"dimensions": {
				"doors": "4",
				"occupants": "5",
				"length": "4300 mm"
			}
		}
	},
	"signature": {
		"dateTime": "June 30, 2026 12:00 PM",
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

#### 409 Invalid_plate_format

```json
{
	"code": "Invalid_plate_format",
	"message": "Plate must match Chile vehicle format ABCD12 (4 letters and 2 digits) or XH6640 (2 letters and 4 digits)"
}
```

#### 409 timeout_data_source

```json
{
	"code": "timeout_data_source",
	"message": "timeout_data_source"
}
```

### Notes

- `technicalSheet` peut être `null` ou partiellement renseigné lorsque les données techniques correspondantes ne sont pas disponibles.
- `XH6640`, `FHDJ31` et `DCCH18` renvoient des profils stables de contrôle technique.
- `BB985` renvoie `409 Invalid_plate_format` car le format de plaque v3 n’est pas respecté.
