# SISCONMP Training Records

> SISCONMP training records service
> Canonical docs: https://docs.verifik.co/vehicle-validation/colombia/sisconmp-trainings/

### Endpoint

**GET** `https://api.verifik.co/v2/co/sisconmp/trainings`

Verify transport and cargo operator training and registration in Colombia’s SISCONMP (Sistema de Control y Monitoreo de Personal). You can retrieve training records for the participant by passing documentType and documentNumber as query parameters (institution, course name, issue/expiry dates, license status, etc.).

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentType` | `string` | Yes | — | Document type. Allowed values: CC, CE, PA. Values: `CC`, `CE`, `PA`. |
| `documentNumber` | `string` | Yes | — | Driver's document number, without spaces or periods. Example: `123456789`. |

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

### Notes

- SISCONMP is Colombia's Control and Monitoring System for Personnel transporting dangerous goods.
- "CURSO BASICO" refers to basic training courses required for dangerous goods transportation.
- Training certificates have specific expiration dates that must be renewed.
- License numbers are typically the same as the document number.
- "inactive: No" indicates the training record is currently active.

Plaintext Markdown Reference

### Endpoint

```
GET https://api.verifik.co/v2/co/sisconmp/trainings
```

- Query params: `documentType`, `documentNumber`
