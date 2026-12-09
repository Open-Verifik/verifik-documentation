# Argentina - Criminal Record Certificate

> Verify an Argentine DNREC criminal-record certificate using the request code (Solicitud) and security code (Cod. Segur.) printed on the PDF. Returns identity fields, the criminal-record statement, and the certificate as base64-encoded PDF.
> Canonical docs: https://docs.verifik.co/background-check/argentina-certificate-verify/

### Endpoint

**GET** `https://api.verifik.co/v2/ar/dnrec/antecedentes`

Verify an Argentine DNREC criminal-record certificate using the request code (Solicitud) and security code (Cod. Segur.) printed on the official PDF. The service returns structured identity fields, the criminal-record statement extracted from the certificate, and the PDF as base64.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `requestCode` | `string` | Yes | — | Request code (Solicitud) from the certificate. Example: 02118499487. |
| `securityCode` | `string` | Yes | — | Security code (Cod. Segur.) from the certificate. Example: 371488F861. |

### Example Query

```json
{
  "requestCode": "02118499487",
  "securityCode": "371488F861"
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "urlPDF": "https://www.dnrec.jus.gov.ar/ConsultaCAP/Certificado.aspx?solic=02118499487&segur=371488F861",
    "pdfBase64": "JVBERi0xLjMKJeLjz9MKMSAwIG9iago8PC9UeXBlL0NhdGFsb2cv...",
    "requestCode": "02118499487",
    "securityCode": "371488F861",
    "details": {
      "name": "MARIA ELENA LOPEZ",
      "dni": "27123456",
      "dateOfBirth": "15/03/1985",
      "nationality": "ARGENTINA",
      "procedureCode": "DNREC01",
      "issueDate": "10 de junio de 2024",
      "criminalRecordStatement": "No registra antecedentes penales a informar por esta Reparticion"
    }
  },
  "signature": {
    "dateTime": "June 23, 2026 10:00 AM",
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
  "message": "missing requestCode\n. missing securityCode\n"
}
```

## API Reference

### Notes

- Both `requestCode` and `securityCode` are required; missing values return **409** `MissingParameter`.
- Invalid or expired certificate codes return **404** `NotFound`.
- In **sandbox mode**, use `requestCode=02118499487` and `securityCode=371488F861` for a stable sample response; `requestCode=90040401` returns **404**.

Plaintext Markdown Reference

### Endpoint

```
GET https://api.verifik.co/v2/ar/dnrec/antecedentes
```

- Query params: `requestCode`, `securityCode`
