# 🇨🇴 Colombie — Certificat de validité de cédula (Registraduría)

> Certificat officiel de validité de la cédula colombienne (CC) via numéro et date d’émission.
> Canonical docs: https://docs.verifik.co/verifik-fr/identity/colombia-registraduria-certificate/

### Endpoint

**GET** `https://api.verifik.co/v2/co/registraduria/certificado`

Titulaires CC uniquement. Production exige documentType=CC, documentNumber et date (DD/MM/YYYY). Les mêmes champs sont acceptés en POST JSON.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentType` | `string` | Yes | — | Doit être CC. |
| `documentNumber` | `string` | Yes | — | Numéro CC sans espaces ni ponctuation. Example: `123456789`. |
| `date` | `string` | Yes | — | Date d’émission du document DD/MM/YYYY. Example: `10/10/2020`. |

### Example Query

```json
{
  "documentType": "CC",
  "documentNumber": "123456789",
  "date": "10/10/2020"
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "codigoVerificacion": "ABC123XYZ",
    "novedad": "VIGENTE",
    "pdfBase64": "JVBERi0xLjQK...",
    "documento": {
      "cedula": "123456789",
      "fechaExpedicion": "10/10/2020",
      "lugarExpedicion": "BOGOTA D.C.",
      "nombre": "JUAN PEREZ"
    }
  },
  "signature": {
    "dateTime": "August 23, 2022 11:42 AM",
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
  "message": "date format required: DD/MM/YYYY\n"
}
```

### Remarques

- **`date`** est la **date d’émission**, pas la date de naissance.
- **`GET`** et **`POST`** partagent le même handler.
- **pdfBase64** peut contenir des données personnelles.

Référence Markdown en texte brut

### Endpoint

```
GET https://api.verifik.co/v2/co/registraduria/certificado
```

- Paramètres de requête : `documentType`, `documentNumber`, `date`
