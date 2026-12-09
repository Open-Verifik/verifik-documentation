# Colombie — Consultation citoyen via Procuraduría

> Validez un document colombien et extraire les noms via GET/POST /v2/co/procuraduria (Procuraduría uniquement, sans antécédents disciplinaires).
> Canonical docs: https://docs.verifik.co/verifik-fr/identity/colombia-procuraduria/

Validez un numéro de document colombien et extraire les **noms** auprès de la **Procuraduría General de la Nación**. Cette source officielle prend en charge *Cédula de ciudadanía* (**CC**), *Cédula de extranjería* (**CE**), *Permiso Especial de Permanencia* (**PEP**), *NIT* et *Permiso por Protección Temporal* (**PPT**).

Contrairement à [citoyen par document](/identity-validation/colombia/colombian-citizen) (`/v2/co/cedula`), cet endpoint interroge **uniquement Procuraduría** — pas DIAN, ADRES ni Registraduría. Contrairement aux [antécédents disciplinaires](/verifik-fr/background-check/colombia-disciplinary-records-attorneys-office) (`/v2/co/procuraduria/antecedentes`), il ne renvoie **pas** `antecedentes` ni `legend`.

## Ce que renvoie cette API

- **`documentNumber`**, **`documentType`**
- **`firstName`**, **`lastName`**, **`fullName`**, **`arrayName`**
- Réponse Verifik **signée**

## Référence API

### Endpoint

```
GET https://api.verifik.co/v2/co/procuraduria
```

Utilisez cet endpoint pour une **extraction de noms uniquement** depuis Procuraduría, y compris les types de documents que les autres sources de `/cedula` ne couvrent pas. La même intégration est disponible en **`POST`** avec un corps JSON. **`GET`** utilise les **paramètres de requête**.

Champs typiques : `documentType`, `documentNumber`, `firstName`, `lastName`, `fullName`, `arrayName`. Utilisez `/v2/co/cedula` pour consolider plusieurs sources. Utilisez `/v2/co/procuraduria/antecedentes` pour l’historique disciplinaire.

### Headers

| Name | Value |
| --- | --- |
| Accept | `application/json` |
| Authorization | `Bearer <token>` |

### Parameters

| name | type | required | description | Examples |
| --- | --- | --- | --- | --- |
| `documentType` | string | yes | Un de **`CC`**, **`CE`**, **`PPT`**, **`NIT`**, **`PEP`** | `CE` |
| `documentNumber` | string | yes | Numéro de document, chiffres uniquement | `688925` |

### Request

#### JavaScript

```javascript
import axios from "axios";

const { data } = await axios.get("https://api.verifik.co/v2/co/procuraduria", {
	params: {
		documentType: "CE",
		documentNumber: "688925",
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

url = "https://api.verifik.co/v2/co/procuraduria"
headers = {"Accept": "application/json", "Authorization": f"Bearer {os.getenv('VERIFIK_TOKEN')}"}
params = {"documentType": "CE", "documentNumber": "688925"}
r = requests.get(url, headers=headers, params=params)
print(r.json())
```

### Response

#### 200

```json
{
	"data": {
		"documentType": "CE",
		"documentNumber": "688925",
		"firstName": "JUAN SEBASTIAN",
		"lastName": "RAIGOSA GALLEGO",
		"fullName": "JUAN SEBASTIAN RAIGOSA GALLEGO",
		"arrayName": ["JUAN", "SEBASTIAN", "RAIGOSA", "GALLEGO"]
	},
	"signature": {
		"dateTime": "August 25, 2026 12:00 PM",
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
	"message": "documentType must be one of: [CC,CE,PPT,NIT,PEP]"
}
```

## Fonctionnalités

- Consultation **noms** directe Procuraduría
- Prend en charge **CC**, **CE**, **PPT**, **NIT**, **PEP**
- Sans antécédents disciplinaires (`antecedentes`, `legend`)
- **GET** et **POST** partagent le même handler

## Cas d’usage

- Valider une cédula de extranjería ou un NIT lorsque seul le nom enregistré est nécessaire
- Isoler Procuraduría de la consolidation multi-sources de `/cedula`
- Préférer un produit dédié si vous ne voulez pas facturer les antécédents séparément

### Notes

- Extraction de noms uniquement — la réponse n’inclut **pas** `antecedentes` ni `legend`.
- Pour les antécédents disciplinaires, voir [antécédents Colombie](/verifik-fr/background-check/colombia-disciplinary-records-attorneys-office).
- `/v2/co/cedula` consolide toujours Procuraduría avec d’autres sources pour les mêmes types de document.
- Le document sandbox réservé `90040401` renvoie **404**.
- Voir aussi : [Citoyen par document](/identity-validation/colombia/colombian-citizen).
