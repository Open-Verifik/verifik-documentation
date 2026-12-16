# Probar un Webhook

> Envía un payload de prueba en vivo a una URL de webhook (opcionalmente firmado con el secreto whsec_ de un webhook existente) e inspecciona latencia, código HTTP y encabezados.
> Canonical docs: https://docs.verifik.co/verifik-es/resources/probar-un-webhook/

### Endpoint

**POST** `https://api.verifik.co/v2/webhooks/test`

Envía un evento de prueba síncrono a tu URL de webhook y devuelve el código de estado HTTP, la latencia y el diagnóstico de entrega. Incluye webhookId para firmar el payload de prueba con el secreto whsec_ real de ese webhook y validar tu verificación HMAC de extremo a extremo.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `url` | `string` | Yes | — | URL HTTPS destino que recibirá la solicitud POST de prueba. Example: `https://your-app.example.com/webhooks/verifik`. |
| `webhookId` | `string` | No | — | ID opcional de un webhook existente en tu cuenta. Si se proporciona, Verifik firma la prueba con su secreto activo whsec_ e incluye todos los encabezados X-Verifik-*. Example: `66df272bf82f3bfab17dea9b`. |
| `type` | `string` | No | — | Tipo de evento de muestra a simular: health_check (predeterminado), onboarding_app_registration_completed, onboarding_document_liveness_failed, document_liveness_completed, smart_batch_batch_completed, fleet_alert. |

### Example Request Body

```json
{
  "url": "https://your-app.example.com/webhooks/verifik",
  "webhookId": "66df272bf82f3bfab17dea9b",
  "type": "onboarding_document_liveness_failed"
}
```

### Sample Responses

#### 200 OK

```json
{
  "data": {
    "success": true,
    "statusCode": 200,
    "latencyMs": 142,
    "signed": true,
    "type": "onboarding_document_liveness_failed",
    "headersSent": [
      "Content-Type",
      "User-Agent",
      "X-Verifik-Event",
      "X-Verifik-Event-Id",
      "X-Verifik-Timestamp",
      "X-Verifik-Attempt",
      "X-Verifik-Signature"
    ]
  }
}
```

#### 400 Bad Request

```json
{
  "code": "InvalidParameter",
  "message": "url must be a valid public HTTPS endpoint"
}
```

## Tipos de Eventos de Muestra

| Valor de `type` | Qué simula |
| --- | --- |
| `health_check` *(predeterminado)* | Payload ligero de conectividad y validación de firma |
| `onboarding_app_registration_completed` | Registro SmartEnroll completado con metadatos de ejemplo `zelfKey` (HumanID) |
| `onboarding_document_liveness_failed` | Rechazo de Vivacidad de Documentos en Paso 2 de SmartEnroll (`isLive: false`) con resumen forense |
| `document_liveness_completed` | Evento independiente / SmartScan de Vivacidad de Documentos completada |
| `smart_batch_batch_completed` | Resumen de lote SmartBatch / SmartReports completado |
| `fleet_alert` | Alerta de monitoreo SmartFleet |

Referencia Markdown en Texto Plano

### Endpoint

```
POST https://api.verifik.co/v2/webhooks/test
```

- Parámetros de cuerpo: `url` (requerido), `webhookId` (opcional), `type` (opcional)
