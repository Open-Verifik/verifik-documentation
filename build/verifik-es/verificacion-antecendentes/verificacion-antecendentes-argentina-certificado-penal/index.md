# Argentina - Certificado de Antecedentes Penales

> Verifica un certificado de antecedentes penales DNREC de Argentina usando el código de solicitud (Solicitud) y el código de seguridad (Cod. Segur.) impresos en el PDF. Devuelve datos de identidad, la declaración de antecedentes y el certificado en PDF codificado en base64.
> Canonical docs: https://docs.verifik.co/verifik-es/verificacion-antecendentes/verificacion-antecendentes-argentina-certificado-penal/

### Endpoint

**GET** `https://api.verifik.co/v2/ar/dnrec/antecedentes`

Verifica un certificado de antecedentes penales DNREC de Argentina usando el código de solicitud (Solicitud) y el código de seguridad (Cod. Segur.) impresos en el PDF oficial. Devuelve datos estructurados de identidad, la declaración de antecedentes penales extraída del certificado y el PDF en base64.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `requestCode` | `string` | Yes | — | Código de solicitud (Solicitud) del certificado. Ejemplo: 02118499487. |
| `securityCode` | `string` | Yes | — | Código de seguridad (Cod. Segur.) del certificado. Ejemplo: 371488F861. |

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

#### 409 (Parámetros faltantes)

```json
{
  "code": "MissingParameter",
  "message": "missing requestCode\n. missing securityCode\n"
}
```

## Referencia de API

### Notas

- `requestCode` y `securityCode` son obligatorios; valores faltantes devuelven **409** `MissingParameter`.
- Códigos inválidos o vencidos devuelven **404** `NotFound`.
- En **modo sandbox**, usa `requestCode=02118499487` y `securityCode=371488F861` para una respuesta de ejemplo estable; `requestCode=90040401` devuelve **404**.

Referencia Markdown en texto plano

### Endpoint

```
GET https://api.verifik.co/v2/ar/dnrec/antecedentes
```

- Query params: `requestCode`, `securityCode`
