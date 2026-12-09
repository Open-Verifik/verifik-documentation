# Eliminar una plantilla de reporte

> Elimina una plantilla personalizada de Smart Report perteneciente a tu cuenta cliente
> Canonical docs: https://docs.verifik.co/verifik-es/smart-reports/delete-a-report-template/

### Endpoint

**DELETE** `https://api.verifik.co/v2/smart-report-templates/{id}`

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
    "client": "507f1f77bcf86cd799439013",
    "name": "Colombia Driver Onboarding Report v2",
    "country": "CO",
    "category": "citizen",
    "isActive": true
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
  "message": "system_template_readonly",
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
  "message": "\"id\" must be a valid ObjectId",
  "code": "MissingParameter"
}
```

Elimina una plantilla personalizada de Smart Report perteneciente al cliente autenticado. El documento de la plantilla eliminada se devuelve dentro de `{ "data": ... }`.

En flujos de trabajo headless y pipelines de pruebas automatizadas, usa este endpoint para limpiar plantillas temporales o retirar diseños de reporte obsoletos. Las plantillas `"System"` integradas no pueden eliminarse y devuelven `403` (`system_template_readonly`). Eliminar una plantilla no consume créditos ni elimina reportes de `SmartBatch` generados previamente.

### Notas

- Las plantillas `"System"` integradas no se pueden eliminar (`403` `system_template_readonly`).
- Una vez eliminada, las solicitudes posteriores `GET`, `PUT` o `DELETE` dirigidas al mismo `{id}` devuelven `{ "data": null }` (en `GET`) o `404` `not_found` (en `PUT`/`DELETE`).

### Relacionados

- [Descripción general de SmartReports](/verifik-es/smart-reports)
- [Guía de API Headless](/verifik-es/smart-reports/headless-api-guide)
- [MCP y Agentes de IA](/verifik-es/smart-reports/mcp-and-ai-agents)
- [Webhooks de SmartReports](/verifik-es/resources/smart-reports-webhooks)
- [Listar plantillas de reporte](/verifik-es/smart-reports/list-report-templates)
- [Crear una plantilla de reporte](/verifik-es/smart-reports/create-a-report-template)
- [Recuperar una plantilla de reporte](/verifik-es/smart-reports/retrieve-a-report-template)

Referencia Markdown en texto plano

### Endpoint

```
DELETE https://api.verifik.co/v2/smart-report-templates/{id}
```

- Path params: `id`
