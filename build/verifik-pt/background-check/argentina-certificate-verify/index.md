# Certificado de antecedentes criminais (Argentina)

> Verifique um certificado DNREC de antecedentes criminais argentino com o código de solicitação (Solicitud) e código de segurança (Cod. Segur.) do PDF via GET /v2/ar/dnrec/antecedentes. Retorna dados de identidade e a declaração de antecedentes extraída do certificado oficial.
> Canonical docs: https://docs.verifik.co/verifik-pt/background-check/argentina-certificate-verify/

### Endpoint

**GET** `https://api.verifik.co/v2/ar/dnrec/antecedentes`

Verifica um certificado DNREC de antecedentes criminais argentino usando o código de solicitação (Solicitud) e o código de segurança (Cod. Segur.) impressos no PDF oficial.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `requestCode` | `string` | Yes | — | Código de solicitação (Solicitud). Ex.: 02118499487. |
| `securityCode` | `string` | Yes | — | Código de segurança (Cod. Segur.). Ex.: 371488F861. |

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

#### 409

```json
{
  "code": "MissingParameter",
  "message": "missing requestCode\n. missing securityCode\n"
}
```

## Referência da API

### Notas

- Ambos os parâmetros são obrigatórios; caso contrário, **409** `MissingParameter`.
- Em **modo sandbox**: `requestCode=02118499487`, `securityCode=371488F861`; `requestCode=90040401` → **404**.

Referência Markdown em texto simples

### Endpoint

```
GET https://api.verifik.co/v2/ar/dnrec/antecedentes
```

- Parâmetros de consulta: `requestCode`, `securityCode`
