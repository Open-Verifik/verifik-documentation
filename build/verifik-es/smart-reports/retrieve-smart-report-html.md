# Recuperar HTML de Smart Report

> Recupera el HTML renderizado del reporte, los datos de la fila del lote y el puntaje de verificación opcional dentro de un sobre JSON.
> Canonical docs: https://docs.verifik.co/verifik-es/smart-reports/retrieve-smart-report-html/

### Endpoint

**GET** `https://api.verifik.co/v2/smart-reports/{id}/html`

Este endpoint también es accesible a través del proxy de Smart-Agent en https://ai.verifik.co/v2/smart-reports/{id}/html usando tu propio encabezado por cliente Authorization: Bearer </head><body><h1>Verification Report</h1></body></html>",
    "verificationScore": {},
    "row": {
      "rowIndex": 0,
      "status": "completed",
      "inputData": {
        "documentType": "CC",
        "documentNumber": "1032386359"
      },
      "results": {},
      "errors": []
    }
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

#### 403

```json
{
  "message": "Shared x402 execution is forbidden on this endpoint",
  "code": "Forbidden"
}
```

#### 404

```json
{
  "message": "template_not_found",
  "code": "NotFound"
}
```

#### 409

```json
{
  "message": "unknown_score_profile",
  "code": "unknown_score_profile"
}
```

Recupera el HTML renderizado para un `SmartReport`, junto con su `batchId`, `templateId`, `rowIndex`, `verificationScore` opcional y el payload correspondiente de `row` (`rowIndex`, `status`, `inputData`, `results`, `errors`).

**Importante**: Este endpoint responde con `Content-Type: application/json` y devuelve la cadena HTML dentro de `data.html`, **no** como un documento `text/html` sin formato.

#### Códigos de error

| Estado | Código / Tipo de error | Causa |
| ------ | ---------------------- | ----- |
| `401` | `Unauthorized` | JWT ausente o inválido. |
| `403` | `Forbidden` | Se intentó ejecución compartida x402; utiliza tu propio JWT por cliente. |
| `404` | `not_found` | El ID del reporte no existe o pertenece a otro cliente. |
| `404` | `template_not_found` | No se encontró la plantilla vinculada. |
| `409` | `MissingParameter` | Falló la validación Joi en parámetros de ruta o consulta. |
| `409` | `row_not_found` | El `rowIndex` solicitado no existe en el lote. |
| `409` | `unknown_score_profile` | No se reconoce el `scoreProfile` suministrado. |
| `422` | `UnprocessableEntity` | Error de validación de Mongoose. |

### Integración con Webhooks y MCP

- **Equivalente MCP**: Los agentes de IA pueden recuperar el HTML renderizado del reporte y la estructura de la fila mediante la herramienta MCP `smart_report_get_html`. Consulta [MCP y Agentes de IA](/verifik-es/smart-reports/mcp-and-ai-agents).
- **Webhooks**: La ruta `htmlUrl` (`/v2/smart-reports/{id}/html`) se incluye en las respuestas de [Ejecutar un Smart Report](/verifik-es/smart-reports/run-a-smart-report), [Recuperar un Smart Report](/verifik-es/smart-reports/retrieve-a-smart-report) y [Generar PDF de Smart Report](/verifik-es/smart-reports/generate-smart-report-pdf). Consulta [Webhooks de SmartReports](/verifik-es/resources/smart-reports-webhooks).

### Notas

- Dado que la respuesta HTTP usa `application/json`, extrae `data.html` del payload JSON antes de incrustarlo en un webview, iframe o renderizador de PDF.
- `data.verificationScore` está presente cuando se pasa `score=true`.
- `data.row` es `null` si no hay ningún objeto de fila de lote adjunto para el contexto.

### Relacionados

- [Descripción general de SmartReports](/verifik-es/smart-reports)
- [Guía de API Headless](/verifik-es/smart-reports/headless-api-guide)
- [MCP y Agentes de IA](/verifik-es/smart-reports/mcp-and-ai-agents)
- [Webhooks de SmartReports](/verifik-es/resources/smart-reports-webhooks)
- [Generar PDF de Smart Report](/verifik-es/smart-reports/generate-smart-report-pdf)
- [Descargar PDF de Smart Report](/verifik-es/smart-reports/download-smart-report-pdf)

Referencia Markdown en texto plano

### Endpoint

```
GET https://api.verifik.co/v2/smart-reports/{id}/html
```

- Path params: `id`
- Query params: `rowIndex`, `preview`, `score`, `scoreProfile`
