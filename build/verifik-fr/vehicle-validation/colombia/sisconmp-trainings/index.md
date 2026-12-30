# SISCONMP — Formation / registres

> Consultez les formations enregistrées au SISCONMP en Colombie (transport de marchandises dangereuses).
> Canonical docs: https://docs.verifik.co/verifik-fr/vehicle-validation/colombia/sisconmp-trainings/

### Endpoint

**GET** `https://api.verifik.co/v2/co/sisconmp/trainings`

Vérifiez la formation et l’enregistrement des opérateurs dans le SISCONMP (système colombien de contrôle et de suivi du personnel). Passez documentType et documentNumber en paramètres de requête (organisme, intitulé du cours, dates, statut du permis).

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentType` | `string` | No | — | Type de document : CC, CE ou PA. |
| `documentNumber` | `string` | No | — | Numéro du participant sans espaces ni points. Example: `123456789`. |

### Example Query

```json
{
  "documentType": "CC",
  "documentNumber": "123456789"
}
```

### Sample Responses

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
  "signature": {
    "message": "Certified by Verifik.co",
    "dateTime": "July 13, 2023 4:05 PM"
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
  "message": "missing documentType. missing documentNumber"
}
```

### Remarques

- Le SISCONMP encadre le personnel qui transporte des marchandises dangereuses.
- **CURSO BASICO** est un exemple de formation de base.
- Les attestations ont une durée de validité et peuvent devoir être renouvelées.
- **`inactive: "No"`** : exemple d’enregistrement actif.

Référence Markdown en texte brut

### Endpoint

```
GET https://api.verifik.co/v2/co/sisconmp/trainings
```

- Paramètres de requête : `documentType`, `documentNumber`
