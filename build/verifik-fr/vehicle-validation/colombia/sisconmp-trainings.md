# SISCONMP — Formation / registres

> Consultez les formations enregistrées au SISCONMP en Colombie (transport de marchandises dangereuses).

> Canonical docs: https://docs.verifik.co/verifik-fr/vehicle-validation/colombia/sisconmp-trainings/
### Endpoint

```
GET https://api.verifik.co/v2/co/sisconmp/trainings
```

Vérifiez la **formation et l’enregistrement** des opérateurs dans le **SISCONMP** (système colombien de contrôle et de suivi du personnel). Passez **`documentType`** et **`documentNumber`** en **paramètres de requête** (organisme, intitulé du cours, dates, statut du permis).

### En-têtes

| Nom | Valeur |
| --- | --- |
| Accept | `application/json` |
| Authorization | `Bearer <token>` |

### Paramètres

| Nom | Type | Obligatoire | Description |
| --- | --- | --- | --- |
| `documentType` | string | Oui | Type de document : `CC`, `CE` ou `PA`. |
| `documentNumber` | string | Oui | Numéro du participant sans espaces ni points. |

### Requête

#### Node.js

```javascript
import axios from "axios";

const { data } = await axios.get("https://api.verifik.co/v2/co/sisconmp/trainings", {
  params: {
    documentType: "CC",
    documentNumber: "123456789",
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

- Le SISCONMP encadre le personnel qui transporte des marchandises dangereuses.
- **CURSO BASICO** est un exemple de formation de base.
- Les attestations ont une durée de validité et peuvent devoir être renouvelées.
- **`inactive: "No"`** : exemple d’enregistrement actif.
