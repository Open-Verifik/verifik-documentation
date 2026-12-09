# Eliminar un Smart Report

> Elimina un SmartReport perteneciente a tu cliente autenticado y recibe el documento eliminado.
> Canonical docs: https://docs.verifik.co/verifik-es/smart-reports/delete-a-smart-report/

### Endpoint

**DELETE** `https://api.verifik.co/v2/smart-reports/{id}`

Este endpoint también es accesible a través del proxy de Smart-Agent en https://ai.verifik.co/v2/smart-reports/{id} usando tu propio encabezado por cliente Authorization: Bearer . La ejecución compartida mediante x402 está bloqueada con 403 Forbidden.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer ` | Yes |

### Path Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `id` | `string` | Yes | — | ObjectId de SmartReport a eliminar. |

### Example Path Parameters

```json
{
  "id": "id_123456"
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
    "name": "Background Check - Applicant 42",
    "status": "generated",
    "externalRefId": "applicant-42",
    "rowIndex": 0,
    "createdByChannel": "api",
    "createdAt": "2026-11-24T20:00:00.000Z",
    "updatedAt": "2026-11-24T20:00:04.000Z"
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
  "message": "\"id\" must be a valid ObjectId",
  "code": "MissingParameter"
}
```

Elimina un registro `SmartReport` perteneciente al cliente autenticado. En caso de éxito, la API devuelve el documento `SmartReport` eliminado dentro de `{ "data": ... }`.

Si el ID del reporte no existe o pertenece a otro cliente, el endpoint devuelve `404 Not Found` (`{ "message": "not_found", "code": "NotFound" }`). Eliminar un reporte borra el documento `SmartReport` sin eliminar los datos subyacentes de verificación del `SmartBatch`.

### Notas

- Las llamadas posteriores a `GET /v2/smart-reports/{id}` devuelven `{ "data": null }`, mientras que `PUT`, `DELETE`, `/generate`, `/download`, `/html` y `/send-email` devuelven `404` (`not_found`).
- Eliminar un `SmartReport` no emite webhooks de entrega ni de generación de reporte; consulta [Webhooks de SmartReports](/verifik-es/resources/smart-reports-webhooks) y [MCP y Agentes de IA](/verifik-es/smart-reports/mcp-and-ai-agents) para conocer los detalles de automatización del ciclo de vida.

### Relacionados

- [Descripción general de SmartReports](/verifik-es/smart-reports)
- [Guía de API Headless](/verifik-es/smart-reports/headless-api-guide)
- [MCP y Agentes de IA](/verifik-es/smart-reports/mcp-and-ai-agents)
- [Webhooks de SmartReports](/verifik-es/resources/smart-reports-webhooks)
- [Listar Smart Reports](/verifik-es/smart-reports/list-smart-reports)
- [Crear un Smart Report](/verifik-es/smart-reports/create-a-smart-report)

Referencia Markdown en texto plano

### Endpoint

```
DELETE https://api.verifik.co/v2/smart-reports/{id}
```

- Path params: `id`
