# Recuperar una plantilla de reporte

> Recupera una única plantilla de Smart Report por ID, incluidas sus secciones, configuración de tema y datos de muestra
> Canonical docs: https://docs.verifik.co/verifik-es/smart-reports/retrieve-a-report-template/

### Endpoint

**GET** `https://api.verifik.co/v2/smart-report-templates/{id}`

El proxy de Smart-Agent (https://ai.verifik.co) expone las mismas rutas /v2/... y requiere tu propio encabezado Authorization: Bearer .

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer ` | Yes |

### Path Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `id` | `string` | Yes | — | ObjectId de plantilla de Smart Report. |

### Example Path Parameters

```json
{
  "id": "id_123456"
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "_id": "67c1f94b2d8a1c0012a4b301",
    "name": "Colombia Driver Onboarding Report",
    "description": "Themed driver verification report for fleet onboarding",
    "client": {
      "_id": "507f1f77bcf86cd799439013",
      "name": "Acme Mobility"
    },
    "batchConfiguration": {
      "_id": "67c1f8102d8a1c0012a4b210",
      "name": "Colombia Driver Onboarding"
    },
    "country": "CO",
    "category": "citizen",
    "isActive": true,
    "pageSize": "A4",
    "layoutVersion": 2,
    "orientation": "portrait",
    "margins": {
      "top": 40,
      "right": 40,
      "bottom": 40,
      "left": 40
    },
    "pdfEngine": "puppeteer",
    "primaryColor": "#4F46E5",
    "identityColor": "#111827",
    "pageBackgroundColor": "#ffffff",
    "reportTheme": {
      "id": "light_cards",
      "scoreEnabled": true,
      "scoreProfile": "cabify_driver",
      "scoreScale": "percent"
    },
    "sections": [
      {
        "id": "sec-header",
        "type": "header",
        "order": 0,
        "label": "Driver Verification Report"
      }
    ],
    "createdAt": "2026-09-10T03:32:00.000Z",
    "updatedAt": "2026-09-10T03:35:12.000Z"
  }
}
```

#### 200 (No encontrado)

```json
{
  "data": null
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
  "message": "\"id\" must be a valid ObjectId",
  "code": "MissingParameter"
}
```

Recupera una única plantilla de Smart Report por su ObjectId (`{id}`). Esto devuelve la especificación completa de la plantilla, incluidas `sections`, `reportTheme`, `sampleData`, la configuración de diseño de página y las referencias pobladas de `batchConfiguration` y `client`.

En flujos headless y de IA, usa este endpoint para cargar el arreglo `sections` actual antes de llamar a [Generar diseño de plantilla](/verifik-es/smart-reports/generate-template-layout) en modo `append` o `edit`, para obtener el `sampleData` guardado destinado a [Previsualizar HTML de plantilla](/verifik-es/smart-reports/preview-template-html), o para inspeccionar una plantilla antes de ejecutar una actualización `PUT`. Por seguridad y eficiencia en el tamaño del payload, `security.password` y `thumbnail.image` se excluyen en este endpoint.

### Notas

- Cuando la plantilla no existe o pertenece a otro cliente, este endpoint devuelve HTTP `200` con `{ "data": null }` en lugar de `404`.
- `security.password` y `thumbnail.image` se excluyen del documento devuelto. Para renderizar o inspeccionar la miniatura de la plantilla, usa [Listar plantillas de reporte](/verifik-es/smart-reports/list-report-templates).

### Relacionados

- [Descripción general de SmartReports](/verifik-es/smart-reports)
- [Guía de API Headless](/verifik-es/smart-reports/headless-api-guide)
- [MCP y Agentes de IA](/verifik-es/smart-reports/mcp-and-ai-agents)
- [Webhooks de SmartReports](/verifik-es/resources/smart-reports-webhooks)
- [Listar plantillas de reporte](/verifik-es/smart-reports/list-report-templates)
- [Actualizar una plantilla de reporte](/verifik-es/smart-reports/update-a-report-template)
- [Eliminar una plantilla de reporte](/verifik-es/smart-reports/delete-a-report-template)
- [Descargar muestra de plantilla](/verifik-es/smart-reports/download-template-sample)

Referencia Markdown en texto plano

### Endpoint

```
GET https://api.verifik.co/v2/smart-report-templates/{id}
```

- Path params: `id`
