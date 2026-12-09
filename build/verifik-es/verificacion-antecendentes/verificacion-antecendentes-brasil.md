# Verificación de antecedentes (CPF)

> Realizar verificaciones de antecedentes en individuos brasileños usando CPF
> Canonical docs: https://docs.verifik.co/verifik-es/verificacion-antecendentes/verificacion-antecendentes-brasil/

### Endpoint

**GET** `https://api.verifik.co/v2/br/background-check`

El servicio de Verificación de Antecedentes de Brasil proporciona información detallada sobre individuos brasileños. Al realizar una consulta, la respuesta incluye datos relevantes como nombres asociados, capacidad para emitir reportes, número de certificación, número de documento, tipo de documento, primer nombre, nombre completo, ape…

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentType` | `string` | Yes | — | Tipo de documento. Parámetro permitido: CPF. |
| `documentNumber` | `string` | Yes | — | Número de documento de la persona a consultar. Example: `012.345.678-01`. |
| `dateOfBirth` | `string` | Yes | — | Fecha de nacimiento de la persona a consultar, formato válido: dd/mm/yyyy. Example: `17/02/2002`. |

### Example Query

```json
{
  "documentType": "CPF",
  "documentNumber": "012.345.678-01",
  "dateOfBirth": "17/02/2002"
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "documentType": "CPF",
    "documentNumber": "012.345.678-01",
    "firstName": "João",
    "lastName": "Silva",
    "fullName": "João Silva",
    "dateOfBirth": "17/02/2002",
    "certificationNumber": "123456789",
    "canIssueReports": true,
    "associatedNames": [
      "João Silva Santos"
    ],
    "pdfReport": "base64_encoded_pdf_content",
    "status": "clear"
  },
  "signature": {
    "dateTime": "April 11, 2023 12:25 PM",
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
  "message": "missing documentType\n. missing documentNumber\n. missing dateOfBirth\n"
}
```

#### 409 (Tipo Inválido)

```json
{
  "code": "MissingParameter",
  "message": "documentType must be one of: [CPF]"
}
```

> **INFO**
Para consultar la lista completa de **Tipos de Documento** soportados y sus parámetros obligatorios específicos, visita la guía de [Tipos de Documento](/verifik-es/verificacion-antecendentes/tipos-documento).

## Referencia de API

### Características

-   **Verificación de CPF**: Verificar la autenticidad de documentos CPF brasileños
-   **Datos Completos de Antecedentes**: Retorna nombre completo, detalles del documento, número de certificación y reporte PDF
-   **Respuesta Estructurada**: Formato de datos organizado para fácil integración
-   **Múltiples Lenguajes de Programación**: Soporte para JavaScript, Python, PHP y Swift
-   **Manejo de Errores**: Respuestas de error comprensivas para varios escenarios

Referencia Markdown en texto plano

### Endpoint

```
GET https://api.verifik.co/v2/br/background-check
```

- Query params: `documentType`, `documentNumber`, `dateOfBirth`
