# Colombia - Certificado de Contraloría

> El servicio permite verificar el certificado de buena conducta emitido por la Contraloría General de Colombia ingresando el tipo y número de documento, y devuelve la fecha de consulta junto con el certificado en formato PDF codificado en base64.
> Canonical docs: https://docs.verifik.co/verifik-es/verificacion-antecendentes/verificacion-antecendentes-colombia-contraloria/

### Endpoint

**GET** `https://api.verifik.co/v2/co/contraloria/certificado`

El servicio permite verificar el certificado de buena conducta emitido por la Contraloría General de Colombia ingresando el tipo y número de documento, y devuelve la fecha de consulta junto con el certificado en formato PDF codificado en base64. Este servicio es ideal para confirmar rápidamente el estatus de buena conducta de una empre…

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentType` | `string` | Yes | — | Tipo de documento. Parámetros válidos: CC, CE, PA, PEP. |
| `documentNumber` | `string` | Yes | — | Número de documento de la persona a consultar, sin espacios ni puntos. Example: `123456789`. |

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

#### 409 (Parámetros Faltantes)

```json
{
  "code": "MissingParameter",
  "message": "missing documentType\n. missing documentNumber\n"
}
```

#### 409 (Tipo de Documento Inválido)

```json
{
  "code": "MissingParameter",
  "message": "documentType must be one of: [CC, CE, PA, PEP]"
}
```

> **INFO**
Para consultar la lista completa de **Tipos de Documento** soportados y sus parámetros obligatorios específicos, visita la guía de [Tipos de Documento](/verifik-es/verificacion-antecendentes/tipos-documento).

## Referencia de API

### Features

-   **Certificado de Contraloría**: Verificación del certificado de buena conducta ante la Contraloría General de Colombia
-   **Documento PDF**: Devuelve el certificado oficial codificado en base64
-   **Información oficial**: Certificados emitidos por la autoridad competente
-   **Respuesta estructurada**: Formato de datos organizado para integración sencilla
-   **Varios lenguajes de programación**: Ejemplos en JavaScript, Python, PHP y Swift
-   **Manejo de errores**: Respuestas de error claras para distintos escenarios

Referencia Markdown en texto plano

### Endpoint

```
GET https://api.verifik.co/v2/co/contraloria/certificado
```

- Query params: `documentType`, `documentNumber`
