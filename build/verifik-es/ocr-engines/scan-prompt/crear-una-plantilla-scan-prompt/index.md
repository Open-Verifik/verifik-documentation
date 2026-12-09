# Crear una Plantilla de Scan Prompt

> Crea una plantilla personalizada de extracción OCR para Scan Prompt con campos, tipos de documento e instrucciones mediante POST /v2/ocr/scan-prompt/template.
> Canonical docs: https://docs.verifik.co/verifik-es/ocr-engines/scan-prompt/crear-una-plantilla-scan-prompt/

### Endpoint

**POST** `https://api.verifik.co/v2/ocr/scan-prompt/template`

Crea una plantilla reutilizable de extracción OCR de Scan Prompt a nivel de cliente, definiendo los documentTypes objetivo, campos a extraer, formato de salida e instrucciones del prompt.

- Plantilla por cliente
- Reutilizable en Scan Prompt y Scan Agent

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `name` | `string` | Yes | — | Nombre visible de la plantilla OCR. Example: `Plantilla CC Personalizada`. |
| `code` | `string` | Yes | — | Código único legible por máquina para la plantilla. Example: `custom_cc_v1`. |
| `prompt` | `string` | Yes | — | Texto de instrucciones del prompt (mínimo `50` caracteres). Example: `From the provided image of the legal document, extract the fields {{fields}} in {{format}} format.`. |
| `documentTypes` | `string[]` | Yes | — | Arreglo no vacío (`1`–`100`) de tipos de documento compatibles (por ejemplo `["CC"]`). |
| `fields` | `string[]` | Yes | — | Arreglo no vacío (`1`–`100`) de claves de campos estructurados a extraer. |
| `format` | `string` | Yes | — | Formato de salida deseado (por ejemplo `json`). |
| `description` | `string` | No | — | Descripción opcional de la plantilla. Example: `Plantilla personalizada para cédulas colombianas`. |
| `project` | `string` | No | — | ObjectId de 24 caracteres del Proyecto opcional para acotar la plantilla. |
| `version` | `number` | No | `1` | Versión opcional de la plantilla (`0.1`–`9999`). |

### Example Request Body

```json
{
  "name": "Plantilla CC Personalizada",
  "code": "custom_cc_v1",
  "description": "Plantilla personalizada para cédulas colombianas",
  "prompt": "From the provided image of the legal document, extract the fields {{fields}} in {{format}} format.",
  "documentTypes": [
    "CC"
  ],
  "fields": [
    "firstName",
    "lastName",
    "documentNumber",
    "dateOfBirth"
  ],
  "format": "json",
  "version": 1
}
```

### Sample Responses

#### 200 OK

Plantilla de Scan Prompt recién creada.

```json
{
  "data": {
    "_id": "67a1b2c3d4e5f6a7b8c9d0e1",
    "name": "Plantilla CC Personalizada",
    "code": "custom_cc_v1",
    "description": "Plantilla personalizada para cédulas colombianas",
    "documentTypes": [
      "CC"
    ],
    "fields": [
      "firstName",
      "lastName",
      "documentNumber",
      "dateOfBirth"
    ],
    "prompt": "From the provided image of the legal document, extract the fields {{fields}} in {{format}} format.",
    "format": "json",
    "system": false,
    "client": "68f18d25aafc7dbd2a0bd416",
    "active": true,
    "version": 1,
    "createdAt": "2026-12-09T12:00:00.000Z"
  }
}
```

#### 409 MissingParameter

Prompt menor a 50 caracteres o campo obligatorio faltante.

```json
{
  "code": "MissingParameter",
  "message": "\"prompt\" length must be at least 50 characters long"
}
```

Referencia rápida del endpoint

### Endpoint

```
POST https://api.verifik.co/v2/ocr/scan-prompt/template
```

- Encabezados: `Content-Type: application/json`, `Authorization: Bearer <token>`
- Cuerpo obligatorio: `name`, `code`, `prompt` (mín. 50 caracteres), `documentTypes` (1–100 elementos), `fields` (1–100 elementos), `format`.
- Cuerpo opcional: `description`, `project`, `version`.
