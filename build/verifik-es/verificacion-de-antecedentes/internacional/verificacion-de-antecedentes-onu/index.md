# Verificación de Antecedentes ONU

> Esta API proporciona una forma simple y eficiente de verificar si una persona o entidad aparece en la lista de sanciones de las Naciones Unidas. Al enviar información de identificación como el tipo de documento y el número de documento, los usuarios pueden determinar rápidamente si un individuo u organización está sujeto a sanciones internacionales.
> Canonical docs: https://docs.verifik.co/verifik-es/verificacion-de-antecedentes/internacional/verificacion-de-antecedentes-onu/

### Endpoint

**GET** `https://api.verifik.co/v2/onu`

Esta API proporciona una forma simple y eficiente de verificar si una persona o entidad aparece en la lista de sanciones de las Naciones Unidas. Al enviar información de identificación como el tipo de documento y el número de documento, los usuarios pueden determinar rápidamente si un individuo u organización está sujeto a sanciones in…

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentType` | `string` | No | — | Tipo de documento que deseas solicitar Example: `CC`. |
| `documentNumber` | `string` | No | — | Número de documento a consultar, sin espacios ni puntos Example: `80251972`. |
| `fullName` | `string` | No | — | En lugar de documentType y documentNumber, puedes pasar el nombre directamente de la persona/empresa |

### Example Query

```json
{
  "documentType": "CC",
  "documentNumber": "80251972"
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "documentType": "CC",
    "documentNumber": "1234567894",
    "fullName": "MATEO VERIFIK",
    "firstName": "MATEO",
    "lastName": "VERIFIK",
    "arrayName": [
      "MATEO",
      "VERIFIK"
    ],
    "foundInONU": true
  },
  "signature": {
    "dateTime": "August 4, 2022 3:57 PM",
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
  "message": "missing documentType\n. missing documentNumber\n"
}
```

> **INFO**
Para consultar la lista completa de **Tipos de Documento** soportados y sus parámetros obligatorios específicos, visita la guía de [Tipos de Documento](/verifik-es/verificacion-antecendentes/tipos-documento).

## Referencia de API

### Características

- **Verificación de Sanciones ONU**: Verificar si personas o entidades están listadas en las listas de sanciones de la ONU
- **Cumplimiento Internacional**: Asegurar cumplimiento con regulaciones globales
- **Evaluación de Riesgos**: Reducir riesgos financieros y reputacionales
- **Requisitos Regulatorios**: Esencial para estándares regulatorios KYC y AML
- **Respuesta Estructurada**: Formato de datos organizado para fácil integración
- **Múltiples Lenguajes de Programación**: Soporte para JavaScript, Python, PHP y Swift
- **Manejo de Errores**: Respuestas de error comprensivas para varios escenarios

## Casos de Uso

- **Cumplimiento Internacional**: Asegurar que las operaciones comerciales cumplan con las sanciones de las Naciones Unidas verificando la identidad de individuos y entidades
- **Evaluación de Riesgos**: Reducir riesgos financieros y reputacionales identificando personas u organizaciones sancionadas antes de participar en transacciones
- **Requisitos Regulatorios**: Esencial para industrias como banca, finanzas y seguros para cumplir con estándares regulatorios globales KYC y AML

Referencia Markdown en texto plano

### Endpoint

```
GET https://api.verifik.co/v2/onu
```

- Query params: `documentType`, `documentNumber`, `fullName`
