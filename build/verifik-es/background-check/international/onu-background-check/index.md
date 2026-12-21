# Verificación de Antecedentes ONU

> Esta API proporciona una forma simple y eficiente de verificar si una persona o entidad aparece en la lista de sanciones de las Naciones Unidas. Al enviar información de identificación como el tipo de documento y el número de documento, los usuarios pueden determinar rápidamente si un individuo u organización está sujeto a sanciones internacionales.
> Canonical docs: https://docs.verifik.co/verifik-es/background-check/international/onu-background-check/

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
| `documentType` | `string` | No | — | Tipo de documento que desea solicitar Example: `CC`. |
| `documentNumber` | `string` | No | — | Número de documento a consultar, sin espacios ni puntos Example: `80251972`. |
| `fullName` | `string` | No | — | En lugar de documentType y documentNumber, puede pasar el nombre directamente de la persona/empresa |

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

> **INFO: Tarifas y Facturación**
- **Consulta por nombre (`fullName` enviado):** Se cobra con `world_api_onu` (**$0.10 USD** tarifa estándar), incluso si también se envían parámetros de documento.
- **Consulta por documento (`documentType` + `documentNumber` sin `fullName`):** Verifik consulta primero el nombre oficial y luego valida la lista ONU — se cobra con `world_api_onu_document` (**$0.30 USD** tarifa estándar, registrado como `dynamic_query_premium` en el historial).
- **Indisponibilidad de la lista:** Si la lista oficial de la ONU no puede descargarse o procesarse, la API responde **HTTP 409 (`data_source_unavailable_try_again`)** con **costo $0** (sin descuento de créditos).

### Características

-   **Verificación de Sanciones de la ONU**: Verificar si personas o entidades están listadas en las listas de sanciones de la ONU
-   **Cumplimiento Internacional**: Asegurar el cumplimiento con regulaciones globales
-   **Evaluación de Riesgos**: Reducir riesgos financieros y reputacionales
-   **Requisitos Regulatorios**: Esencial para estándares regulatorios de KYC y AML
-   **Respuesta Estructurada**: Formato de datos organizado para fácil integración
-   **Múltiples Lenguajes de Programación**: Soporte para JavaScript, Python, PHP y Swift
-   **Manejo de Errores**: Respuestas de error completas para varios escenarios

## Casos de Uso

- **Cumplimiento Internacional**: Asegurar que las operaciones de su negocio cumplan con las sanciones de las Naciones Unidas verificando la identidad de individuos y entidades
- **Evaluación de Riesgos**: Reducir riesgos financieros y reputacionales identificando personas u organizaciones sancionadas antes de realizar transacciones
- **Requisitos Regulatorios**: Esencial para industrias como banca, finanzas y seguros para cumplir con estándares regulatorios globales de KYC y AML

Referencia Markdown en texto plano

### Endpoint

```
GET https://api.verifik.co/v2/onu
```

- Query params: `documentType`, `documentNumber`, `fullName`
