# SISCONMP — Formations transport matières dangereuses

> Historique des formations SISCONMP pour conducteurs de matières dangereuses.

> Canonical docs: https://docs.verifik.co/verifik-fr/vehicle-validation/colombia/information-system-for-drivers-transporting-dangerous-goods/
### Point d'accès

```
https://api.verifik.co/v2/co/sisconmp/trainings
```

Ce service permet de récupérer les formations enregistrées dans le SISCONMP (système de contrôle du personnel transportant des matières dangereuses) en Colombie. By providing the participant's document number and document type, you can access detailed information about their training including educational institution, training name, expedition and expiration dates, and license status.

### En-têtes

| Nom | Valeur |
| --- | --- |
| Accept | `application/json` |
| Authorization | `Bearer <token>` |

### Paramètres

| Nom | Type | Requis | Description |
| --- | --- | --- | --- |
| `documentType` | string | Oui | Type de document. Valeurs autorisées: `CC`, `CE`, `PA`. |
| `documentNumber` | string | Oui | Numéro de document du conducteur, sans espaces ni points. |

### Requête

#### Node.js

```javascript
import axios from "axios";

const { data } = await axios.get("https://api.verifik.co/v2/co/sisconmp/trainings", {
  params: {
    documentType: "CC",
    documentNumber: "123456789"
  },
  headers: {
    Accept: "application/json",
    Authorization: `Bearer ${process.env.VERIFIK_TOKEN}`
  },
});
console.log(data);
```

#### Python

```python
import os, requests

url = "https://api.verifik.co/v2/co/sisconmp/trainings"
headers = {"Accept": "application/json", "Authorization": f"Bearer {os.getenv('VERIFIK_TOKEN')}"}
params = {"documentType": "CC", "documentNumber": "123456789"}
r = requests.get(url, headers=headers, params=params)
print(r.json())
```

### Réponse

#### 200

```json
{
  "data": {
    "DIVcodigHeadquarters": "11001000",
    "DIVnameHeadquarters": "BOGOTA",
    "NIDHeadquarters": "9131",
    "NIT_educationalInstitution": "901139908",
    "class": "",
    "dateExpedition": "2021/09/11",
    "dateExpeditionLicense": "2016/12/10",
    "descriptionClass": "",
    "documentNumber": "1030644022",
    "documentType": "CC",
    "expirationDate": "2023/09/11",
    "expirationDateLicense": "2026/12/10",
    "inactive": "No",
    "lastName": "URIBE SANCHEZ",
    "licenseNumber": "1030644022",
    "nameFile": "ejemplo",
    "nameHeadquarters": "INSTITUCION DE EDUCACION PARA EL TRABAJO Y EL DESARROLLO HUMANO CORPOIBEROAMERICANA S.A.S",
    "nameTraining": "CURSO BASICO",
    "names": "CHRISTIAN XAVIER",
    "numericalValueClass": "0",
    "typeTraining": "CURSO BASICO",
    "typeVehicle": ""
  },
  "signature": {"message": "Certified by Verifik.co", "dateTime": "July 13, 2023 4:05 PM"}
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
  "message": "missing documentType. missing documentNumber"
}
```

### Notes

- SISCONMP est le système colombien de contrôle du personnel transportant des matières dangereuses.
- "CURSO BASICO" refers to basic training courses required for dangerous goods transportation.
- Training certificates have specific expiration dates that must be renewed.
- License numbers are typically the same as the document number.
- "inactive: No" indicates the training record is currently active.
