# Colombian Citizen with Extra Data

> Access detailed information about Colombian citizens using their government-issued ID with extended private data
> Canonical docs: https://docs.verifik.co/identity-validation/colombia/colombian-citizen-with-extra-data/

### Endpoint

**GET** `https://api.verifik.co/v2/co/cedula/extra`

Access detailed information about a Colombian citizen using their government-issued ID (Cédula de Ciudadanía). This API endpoint provides core details—full name, first name, last name, and ID number—along with extended private data, including date of birth, gender, and living status, for enhanced identity verification.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentType` | `String` | Yes | — | Type of document. Valid parameter: CC. |
| `documentNumber` | `String` | Yes | — | Document number of the person to consult, without spaces or periods. Example: `123456789`. |
| `date` | `String` | Yes | — | Document issue date. Valid format: DD/MM/YYYY. Example: `10/10/2020`. |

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
    "documentType": "CC",
    "documentNumber": "123456789",
    "fullName": "MATEO VERIFIK",
    "firstName": "MATEO",
    "lastName": "VERIFIK",
    "arrayName": [
      "MATEO",
      "VERIFIK"
    ],
    "expeditionDate": "2022-05-10T00:00:00.000Z",
    "expeditionPlace": {
      "municipio": "BOGOTA D.C.",
      "departamento": "BOGOTA"
    },
    "dateOfBirth": "1999-05-07T00:00:00.000Z",
    "gender": "HOMBRE",
    "isAlive": true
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

#### 409 - Missing Parameters

```json
{
  "code": "MissingParameter",
  "message": "missing documentType\n. missing documentNumber\n"
}
```

#### 409 - Invalid Document Type

```json
{
  "code": "MissingParameter",
  "message": "documentType must be one of: [CC]"
}
```

#### 409 - Invalid Date Format

```json
{
  "code": "MissingParameter",
  "message": "date format required: DD/MM/YYYY\n"
}
```

#### Key Use Case

Designed for businesses requiring in-depth identity checks for advanced KYC processes, fraud detection, or compliance in Colombia. Use responsibly due to the sensitive nature of the data returned.

**Note:** This endpoint is exclusive to Colombian ID documents (Cédula de Ciudadanía). For other countries or document types, please refer to our alternative validation services.

### Notes

- This endpoint requires the document issue date (`date` parameter) in DD/MM/YYYY format
- Only `CC` (Cédula de Ciudadanía) document type is supported
- Returns sensitive personal information including date of birth, gender, and living status
- Use responsibly and ensure compliance with data protection regulations

Plaintext Markdown Reference

### Endpoint

```
GET https://api.verifik.co/v2/co/cedula/extra
```

- Query params: `documentType`, `documentNumber`, `date`
