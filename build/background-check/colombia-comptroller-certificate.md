# Contraloría Certificate

> The service lets you verify the certificate of good conduct issued by the Contraloría General de Colombia by entering the document type and number, and returns the query date together with the certificate as a base64-encoded PDF.
> Canonical docs: https://docs.verifik.co/background-check/colombia-comptroller-certificate/

### Endpoint

**GET** `https://api.verifik.co/v2/co/contraloria/certificado`

The service lets you verify the certificate of good conduct issued by the Contraloría General de Colombia by entering the document type and number, and returns the query date together with the certificate as a base64-encoded PDF. This service is ideal for quickly confirming the good standing status of a Colombian company or individual.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentType` | `string` | Yes | — | Type of document. Valid parameters: CC, CE, PA, PEP. |
| `documentNumber` | `string` | Yes | — | Document number of the person to consult, without spaces or points. Example: `123456789`. |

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
    "documentType": "CC",
    "documentNumber": "1020729123",
    "searchDate": "2022-03-22T15:37:23.487Z",
    "pdfBase64": "data:application/pdf;base64,STRING_BASE_64"
  },
  "signature": {
    "dateTime": "March 22, 2022 4:37 AM",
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

#### 409 (Missing Parameters)

```json
{
  "code": "MissingParameter",
  "message": "missing documentType\n. missing documentNumber\n"
}
```

#### 409 (Invalid Document Type)

```json
{
  "code": "MissingParameter",
  "message": "documentType must be one of: [CC, CE, PA, PEP]"
}
```

> **INFO**
For the complete list of supported **Document Types** and their specific mandatory parameters, please visit the [Document Types](/background-check/document-types) guide.

Plaintext Markdown Reference

### Endpoint

```
GET https://api.verifik.co/v2/co/contraloria/certificado
```

- Query params: `documentType`, `documentNumber`
