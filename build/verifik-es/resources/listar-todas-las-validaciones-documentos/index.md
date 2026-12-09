# Listar todas las Validaciones de Documentos

> Obtén un listado de todas las validaciones de documentos con filtrado y paginación opcionales
> Canonical docs: https://docs.verifik.co/verifik-es/resources/listar-todas-las-validaciones-documentos/

### Endpoint

**GET** `https://api.verifik.co/v2/document-validations`

Este endpoint te permite obtener un listado de todas las Validaciones de Documentos dentro de la API de Verifik. Úsalo para obtener una vista detallada de múltiples validaciones, incluyendo su estado, proyecto asociado, métodos de validación y más.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `page` | `number` | No | — | Requerido: No Especifica el número de página para la paginación, comenzando desde 1. |
| `perPage` | `number` | No | — | Requerido: No Define la cantidad de elementos por página para la paginación. Example: `10`. |
| `populates[]` | `string` | No | — | Requerido: No Realiza populate del campo especificado, transformando referencias por id en objetos completos. Opciones disponibles: appRegistration, projectFlow |
| `wherestatus` | `string` | No | — | Requerido: No Condición para filtrar por estado. Opciones: ASSESSING, ACTIVE, FAILED, NEEDS_MANUAL_VERIFICATION, NOT_FOUND, EXPIRED, ACTIVE_BUT_UNVERIFIED Values: `ASSESSING`, `ACTIVE`, `FAILED`, `NEEDSMANUALVERIFICATION`, `NOTFOUND`, `EXPIRED`, `ACTIVEBUTUNVERIFIED`. |
| `wheredocumentType` | `string` | No | — | Requerido: No Filtra por tipo de documento (por ejemplo, "driver_license", "passport", "national_id") |
| `wherevalidationMethod` | `string` | No | — | Requerido: No Filtra por método de validación. Opciones: MANUAL, OCR, SCAN_PROMPT, SCAN_STUDIO Values: `MANUAL`, `OCR`, `SCANPROMPT`, `SCANSTUDIO`. |
| `wheretype` | `string` | No | — | Requerido: No Filtra por tipo de validación. Opciones: validation, login, signup, ocr, demo Values: `validation`, `login`, `signup`, `ocr`, `demo`. |

### Example Query

```json
{
  "page": 1,
  "perPage": 10,
  "populates[]": [
    "appRegistration",
    "projectFlow"
  ],
  "where_status": "ACTIVE",
  "where_documentType": "driver_license",
  "where_validationMethod": "OCR",
  "wheredocumentType": ", \"driver_license\", \"passport\", \"national_id\")"
}
```

### Sample Responses

#### 200

```json
{
  "data": [
    {
      "_id": "document_validation_123456789",
      "age": "25",
      "appRegistration": {
        "_id": "reg_123456789",
        "email": "user@example.com",
        "status": "completed"
      },
      "backUrl": "https://example.com/back",
      "client": "client_123456789",
      "country": "US",
      "createdAt": "2024-01-15T10:30:00Z",
      "documentData": {
        "firstName": "John",
        "lastName": "Doe",
        "documentNumber": "123456789",
        "birthDate": "1999-01-15"
      },
      "documentType": "driver_license",
      "frontUrl": "https://example.com/front",
      "project": "project_123456789",
      "projectFlow": {
        "_id": "flow_123456789",
        "name": "Example Flow",
        "type": "onboarding"
      },
      "status": "ACTIVE",
      "updatedAt": "2024-01-15T10:32:00Z",
      "validationResults": {
        "documentAuthenticity": "passed",
        "dataConsistency": "passed"
      }
    }
  ],
  "pagination": {
    "page": 1,
    "perPage": 10,
    "total": 1,
    "pages": 1
  },
  "signature": {
    "dateTime": "April 11, 2023 12:25 PM",
    "message": "Certified by Verifik.co"
  }
}
```

#### 400

```json
{
  "error": "Invalid query parameters",
  "message": "INVALID_PARAMETERS"
}
```

### Características

- **Listado completo**: Recupera todas las validaciones de documentos de tu cuenta
- **Paginación avanzada**: Controla la página y los elementos por página
- **Filtrado completo**: Filtra por estado, tipo de documento, método de validación y más
- **Población de datos**: Incluye información relacionada como registros de aplicación y flujos de proyecto
- **Múltiples estados**: Filtra por diferentes estados de validación
- **Tipos de documento**: Soporte para licencias de conducir, pasaportes y cédulas nacionales
- **Métodos de validación**: OCR, manual, escaneo y más
- **Múltiples lenguajes**: Soporte para JavaScript, Python, PHP y Go
- **Información detallada**: Incluye datos del documento, resultados de validación y marcas de tiempo
- **Validation Methods**: OCR, manual, scanning, and more
- **Multiple Languages**: Support for JavaScript, Python, PHP, and Swift
- **Detailed Information**: Includes document data, validation results, and timestamps

Referencia Markdown en texto plano

### Endpoint

```
GET https://api.verifik.co/v2/document-validations
```

- Query params: `page`, `perPage`, `populates[]`, `wherestatus`, `wheredocumentType`, `wherevalidationMethod`, `wheretype`
