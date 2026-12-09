# Descargar muestra de plantilla

> Renderiza una plantilla de Smart Report a un archivo PDF binario descargable usando datos de muestra o HTML personalizado
> Canonical docs: https://docs.verifik.co/verifik-es/smart-reports/download-template-sample/

### Endpoint

**POST** `https://api.verifik.co/v2/smart-report-templates/{id}/download-sample`

El proxy de Smart-Agent (https://ai.verifik.co) expone las mismas rutas /v2/... y requiere tu propio encabezado Authorization: Bearer .

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer ` | Yes |

### Path Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `id` | `string` | Yes | — | ObjectId de la plantilla de Smart Report. |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `sampleData` | `object` | No | — | Datos de muestra (inputData, results, batchName, rowIndex). Usa template.sampleData si se omite. |
| `printHtml` | `string` | No | — | Cadena HTML prerrenderizada opcional para generar el PDF directamente. |

### Example Path Parameters

```json
{
  "id": "id_123456"
}
```

### Example Request Body

```json
{
  "sampleData": {
    "batchName": "Driver Onboarding Sample",
    "rowIndex": 0,
    "inputData": {
      "documentType": "CC",
      "documentNumber": "1020304050"
    },
    "results": {
      "identity": {
        "fullName": "Mateo Rojas",
        "status": "active"
      }
    }
  }
}
```

### Sample Responses

#### 401

```json
{
  "message": "Unauthorized",
  "code": "Unauthorized"
}
```

#### 404

```json
{
  "message": "Template not found",
  "code": "template_not_found"
}
```

#### 409

```json
{
  "message": "\"sampleData\" must be an object",
  "code": "MissingParameter"
}
```

Renderiza una plantilla de Smart Report guardada (`{id}`) en un archivo PDF binario y transmítelo directamente en la respuesta HTTP (`Content-Type: application/pdf`). Puedes proporcionar `sampleData` en el cuerpo de la solicitud, omitirlo para usar el `sampleData` guardado en la plantilla, o enviar un `printHtml` prerrenderizado.

En pipelines headless y suites de verificación de CI, usa este endpoint después de iterar con [Previsualizar HTML de plantilla](/verifik-es/smart-reports/preview-template-html) para inspeccionar en disco la paginación real de Chromium o PDFKit, fuentes personalizadas, marcas de agua, encabezados/pies de página y márgenes de página antes de promover la plantilla a ejecuciones de `SmartBatch` en producción. Se admiten cuerpos de solicitud JSON de hasta `64MB`.

### Notas

- No llames a `res.json()` en una respuesta `200` de este endpoint; lee la respuesta como un búfer binario (`arraybuffer` / `bytes` / `io.Copy`) y guárdala en disco o en almacenamiento de objetos.
- Si omites `sampleData` y `printHtml` (por ejemplo, enviando `{}`), el endpoint usa el campo `sampleData` guardado en la propia plantilla.
- Para comprobaciones rápidas e iterativas del diseño sin generar el PDF completo, usa [Previsualizar HTML de plantilla](/verifik-es/smart-reports/preview-template-html).

### Relacionado

- [Descripción general de Smart Reports](/verifik-es/smart-reports)
- [Guía de la API Headless](/verifik-es/smart-reports/headless-api-guide)
- [MCP y agentes de IA](/verifik-es/smart-reports/mcp-and-ai-agents)
- [Webhooks de Smart Reports](/verifik-es/resources/smart-reports-webhooks)
- [Enviar muestra de plantilla](/verifik-es/smart-reports/send-template-sample)
- [Previsualizar HTML de plantilla](/verifik-es/smart-reports/preview-template-html)
- [Recuperar una plantilla de reporte](/verifik-es/smart-reports/retrieve-a-report-template)

Referencia Markdown en texto plano

### Endpoint

```
POST https://api.verifik.co/v2/smart-report-templates/{id}/download-sample
```

- Path params: `id`
- Body params: `sampleData`, `printHtml`
