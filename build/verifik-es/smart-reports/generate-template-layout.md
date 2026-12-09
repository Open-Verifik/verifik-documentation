# Generar diseño de plantilla

> Genera, añade o edita secciones estructuradas de Smart Report a partir de lenguaje natural utilizando IA
> Canonical docs: https://docs.verifik.co/verifik-es/smart-reports/generate-template-layout/

### Endpoint

**POST** `https://api.verifik.co/v2/smart-report-templates/generate-layout`

El proxy de Smart-Agent (https://ai.verifik.co) expone las mismas rutas /v2/... y requiere tu propio encabezado Authorization: Bearer .

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer ` | Yes |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `prompt` | `string` | Yes | — | Instrucciones en lenguaje natural que describen el diseño a crear, las secciones a añadir o los cambios a aplicar en modo edición. |
| `mode` | `string` | Yes | — | Modo de generación: "create", "edit" o "append". |
| `previewData` | `object` | No | — | JSON de verificación de muestra (por ejemplo inputData, results, batchName) usado para fundamentar las expresiones dataPath y columnas generadas. |
| `currentSections` | `object[]` | No | — | Arreglo existente de ReportSection. Recomendado en modo "append" para que las nuevas secciones continúen la secuencia order actual. |
| `selectedSection` | `object / null` | No | — | Objeto ReportSection objetivo a modificar cuando mode es "edit". Si es null o se omite en modo "edit", el comportamiento vuelve a "create". |

### Example Request Body

```json
{
  "prompt": "Create a clean 2-column driver summary section followed by a table of traffic citations.",
  "mode": "create",
  "previewData": {
    "batchName": "Driver Onboarding",
    "rowIndex": 0,
    "inputData": {
      "documentType": "CC",
      "documentNumber": "1020304050"
    },
    "results": {
      "identity": {
        "fullName": "Mateo Rojas",
        "status": "active"
      },
      "fines": [
        {
          "code": "C02",
          "amount": 580000,
          "status": "pending"
        }
      ]
    }
  }
}
```

### Sample Responses

#### 200 (modo create / append)

```json
{
  "data": [
    {
      "id": "sec-driver-summary",
      "type": "keyValueGrid",
      "order": 0,
      "label": "Driver Summary",
      "dataPath": "results.identity",
      "columnsPerRow": 2
    },
    {
      "id": "sec-traffic-fines",
      "type": "dataTable",
      "order": 1,
      "label": "Traffic Citations",
      "dataPath": "results.fines",
      "columns": [
        {
          "key": "code",
          "label": "Code"
        },
        {
          "key": "amount",
          "label": "Amount"
        },
        {
          "key": "status",
          "label": "Status"
        }
      ]
    }
  ]
}
```

#### 200 (modo edit)

```json
{
  "data": {
    "id": "sec-driver-summary",
    "type": "keyValueGrid",
    "order": 0,
    "label": "Driver Identity Summary",
    "dataPath": "results.identity",
    "columnsPerRow": 3
  }
}
```

#### 401

```json
{
  "message": "Unauthorized",
  "code": "Unauthorized"
}
```

#### 409

```json
{
  "message": "\"prompt\" is required",
  "code": "MissingParameter"
}
```

#### 500

```json
{
  "message": "Failed to generate valid report layout from AI response",
  "code": "InternalServerError"
}
```

Genera, añade o edita definiciones estructuradas de `ReportSection` a partir de un `prompt` en lenguaje natural utilizando el modelo de layout de Verifik (temperatura `0.2`). Pasa datos de verificación de muestra en `previewData` para que el modelo alinee los enlaces `dataPath` de las secciones y los diseños de columnas con la estructura real de tu payload.

En constructores de reportes headless y pipelines de agentes de IA, usa este endpoint para crear el esqueleto completo de diseños (`"create"`), añadir secciones adicionales a una plantilla existente (`"append"`) o refinar una única sección (`"edit"`) sin escribir el JSON de secciones a mano. Combina esta llamada con [Previsualizar HTML de plantilla](/verifik-es/smart-reports/preview-template-html) para inspeccionar la salida renderizada antes de guardarla con [Crear una plantilla de reporte](/verifik-es/smart-reports/create-a-report-template) o [Actualizar una plantilla de reporte](/verifik-es/smart-reports/update-a-report-template).

### Notas

- Los modos `"create"` y `"append"` devuelven `{ "data": [ ...ReportSection ] }` (un arreglo), mientras que el modo `"edit"` con un `selectedSection` no nulo devuelve `{ "data": { ...ReportSection } }` (un único objeto).
- Llamar a `"edit"` con `selectedSection: null` u omitiendo `selectedSection` vuelve al modo `"create"` y devuelve un arreglo.
- Este endpoint no escribe en la base de datos. Pasa las `sections` devueltas a [Previsualizar HTML de plantilla](/verifik-es/smart-reports/preview-template-html) para inspeccionar el HTML o a [Crear una plantilla de reporte](/verifik-es/smart-reports/create-a-report-template) para guardarlas.

### Relacionados

- [Descripción general de SmartReports](/verifik-es/smart-reports)
- [Guía de API Headless](/verifik-es/smart-reports/headless-api-guide)
- [MCP y Agentes de IA](/verifik-es/smart-reports/mcp-and-ai-agents)
- [Webhooks de SmartReports](/verifik-es/resources/smart-reports-webhooks)
- [Introspeccionar datos de muestra](/verifik-es/smart-reports/introspect-sample-data)
- [Previsualizar HTML de plantilla](/verifik-es/smart-reports/preview-template-html)
- [Crear una plantilla de reporte](/verifik-es/smart-reports/create-a-report-template)
- [Actualizar una plantilla de reporte](/verifik-es/smart-reports/update-a-report-template)

Referencia Markdown en texto plano

### Endpoint

```
POST https://api.verifik.co/v2/smart-report-templates/generate-layout
```

- Body params: `prompt`, `mode`, `previewData`, `currentSections`, `selectedSection`
