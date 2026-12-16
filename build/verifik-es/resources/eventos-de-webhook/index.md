# Eventos de Webhook y Reenvío

> Lista, inspecciona historial de reintentos, sincroniza y reenvía manualmente entregas de webhooks Core mediante /v2/webhook-events.
> Canonical docs: https://docs.verifik.co/verifik-es/resources/eventos-de-webhook/

Cada despacho de webhook Core genera un registro persistente `WebhookEvent` con el estado de entrega, código HTTP, latencia (`latencyMs`), número de intento, diagnósticos de error y el payload transmitido. Usa `/v2/webhook-events` para auditar entregas, inspeccionar cadenas de reintentos y disparar reenvíos manuales.

---

## Resumen de Endpoints

| Método | Endpoint | Propósito |
| --- | --- | --- |
| `GET` | `/v2/webhook-events` | Listar y filtrar registros de entregas de webhook de tu cuenta |
| `GET` | `/v2/webhook-events/:id` | Consultar un evento específico (pasa `?allSameEvents=true` para incluir todos los reintentos) |
| `PUT` | `/v2/webhook-events/:id/resend` | Reenviar de forma síncrona un evento previo (compatible con eventos de `ProjectFlow` y de producto) |
| `POST` | `/v2/webhook-events/sync` | Sincronizar / refrescar el estado de eventos de webhook pendientes |

---

## 1. Listar Eventos de Webhook (`GET /v2/webhook-events`)

Consulta entregas filtrando por webhook, `ProjectFlow`, `AppRegistration`, tipo de evento o resultado.

### Parámetros de Consulta

| Parámetro | Tipo | Descripción |
| --- | --- | --- |
| `page` | `number` | Número de página (predeterminado `1`) |
| `perPage` | `number` | Registros por página (predeterminado `20`) |
| `where_webhook` | `string` | Filtrar por `_id` del Webhook |
| `where_projectFlow` | `string` | Filtrar por `_id` del ProjectFlow |
| `where_appRegistration` | `string` | Filtrar por `_id` del AppRegistration |
| `where_type` | `string` | Tipo exacto del evento (p. ej., `onboarding_app_registration_completed`, `onboarding_document_liveness_failed`) |
| `where_status` | `string` | Estado en cola (`sent`, `queue`, `processing`, `received`, `failed`) |
| `where_response.status` | `string` | Resultado (`success` o `fail`) |

```bash
curl -X GET "https://api.verifik.co/v2/webhook-events?where_webhook=66df272bf82f3bfab17dea9b&page=1&perPage=20" \
  -H "Authorization: Bearer <tu_token_jwt>"
```

### Registro de Entrega de Ejemplo

```json
{
  "_id": "674fa0129c114e0019b10021",
  "eventId": "evt_674fa0129c114e0019b10021",
  "webhook": "66df272bf82f3bfab17dea9b",
  "projectFlow": "66df24f4c80823e06a348019",
  "appRegistration": "674f9e2b1d8c3a001f4b9012",
  "type": "onboarding_document_liveness_failed",
  "status": "sent",
  "attempt": 1,
  "signed": true,
  "sentAt": "2026-10-30T22:25:01.104Z",
  "response": {
    "status": "success",
    "httpStatus": 200,
    "latencyMs": 118,
    "errorCode": null
  }
}
```

---

## 2. Inspeccionar Evento y Cadena de Reintentos (`GET /v2/webhook-events/:id`)

Recupera el detalle completo de un evento. Agrega `allSameEvents=true` para obtener todos los intentos de reintento asociados a la misma entrega inicial (`firstEvent`).

```bash
curl -X GET "https://api.verifik.co/v2/webhook-events/674fa0129c114e0019b10021?allSameEvents=true" \
  -H "Authorization: Bearer <tu_token_jwt>"
```

---

## 3. Reenviar un Evento de Webhook (`PUT /v2/webhook-events/:id/resend`)

Dispara un reenvío inmediato y síncrono del evento usando la URL actual del webhook y su secreto activo. Funciona tanto para eventos de `ProjectFlow` (SmartEnroll) como para eventos a nivel de producto (Vivacidad de Documentos, SmartFleet, SmartBatch, SmartSign).

```bash
curl -X PUT "https://api.verifik.co/v2/webhook-events/674fa0129c114e0019b10021/resend" \
  -H "Authorization: Bearer <tu_token_jwt>"
```

El reenvío conserva el mismo encabezado `X-Verifik-Event-Id`, incrementa `X-Verifik-Attempt` y genera nuevos valores para `X-Verifik-Timestamp` y `X-Verifik-Signature`.

---

## 4. Sincronizar Eventos (`POST /v2/webhook-events/sync`)

Sincroniza los estados pendientes de entrega de eventos de webhook para tu espacio de trabajo.

```bash
curl -X POST "https://api.verifik.co/v2/webhook-events/sync" \
  -H "Authorization: Bearer <tu_token_jwt>" \
  -H "Content-Type: application/json"
```

---

## Recursos Relacionados

- [Guía de Webhooks](/verifik-es/resources/webhooks)
- [Probar un Webhook](/verifik-es/resources/probar-un-webhook)
- [Rotar Secreto de Webhook](/verifik-es/resources/rotar-secreto-webhook)
- [Eventos soportados](/verifik-es/resources/eventos-soportados)
