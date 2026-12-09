# Colombia - Verificar Cumplimiento Policial con Medidas Correctivas

> Consulta RNMC de la Policía. El cliente envía la fecha de expedición. Cuesta 0.30 créditos y acepta CC, CE, PPT y PA.
> Canonical docs: https://docs.verifik.co/verifik-es/verificacion-antecendentes/verificacion-antecendentes-colombia-cumplimiento-policial/

### Endpoint

**GET** `https://api.verifik.co/v2/co/policia/rnmc`

El servicio RNMC de Policía verifica si una persona tiene medidas correctivas pendientes. Tú envías el tipo de documento, el número de documento y la fecha de expedición.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentType` | `string` | Yes | — | Tipo de documento. Parámetros válidos: CC, CE, PPT, PA. |
| `documentNumber` | `string` | Yes | — | Número de documento de la persona a consultar, sin espacios ni puntos. Example: `123456789`. |
| `date` | `string` | Yes | — | Fecha de expedición del documento. Formato válido: DD/MM/YYYY. Example: `10/10/2020`. |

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
    "arrayName": [
      "MATEO",
      "VERIFIK"
    ],
    "correctiveMeasures": [
      {
        "attribution": "INSPECTOR DE POLICÍA",
        "address": "KR 12 26 25",
        "status": "IMPONER O RATIFICAR MEDIDA",
        "measure": "Multa General Tipo 2",
        "referredTo": "INSPECCION PERMANENTE TURNO 3"
      }
    ],
    "date": "22/07/2005",
    "documentNumber": "123456789",
    "documentType": "CC",
    "firstName": "MATEO",
    "fullName": "MATEO VERIFIK",
    "lastName": "VERIFIK",
    "records": [
      {
        "date": "16/12/2023 01:46:37 p. m.",
        "department": "CALDAS",
        "file": "17-001-6-2023-20697",
        "format": "002",
        "identification": "123456789",
        "municipality": "MANIZALES",
        "offender": "MATEO VERIFIK"
      }
    ]
  },
  "signature": {
    "dateTime": "April 18, 2024 6:33 PM",
    "message": "Certified by Verifik.co"
  },
  "id": "12NC7"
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
  "message": "documentType must be one of: [CC,CE]"
}
```

> **INFO**
Para consultar la lista completa de **Tipos de Documento** soportados y sus parámetros obligatorios específicos, visita la guía de [Tipos de Documento](/verifik-es/verificacion-antecendentes/tipos-documento).

## Referencia de API

### Features

-   **Corrective Measures Verification**: Query pending corrective measures
-   **Detailed Information**: Details about corrective measures and police records
-   **Compliance**: Helps ensure compliance with corrective measures
-   **Structured Response**: Organized data format for easy integration
-   **Multiple Programming Languages**: Support for JavaScript, Python, PHP and Swift
-   **Error Handling**: Comprehensive error responses for various scenarios

Referencia Markdown en texto plano

### Endpoint

```
GET https://api.verifik.co/v2/co/policia/rnmc
```

- Query params: `documentType`, `documentNumber`, `date`
