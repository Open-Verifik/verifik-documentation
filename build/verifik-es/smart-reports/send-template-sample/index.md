# Enviar muestra de plantilla

> Renderiza un PDF de muestra de Smart Report y envíalo por correo electrónico a uno o más destinatarios para revisión
> Canonical docs: https://docs.verifik.co/verifik-es/smart-reports/send-template-sample/

### Endpoint

**POST** `https://api.verifik.co/v2/smart-report-templates/{id}/send-sample`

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
| `id` | `string` | Yes | — | ObjectId de plantilla de Smart Report. |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `recipients` | `string[]` | Yes | — | Arreglo de direcciones de correo válidas de destinatarios (mínimo 1). |
| `sampleData` | `object` | Yes | — | Payload de muestra que contiene inputData, results, batchName y rowIndex. |
| `subject` | `string` | No | — | Línea de asunto personalizada del correo. Toma por defecto ` Sample Report: <name> usando el name` de la plantilla. Example: `Sample Report: Colombia Driver Onboarding`. |
| `language` | `string` | No | `es` | Idioma del texto del correo: "en" o "es". Toma por defecto "es". |
| `printHtml` | `string` | No | — | Documento HTML prerrenderizado opcional para convertir a PDF en lugar de renderizar desde las sections de la plantilla. |
| `pdfBase64` | `string` | No | — | Adjunto PDF codificado en base64 opcional para enviar directamente sin generación de PDF en el servidor. |

### Example Path Parameters

```json
{
  "id": "id_123456"
}
```

### Example Request Body

```json
{
  "recipients": [
    "compliance@acme.example"
  ],
  "subject": "Sample Report: Colombia Driver Onboarding",
  "language": "es",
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

#### 200

```json
{
  "success": true,
  "message": "Sample email sent successfully",
  "recipients": [
    "compliance@acme.example"
  ],
  "messageId": "<a1b2c3d4-5678-90ef-1234-567890abcdef@verifik.co>",
  "delivery": {
    "sentAt": "2026-09-10T04:15:22.000Z",
    "recipients": [
      "compliance@acme.example"
    ],
    "subject": "Sample Report: Colombia Driver Onboarding",
    "status": "sent",
    "messageId": "<a1b2c3d4-5678-90ef-1234-567890abcdef@verifik.co>",
    "errorMessage": null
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
  "message": "\"recipients\" must contain at least 1 items",
  "code": "MissingParameter"
}
```

Renderiza una plantilla guardada de Smart Report (`{id}`) con `sampleData` y envía por correo electrónico el PDF resultante directamente a uno o más destinatarios (`recipients`). Opcionalmente puedes suministrar `printHtml` para omitir la generación de HTML o `pdfBase64` para adjuntar un buffer PDF prerrenderizado.

En pipelines de CI/CD headless, flujos de aprobación de plantillas y automatizaciones de agentes de IA, usa este endpoint para distribuir vistas previas de reporte formateadas a revisores de cumplimiento o interesados de producto sin montar tu propia infraestructura de correo. Se aceptan cuerpos de solicitud JSON de hasta `64MB` para admitir fuentes incrustadas, logotipos, HTML prerrenderizado o PDFs en base64.

### Notas

- A diferencia de otros endpoints de plantillas que envuelven los payloads en `{ "data": ... }`, `send-sample` devuelve en el nivel superior los campos `success`, `message`, `recipients`, `messageId` y `delivery`.
- Si se omite `language`, el correo usa `"es"` por defecto. Pasa `"en"` para notificaciones en inglés.
- Para guardar localmente el PDF renderizado en lugar de enviarlo por correo, utiliza [Descargar muestra de plantilla](/verifik-es/smart-reports/download-template-sample).

### Relacionados

- [Descripción general de SmartReports](/verifik-es/smart-reports)
- [Guía de API Headless](/verifik-es/smart-reports/headless-api-guide)
- [MCP y Agentes de IA](/verifik-es/smart-reports/mcp-and-ai-agents)
- [Webhooks de SmartReports](/verifik-es/resources/smart-reports-webhooks)
- [Descargar muestra de plantilla](/verifik-es/smart-reports/download-template-sample)
- [Previsualizar HTML de plantilla](/verifik-es/smart-reports/preview-template-html)
- [Recuperar una plantilla de reporte](/verifik-es/smart-reports/retrieve-a-report-template)

Referencia Markdown en texto plano

### Endpoint

```
POST https://api.verifik.co/v2/smart-report-templates/{id}/send-sample
```

- Path params: `id`
- Body params: `recipients`, `sampleData`, `subject`, `language`, `printHtml`, `pdfBase64`
