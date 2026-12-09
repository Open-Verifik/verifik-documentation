# Chile - Civil Registry Certificate Verification

> Verify a Chile Registro Civil (SRCEI) certificate using folio and verification code (Código Verificador). Returns certificate PDF metadata and conviction-register details when available.
> Canonical docs: https://docs.verifik.co/background-check/chile-certificate-verify/

### Endpoint

**GET** `https://api.verifik.co/v2/cl/registro-civil/certificado`

Verify a Chile Registro Civil (SRCEI) certificate using the folio and verification code (Código Verificador) printed on the document. Returns structured identity fields, conviction-register details, and the certificate PDF as base64 when the verification succeeds.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `folio` | `string` | Yes | — | Certificate folio (10–15 characters). Example: 50070080804. |
| `verificationCode` | `string` | Yes | — | Verification code from the certificate. Example: 2aacbb9a636a. |

### Example Query

```json
{
  "folio": "50070080804",
  "verificationCode": "2aacbb9a636a"
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "response": "Certificado verificado correctamente",
    "urlPDF": "https://www.registrocivil.cl/OficinaInternet/verificacion/sandbox-50070080804.pdf",
    "pdfBase64": "JVBERi0xLjMKJeLjz9MKMSAwIG9iago8PC9UeXBlL0NhdGFsb2cv...",
    "verificationCode": "2aacbb9a636a",
    "folio": "50070080804",
    "details": {
      "name": "JUAN CARLOS PEREZ GONZALEZ",
      "run": "12.345.678-9",
      "dateOfBirth": "15/08/1985",
      "registers": [
        {
          "register": "Registro General de Condenas",
          "run": "12.345.678-9",
          "fines": "No registra anotaciones"
        },
        {
          "register": "Registro Especial de Condenas por Actos de Violencia Intrafamiliar",
          "run": "12.345.678-9",
          "fines": "No registra anotaciones"
        }
      ]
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
  "message": "missing folio\n. missing verificationCode\n"
}
```

#### 409 (Invalid Folio Length)

```json
{
  "code": "MissingParameter",
  "message": "folio length must be at least 10 characters long"
}
```

## API Reference

### Notes

- `folio` must be between **10 and 15** characters.
- Upstream timeouts from the Registro Civil source may return **409** `timeout_data_source`.
- In **sandbox mode**, use `folio=50070080804` and `verificationCode=2aacbb9a636a` for a stable sample response; `folio=9004040100001` returns **404**.
- This is the endpoint for the **Certificado de Antecedentes** in driver onboarding. See [Chile - Certificado de Antecedentes](/background-check/chile-antecedentes) and [Chile - Vehicle in the transport register (D80)](/background-check/chile-d80).

Plaintext Markdown Reference

### Endpoint

```
GET https://api.verifik.co/v2/cl/registro-civil/certificado
```

- Query params: `folio`, `verificationCode`
