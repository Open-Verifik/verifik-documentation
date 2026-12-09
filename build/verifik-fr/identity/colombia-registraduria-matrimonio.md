# Colombie — Registre civil de mariage (SCCRC)

> Recherchez les actes de mariage civils colombiens par document, nom ou serial via GET /v2/co/registraduria/matrimonio (Registraduría SCCRC).
> Canonical docs: https://docs.verifik.co/verifik-fr/identity/colombia-registraduria-matrimonio/

Interrogez le **registre civil de mariage** (*registro civil de matrimonio*) de la **Registraduría Nacional del Estado Civil** (**SCCRC**).

Fournissez **un** mode de recherche :

1. **`documentNumber` + `sexo`** — recherche par document (un seul enregistrement)
2. **`primerNombre` + `primerApellido` + `sexo` + `fecha`** — recherche par nom (peut renvoyer **`matches`**)
3. **`serial`** — recherche par serial (un seul enregistrement)

## Ce que renvoie cette API

- Un seul enregistrement **ou** un tableau **`matches`** (mode nom)
- **`documentNumber`**, **`documentType`**, noms, **`sexo`**, **`serial`**
- **`oficina`** / **`expeditionPlace`**, **`fecha`** lorsqu’ils sont disponibles
- **`recordType`** — `REGISTRO CIVIL DE MATRIMONIO`
- Un wrapper de réponse Verifik **signé**

## Référence API

### Endpoint

```
GET https://api.verifik.co/v2/co/registraduria/matrimonio
```

Utilisez cet endpoint pour les consultations du **registre de mariage**. La même intégration est disponible en **`POST`** avec un corps JSON. **`GET`** utilise des **paramètres de requête** comme indiqué ci-dessous.

### Headers

| Name | Value |
| --- | --- |
| Accept | `application/json` |
| Authorization | `Bearer <token>` |

### Parameters

| name | type | required | description | Examples |
| --- | --- | --- | --- | --- |
| `documentNumber` | string | conditional | NUIP/CC ; nécessite **`sexo`** | `10000001` |
| `sexo` | string | conditional | Requis pour la recherche par document ou par nom (`MASCULINO` / `FEMENINO`) | `MASCULINO` |
| `serial` | string | conditional | Serial du registre de mariage | `0042012345` |
| `primerNombre` | string | conditional | Premier prénom (mode nom) | `JUAN` |
| `primerApellido` | string | conditional | Premier nom de famille (mode nom) | `PEREZ` |
| `fecha` | string | conditional | Date de mariage **`DD/MM/YYYY`** (mode nom) | `20/06/2015` |
| `segundoNombre` | string | no | Deuxième prénom | `CARLOS` |
| `segundoApellido` | string | no | Deuxième nom de famille | `GOMEZ` |

### Request

#### JavaScript

```javascript
import axios from "axios";

const { data } = await axios.get("https://api.verifik.co/v2/co/registraduria/matrimonio", {
	params: {
		documentNumber: "10000001",
		sexo: "MASCULINO",
	},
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

url = "https://api.verifik.co/v2/co/registraduria/matrimonio"
headers = {"Accept": "application/json", "Authorization": f"Bearer {os.getenv('VERIFIK_TOKEN')}"}
params = {"documentNumber": "10000001", "sexo": "MASCULINO"}
r = requests.get(url, headers=headers, params=params)
print(r.json())
```

### Response

#### 200

```json
{
	"data": {
		"documentType": "CC",
		"documentNumber": "10000001",
		"firstName": "JUAN CARLOS",
		"lastName": "PEREZ GOMEZ",
		"fullName": "JUAN CARLOS PEREZ GOMEZ",
		"arrayName": ["JUAN", "CARLOS", "PEREZ", "GOMEZ"],
		"sexo": "MASCULINO",
		"serial": "0042012345",
		"oficina": "NOTARIA UNICA - BOGOTA D.C.",
		"fecha": "20/06/2015",
		"recordType": "REGISTRO CIVIL DE MATRIMONIO"
	},
	"signature": {
		"dateTime": "July 20, 2026 12:00 PM",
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
	"message": "Provide serial, or documentNumber+sexo, or name fields with sexo and fecha"
}
```

## Fonctionnalités

- Trois modes de recherche : **document**, **nom** ou **serial**
- Le mode nom peut renvoyer **`matches`** ; document/serial renvoient un seul objet
- **GET** et **POST** partagent le même handler

## Cas d’usage

- Confirmer un résultat du **registre de mariage** pour le KYC / la conformité
- Résoudre des serials de mariage liés à un document connu
- Filtrage par nom lorsque seules des données biographiques sont disponibles

### Notes

- Fournissez **exactement un** mode de recherche (ne mélangez pas serial avec les champs document/nom).
- **Sandbox :** numéros de document **`10000001`–`10000010`** ; le mode nom suit les mêmes profils sandbox que [par nom](/identity-validation/colombia/colombian-citizen-by-name).
- Des problèmes temporaires de disponibilité de la source peuvent apparaître en **409** (`Endpoint_out_of_service`).
- Voir aussi : [Citoyen par document](/identity-validation/colombia/colombian-citizen), [Citoyen par nom](/identity-validation/colombia/colombian-citizen-by-name), [Registre civil par serial](/identity/colombia-registraduria-serial), [Certificat Registraduría](/identity/colombia-registraduria-certificate).
