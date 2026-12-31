# 🇨🇴 Colômbia — Certificado de validade da cédula (Registraduría)

> Certificado oficial de validade da cédula colombiana (CC) com número e data de expedição.
> Canonical docs: https://docs.verifik.co/verifik-pt/identity/colombia-registraduria-certificate/

### Endpoint

**GET** `https://api.verifik.co/v2/co/registraduria/certificado`

Somente titulares de CC. Produção exige documentType=CC, documentNumber e date (DD/MM/YYYY). Os mesmos campos em POST JSON.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentType` | `string` | Yes | — | Deve ser CC. |
| `documentNumber` | `string` | Yes | — | Número da CC sem espaços ou pontuação. Example: `123456789`. |
| `date` | `string` | Yes | — | Data de expedição do documento DD/MM/YYYY. Example: `10/10/2020`. |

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

### Notas

- **`date`** é a **data de expedição**, não a data de nascimento.
- **`GET`** e **`POST`** usam o mesmo handler.
- **pdfBase64** pode conter dados pessoais.

Referência Markdown em texto simples

### Endpoint

```
GET https://api.verifik.co/v2/co/registraduria/certificado
```

- Parâmetros de consulta: `documentType`, `documentNumber`, `date`
