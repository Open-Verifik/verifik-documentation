# SISCONMP — Formations transport matières dangereuses

> Historique des formations SISCONMP pour conducteurs de matières dangereuses.
> Canonical docs: https://docs.verifik.co/verifik-fr/vehicle-validation/colombia/information-system-for-drivers-transporting-dangerous-goods/

### Endpoint

**GET** `https://api.verifik.co/v2/co/sisconmp/trainings`

Ce service permet de récupérer les formations enregistrées dans le SISCONMP (système de contrôle du personnel transportant des matières dangereuses) en Colombie. By providing the participant's document number and document type, you can access detailed information about their training including educational institution, training name, ex…

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentType` | `string` | Yes | — | Type de document. Valeurs autorisées: CC, CE, PA. Values: `CC`, `CE`, `PA`. |
| `documentNumber` | `string` | Yes | — | Numéro de document du conducteur, sans espaces ni points. Example: `123456789`. |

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

- SISCONMP est le système colombien de contrôle du personnel transportant des matières dangereuses.
- « CURSO BASICO » désigne les formations de base obligatoires pour le transport de marchandises dangereuses.
- Les certificats de formation ont des dates d'expiration précises et doivent être renouvelés.
- Les numéros de permis sont généralement identiques au numéro du document.
- "inactive: No" indicates the training record is currently active.

Référence Markdown en texte brut

### Endpoint

```
GET https://api.verifik.co/v2/co/sisconmp/trainings
```

- Paramètres de requête : `documentType`, `documentNumber`
