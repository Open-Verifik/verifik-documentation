# Descargar PDF de Smart Report

> Descarga el flujo binario del PDF renderizado para una fila de un SmartReport.
> Canonical docs: https://docs.verifik.co/verifik-es/smart-reports/download-smart-report-pdf/

### Endpoint

**GET** `https://api.verifik.co/v2/smart-reports/{id}/download`

Este endpoint también es accesible a través del proxy de Smart-Agent en https://ai.verifik.co/v2/smart-reports/{id}/download usando tu propio encabezado por cliente Authorization: Bearer . La ejecución compartida mediante x402 está bloqueada con 403 Forbidden.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/pdf` | Yes |
| `Authorization` | `Bearer ` | Yes |

### Path Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `id` | `string` | Yes | — | ObjectId de SmartReport. |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `rowIndex` | `number` | No | `dataSnapshot.rowIndex` | Índice de fila base cero a descargar. Toma por defecto dataSnapshot.rowIndex y luego 0. |

### Example Path Parameters

```json
{
  "id": "id_123456"
}
```

### Example Query

```json
{
  "rowIndex": 0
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
  "message": "row_not_found",
  "code": "row_not_found"
}
```

#### 422

```json
{
  "message": "UnprocessableEntity",
  "code": "UnprocessableEntity"
}
```

Descarga el archivo PDF renderizado de un `SmartReport` como un flujo binario (`Content-Type: application/pdf`). Utiliza este endpoint siempre que tu backend, portal o integración necesite los bytes crudos del PDF en lugar del sobre JSON en base64 devuelto por [Generar PDF de Smart Report](/verifik-es/smart-reports/generate-smart-report-pdf).

El parámetro de consulta opcional `rowIndex` selecciona qué fila del `SmartBatch` vinculado renderizar o descargar. Si se omite `rowIndex`, el endpoint toma por defecto `dataSnapshot.rowIndex` del `SmartReport`, y luego `0`.

#### Códigos de error

| Estado | Código / Tipo de error | Causa |
| ------ | ---------------------- | ----- |
| `401` | `Unauthorized` | JWT ausente o inválido. |
| `403` | `Forbidden` | Se intentó ejecución compartida x402; utiliza tu propio JWT por cliente. |
| `404` | `not_found` | El ID del reporte no existe o pertenece a otro cliente. |
| `404` | `template_not_found` | No se encontró la plantilla vinculada. |
| `409` | `MissingParameter` | Falló la validación Joi en parámetros de ruta o consulta. |
| `409` | `row_not_found` | El `rowIndex` resuelto no existe en el lote. |
| `422` | `UnprocessableEntity` | Error de validación de Mongoose. |

### Enlaces Firmados de Corta Duración (Hasta 24h)

¿Necesitas compartir una URL de descarga PDF con un portal externo o destinatario sin exponer tu JWT Bearer?

1. Genera un enlace firmado llamando a `POST /v2/smart-reports/{id}/signed-link` (requiere `smartReportsResults.export`):

```json
{
  "ttlSeconds": 3600,
  "rowIndex": 0
}
```

- `ttlSeconds`: Entero opcional entre `60` y `86400` segundos (máximo 24 horas; por defecto `3600`).
- La respuesta devuelve `{ "data": { "reportId", "url", "relativeUrl", "expiresAt", "ttlSeconds" } }`.

2. Cualquier consumidor con la URL puede hacer `GET /v2/smart-reports/{id}/download?exp=<epoch>&sig=<hmac>` antes de `expiresAt` sin encabezado `Authorization`. Los enlaces vencidos o alterados devuelven `403` (`link_expired` / `invalid_signature`) y cada descarga queda registrada en `StaffAuditLog` (`smart_report.signed_download`).

---

### Integración con Webhooks y MCP

- **Webhooks**: Tanto `downloadUrl` (`/v2/smart-reports/{id}/download`) como `signedDownloadUrl` (enlace pre-firmado de 24h) se incluyen en las notificaciones documentadas en [Webhooks de SmartReports](/verifik-es/resources/smart-reports-webhooks).
- **Equivalente MCP**: Los agentes de IA pueden descargar PDFs con `smart_report_download_pdf` o generar enlaces firmados con `smart_report_create_signed_link`. Consulta [MCP y Agentes de IA](/verifik-es/smart-reports/mcp-and-ai-agents).

### Relacionados

- [Descripción general de SmartReports](/verifik-es/smart-reports)
- [Guía de API Headless](/verifik-es/smart-reports/headless-api-guide)
- [MCP y Agentes de IA](/verifik-es/smart-reports/mcp-and-ai-agents)
- [Webhooks de SmartReports](/verifik-es/resources/smart-reports-webhooks)
- [Generar PDF de Smart Report](/verifik-es/smart-reports/generate-smart-report-pdf)
- [Recuperar HTML de Smart Report](/verifik-es/smart-reports/retrieve-smart-report-html)

### Control de cobro de marca blanca

Tanto `GET /v2/smart-reports/{id}/download` como `POST /v2/smart-reports/{id}/signed-link` aplican cobro único de marca blanca para cuentas Starter / PAYG cuando `systemBranding.hideVerifikBranding: true`. Si el cargo de `$1.00 USD` aún no se ha registrado en `whiteLabelChargedAt`, se descuenta en la primera descarga en vivo o creación de enlace firmado (HTTP `402` si el saldo es insuficiente). Las descargas posteriores y los planes con el complemento `whiteLabel` activo cuestan **`$0.00`**.

Referencia Markdown en texto plano

### Endpoint

```
GET https://api.verifik.co/v2/smart-reports/{id}/download
```

- Path params: `id`
- Query params: `rowIndex`
