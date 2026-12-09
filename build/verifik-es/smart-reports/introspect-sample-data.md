# Introspeccionar datos de muestra

> Inspecciona JSON de verificación de muestra para descubrir rutas de campos, estructuras y configuraciones recomendadas de ReportSection
> Canonical docs: https://docs.verifik.co/verifik-es/smart-reports/introspect-sample-data/

### Endpoint

**POST** `https://api.verifik.co/v2/smart-report-templates/introspect`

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
| `sampleData` | `object` | Yes | — | Payload de verificación de muestra con batchName (string), rowIndex (number), inputData (object) y results (object) opcionales. |

### Example Request Body

```json
{
  "sampleData": {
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

#### 200

```json
{
  "data": {
    "nodes": [
      {
        "path": "results.identity",
        "shape": "object",
        "sectionType": "keyValueGrid",
        "alternatives": [
          "card",
          "table"
        ],
        "columns": [
          {
            "key": "fullName",
            "label": "Full Name"
          },
          {
            "key": "status",
            "label": "Status"
          }
        ],
        "suggestion": {
          "type": "keyValueGrid",
          "dataPath": "results.identity"
        }
      },
      {
        "path": "results.fines",
        "shape": "array",
        "sectionType": "dataTable",
        "alternatives": [
          "repeater",
          "table"
        ],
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
        ],
        "suggestion": {
          "type": "dataTable",
          "dataPath": "results.fines"
        }
      }
    ],
    "batch": [
      {
        "path": "inputData",
        "shape": "object",
        "sectionType": "keyValueGrid"
      }
    ],
    "count": 2,
    "truncated": false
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
  "message": "\"sampleData\" is required",
  "code": "MissingParameter"
}
```

Inspecciona un payload de verificación `sampleData` y recibe un mapa estructurado de rutas de campos, formas de valores, opciones recomendadas de `sectionType`, tipos de sección alternativos, columnas de tabla sugeridas y sugerencias de enlace de datos.

En la creación de reportes headless y pipelines de agentes de IA, llama a este endpoint inmediatamente después de obtener un payload de [Recuperar una respuesta simulada](/verifik-es/smart-reports/retrieve-simulated-response) o capturar una fila de `SmartBatch`. En lugar de adivinar cadenas `dataPath` o escribir lógica frágil de recorrido JSON, tu UI o agente puede utilizar los metadatos `nodes` y `batch` introspeccionados para construir `sections` válidas directamente o enriquecer el contexto del `prompt` para [Generar diseño de plantilla](/verifik-es/smart-reports/generate-template-layout). El analizador recorre hasta una profundidad de `5` y hasta `600` nodos.

### Notas

- El recorrido se detiene a una profundidad de `5` y tiene un tope de `600` nodos. Cuando un payload muy grande alcanza el límite, `truncated` es `true`.
- Este endpoint es de solo lectura y sin estado; no guarda ninguna plantilla ni consume créditos de verificación.

### Relacionados

- [Descripción general de SmartReports](/verifik-es/smart-reports)
- [Guía de API Headless](/verifik-es/smart-reports/headless-api-guide)
- [MCP y Agentes de IA](/verifik-es/smart-reports/mcp-and-ai-agents)
- [Webhooks de SmartReports](/verifik-es/resources/smart-reports-webhooks)
- [Recuperar una respuesta simulada](/verifik-es/smart-reports/retrieve-simulated-response)
- [Generar diseño de plantilla](/verifik-es/smart-reports/generate-template-layout)
- [Crear una plantilla de reporte](/verifik-es/smart-reports/create-a-report-template)

Referencia Markdown en texto plano

### Endpoint

```
POST https://api.verifik.co/v2/smart-report-templates/introspect
```

- Body params: `sampleData`
