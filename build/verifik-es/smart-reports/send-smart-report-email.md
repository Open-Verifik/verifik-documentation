# Enviar Smart Report por correo electrónico

> Envía por correo electrónico PDFs renderizados de SmartReport a uno o más destinatarios, adjuntando opcionalmente PDFs para todas las filas o archivos prerrenderizados, y despacha webhooks de entrega.
> Canonical docs: https://docs.verifik.co/verifik-es/smart-reports/send-smart-report-email/

### Endpoint

**POST** `https://api.verifik.co/v2/smart-reports/{id}/send-email`

Este endpoint acepta payloads JSON de hasta 64 MB. También es accesible a través del proxy de Smart-Agent en https://ai.verifik.co/v2/smart-reports/{id}/send-email usando tu propio encabezado por cliente Authorization: Bearer . La ejecución compartida mediante x402 está bloqueada con 403 Forbidden.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer ` | Yes |

### Path Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `id` | `string` | Yes | — | ObjectId de SmartReport. |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `recipients` | `string[]` | Yes | — | Arreglo de direcciones de correo válidas de destinatarios (mínimo 1). |
| `subject` | `string` | No | — | Línea de asunto personalizada del correo. Example: `Background Verification Report - Applicant 42`. |
| `language` | `string` | No | `es` | Idioma del texto del correo: "en" o "es". Predeterminado "es". |
| `rowIndex` | `number` | No | — | Índice de fila base cero a renderizar y adjuntar cuando sendAll no está habilitado. Example: `0`. |
| `sendAll` | `boolean` | No | — | Cuando es true, envía hasta 50 filas (MAX_SEND_ALL_ROWS), adjuntando 1 PDF por fila cuando el lote tiene más de 1 fila. |
| `engine` | `string` | No | — | Motor de renderizado PDF: "pdfkit" o "puppeteer". |
| `printHtml` | `string` | No | — | Cadena HTML prerrenderizada (máx. 64000000 caracteres) para convertir y adjuntar. |
| `pdfBase64` | `string` | No | — | Cadena PDF codificada en base64 prerrenderizada (máx. 64000000 caracteres) para adjuntar directamente. |
| `pdfFiles` | `object[]` | No | — | Arreglo de hasta 200 objetos adjuntos ({ filename, pdfBase64 }), donde tanto filename (máx. 80 caracteres) como pdfBase64 (máx. 64000000 caracteres) son obligatorios. |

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
    "compliance@example.com"
  ],
  "subject": "Background Verification Report - Applicant 42",
  "language": "es",
  "rowIndex": 0,
  "engine": "puppeteer"
}
```

### Sample Responses

#### 200 OK (Enviado)

```json
{
  "success": true,
  "message": "Email sent successfully",
  "recipients": [
    "compliance@example.com"
  ],
  "messageId": "<message-id@example.com>"
}
```

#### 200 OK (Error de entrega)

```json
{
  "success": false,
  "message": "Failed to send email",
  "recipients": [
    "compliance@example.com"
  ],
  "messageId": null,
  "error": "SMTP transport rejected recipient"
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

Entrega un `SmartReport` por correo electrónico con reportes PDF adjuntos. Puedes dejar que Verifik renderice el PDF de una sola fila (`rowIndex`) o de todas las filas (`sendAll: true`, hasta `50` filas), o bien suministrar payloads prerrenderizados `printHtml`, `pdfBase64` o `pdfFiles`.

Enviar un correo electrónico registra `emailDelivery` en el documento `SmartReport` y emite `smart_batch_report_sent` si tiene éxito o `smart_batch_report_delivery_failed` si falla la entrega.

#### Reglas de adjuntos y entrega por lotes

- **Tope de `sendAll`**: Enviar todas las filas de un lote admite hasta `50` filas (`MAX_SEND_ALL_ROWS`). Superar las 50 filas falla con `409 Conflict` (`send_all_limit`). Cuando un lote contiene más de 1 fila, cada fila se adjunta como su propio archivo PDF.
- **Payloads prerrenderizados**: Suministra `pdfFiles` (hasta `200` elementos), `pdfBase64` o `printHtml` cuando tu integración ya haya renderizado adjuntos personalizados. Los datos de PDF corruptos devuelven `500` (`invalid_pdf`), y las solicitudes que resuelven a cero adjuntos devuelven `409 Conflict` (`no_pdf_attachments`).
- **Respuesta del resultado de entrega**: Si el transporte de correo falla después de que la validación y la preparación del PDF hayan tenido éxito, el endpoint devuelve HTTP `200 OK` con `"success": false`, `"messageId": null` y un campo `"error"` mientras registra `emailDelivery` y emite `smart_batch_report_delivery_failed`.

#### Códigos de error

| Estado | Código / Tipo de error | Causa |
| ------ | ---------------------- | ----- |
| `401` | `Unauthorized` | JWT ausente o inválido. |
| `403` | `Forbidden` | Se intentó ejecución compartida x402; utiliza tu propio JWT por cliente. |
| `404` | `not_found` | El ID del reporte no existe o pertenece a otro cliente. |
| `404` | `template_not_found` | No se encontró la plantilla vinculada. |
| `409` | `MissingParameter` | Falló la validación Joi (por ejemplo, `recipients` faltante o inválido). |
| `409` | `send_all_limit` | Se solicitó `sendAll: true` en un lote con más de `50` filas (`MAX_SEND_ALL_ROWS`). |
| `409` | `no_pdf_attachments` | No se pudieron resolver o renderizar adjuntos PDF para la solicitud. |
| `409` | `row_not_found` | El `rowIndex` solicitado no existe en el lote. |
| `422` | `UnprocessableEntity` | Error de validación de Mongoose. |
| `500` | `invalid_pdf` | El payload `pdfBase64` o `pdfFiles` suministrado no es un PDF válido. |

### Integración con Webhooks y MCP

- **Webhooks**: Emite automáticamente `smart_batch_report_sent` cuando la entrega tiene éxito o `smart_batch_report_delivery_failed` cuando la entrega falla, y registra `emailDelivery` en el `SmartReport`. Consulta [Webhooks de SmartReports](/verifik-es/resources/smart-reports-webhooks).
- **Equivalente MCP**: Los agentes de IA pueden enviar correos de reportes mediante la herramienta MCP `smart_report_send_email`. Consulta [MCP y Agentes de IA](/verifik-es/smart-reports/mcp-and-ai-agents).

### Notas

- Inspecciona siempre `success` en el cuerpo de `200 OK`, ya que los errores de transporte de correo devuelven `success: false` con `messageId: null` y `error` en lugar de un código de estado distinto de 200.
- Si deseas ejecutar pasos de verificación, generar PDFs y enviar correos en una sola llamada, utiliza [Ejecutar un Smart Report](/verifik-es/smart-reports/run-a-smart-report).

### Relacionados

- [Descripción general de SmartReports](/verifik-es/smart-reports)
- [Guía de API Headless](/verifik-es/smart-reports/headless-api-guide)
- [MCP y Agentes de IA](/verifik-es/smart-reports/mcp-and-ai-agents)
- [Webhooks de SmartReports](/verifik-es/resources/smart-reports-webhooks)
- [Generar PDF de Smart Report](/verifik-es/smart-reports/generate-smart-report-pdf)
- [Ejecutar un Smart Report](/verifik-es/smart-reports/run-a-smart-report)

### Plantilla de correo con marca y cargo de marca blanca

Para plantillas con `renderMode: "system_dossier"`, el correo utiliza automáticamente los datos de `systemBranding` (`businessName`, `logoUrl`, `brandColor`, `contactEmail`, `contactWhatsapp`, `hideVerifikBranding`). En cuentas Starter / PAYG con `hideVerifikBranding: true`, el cargo de `$1.00 USD` se realiza una sola vez en el primer envío, generación, descarga o enlace firmado en vivo (`whiteLabelChargedAt`, HTTP `402` si el saldo es insuficiente).

Referencia Markdown en texto plano

### Endpoint

```
POST https://api.verifik.co/v2/smart-reports/{id}/send-email
```

- Path params: `id`
- Body params: `recipients`, `subject`, `language`, `rowIndex`, `sendAll`, `engine`, `printHtml`, `pdfBase64`, `pdfFiles`
