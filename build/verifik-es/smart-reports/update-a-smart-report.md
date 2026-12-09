# Actualizar un Smart Report

> Actualiza campos de un registro SmartReport existente, incluidos nombre, estado, instantáneas, metadatos, resumen de puntaje o configuración de webhook.
> Canonical docs: https://docs.verifik.co/verifik-es/smart-reports/update-a-smart-report/

### Endpoint

**PUT** `https://api.verifik.co/v2/smart-reports/{id}`

Este endpoint también es accesible a través del proxy de Smart-Agent en https://ai.verifik.co/v2/smart-reports/{id} usando tu propio encabezado por cliente Authorization: Bearer . La ejecución compartida mediante x402 está bloqueada con 403 Forbidden.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer ` | Yes |

### Path Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `id` | `string` | Yes | — | ObjectId de SmartReport a actualizar. |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `name` | `string` | No | — | Nombre visible para el reporte. Example: `Background Check - Applicant 42 (Reviewed)`. |
| `status` | `string` | No | — | Estado del reporte: "draft", "generating", "generated", "sent" o "failed". |
| `pdfUrl` | `string` | No | — | URL almacenada del artefacto PDF generado. |
| `pdfSize` | `number` | No | — | Tamaño del PDF generado en bytes. |
| `htmlSnapshot` | `string` | No | — | Instantánea HTML guardada del reporte renderizado. |
| `pageCount` | `number` | No | — | Cantidad de páginas del PDF generado. |
| `pdfEngine` | `string` | No | — | Motor de renderizado: "pdfkit" o "puppeteer". |
| `generatedAt` | `string` | No | — | Marca de tiempo ISO 8601 de cuando se generó el reporte. |
| `generationDurationMs` | `number` | No | — | Duración de la generación del PDF en milisegundos. |
| `dataSnapshot` | `object` | No | — | Instantánea de datos de fila o de entrada usados para el reporte. |
| `externalRefId` | `string` | No | — | Identificador de correlación del llamador. Example: `applicant-42-v2`. |
| `webhookUrl` | `string` | No | — | URL webhook http o https de sobrescritura por reporte. Example: `https://webhooks.example.com/verifik`. |
| `rowIndex` | `number` | No | — | Índice de fila base cero asociado con este reporte. |
| `createdByChannel` | `string` | No | — | Canal de origen: "portal", "api", "mcp", "x402" o "webhook". |
| `verificationScoreSummary` | `object` | No | — | Metadatos de resumen de la puntuación de verificación. |
| `error` | `object o string` | No | — | Payload o mensaje de error registrado para estados fallidos. |

### Example Path Parameters

```json
{
  "id": "id_123456"
}
```

### Example Request Body

```json
{
  "name": "Background Check - Applicant 42 (Reviewed)",
  "externalRefId": "applicant-42-v2",
  "webhookUrl": "https://webhooks.example.com/verifik"
}
```

### Sample Responses

#### 200 OK

```json
{
  "data": {
    "_id": "6801a2b3c4d5e6f7a8b9c0d1",
    "template": "6801a2b3c4d5e6f7a8b9c0d2",
    "smartBatch": "6801a2b3c4d5e6f7a8b9c0d3",
    "name": "Background Check - Applicant 42 (Reviewed)",
    "status": "generated",
    "externalRefId": "applicant-42-v2",
    "webhookUrl": "https://webhooks.example.com/verifik",
    "rowIndex": 0,
    "createdByChannel": "api",
    "createdAt": "2026-11-24T20:00:00.000Z",
    "updatedAt": "2026-11-24T20:05:00.000Z"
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
  "message": "not_found",
  "code": "NotFound"
}
```

#### 409

```json
{
  "message": "\"status\" must be one of [draft, generating, generated, sent, failed]",
  "code": "MissingParameter"
}
```

Actualiza un `SmartReport` existente perteneciente al cliente autenticado. Envía únicamente los campos que deseas modificar; los campos omitidos en la solicitud permanecen sin cambios.

Si el ID del reporte no existe o pertenece a otro cliente, el endpoint devuelve `404 Not Found` (`{ "message": "not_found", "code": "NotFound" }`).

### Integración con Webhooks y MCP

- Actualizar `webhookUrl` o `externalRefId` actualiza la URL de callback destino y el ID de correlación usados por llamadas posteriores de [Generar PDF de Smart Report](/verifik-es/smart-reports/generate-smart-report-pdf) y [Enviar Smart Report por correo electrónico](/verifik-es/smart-reports/send-smart-report-email). Consulta [Webhooks de SmartReports](/verifik-es/resources/smart-reports-webhooks).
- Para inspeccionar el registro actualizado o ejecutar operaciones de reporte headless mediante un agente de IA, consulta [MCP y Agentes de IA](/verifik-es/smart-reports/mcp-and-ai-agents).

### Notas

- Actualizar un `SmartReport` solo modifica los campos guardados en el reporte; no regenera automáticamente un PDF ni envía correos. Llama a [Generar PDF de Smart Report](/verifik-es/smart-reports/generate-smart-report-pdf) o [Enviar Smart Report por correo electrónico](/verifik-es/smart-reports/send-smart-report-email) cuando quieras volver a renderizar o enviar.

### Relacionados

- [Descripción general de SmartReports](/verifik-es/smart-reports)
- [Guía de API Headless](/verifik-es/smart-reports/headless-api-guide)
- [MCP y Agentes de IA](/verifik-es/smart-reports/mcp-and-ai-agents)
- [Webhooks de SmartReports](/verifik-es/resources/smart-reports-webhooks)
- [Recuperar un Smart Report](/verifik-es/smart-reports/retrieve-a-smart-report)
- [Eliminar un Smart Report](/verifik-es/smart-reports/delete-a-smart-report)

Referencia Markdown en texto plano

### Endpoint

```
PUT https://api.verifik.co/v2/smart-reports/{id}
```

- Path params: `id`
- Body params: `name`, `status`, `pdfUrl`, `pdfSize`, `htmlSnapshot`, `pageCount`, `pdfEngine`, `generatedAt`, `generationDurationMs`, `dataSnapshot`, `externalRefId`, `webhookUrl`, `rowIndex`, `createdByChannel`, `verificationScoreSummary`, `error`
