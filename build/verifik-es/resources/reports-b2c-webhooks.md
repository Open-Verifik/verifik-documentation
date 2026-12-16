# Webhooks de Reports B2C (`/v3/reports-b2c/webhooks`)

> Referencia de /v3/reports-b2c/webhooks — eventos del ciclo de vida de órdenes y paquetes, verificación HMAC-SHA256 sobre JSON canónico, rotación dual de secretos y registro de entregas.
> Canonical docs: https://docs.verifik.co/verifik-es/resources/reports-b2c-webhooks/

Reports B2C opera un pipeline dedicado de webhooks para integraciones de revendedores y tiendas, cubriendo órdenes de reportes, compra de paquetes prepago, exportación de PDF y enlaces compartidos.

---

## Endpoints de Gestión

Todos los endpoints requieren un encabezado válido `Authorization: Bearer <token>`.

| Método | Endpoint | Descripción |
| --- | --- | --- |
| `GET` | `/v3/reports-b2c/webhooks` | Listar webhooks configurados de Reports B2C |
| `POST` | `/v3/reports-b2c/webhooks` | Crear un webhook (devuelve el `secret` con prefijo `whsec_` una sola vez) |
| `PATCH` | `/v3/reports-b2c/webhooks/:id` | Actualizar `url`, `events`, `isActive` o `description` |
| `DELETE` | `/v3/reports-b2c/webhooks/:id` | Eliminar un webhook |
| `POST` | `/v3/reports-b2c/webhooks/:id/rotate-secret` | Rotar el secreto de firma con periodo de gracia dual de 24 horas |
| `POST` | `/v3/reports-b2c/webhooks/:id/test` | Enviar un evento firmado `webhook.test` para probar tu receptor |
| `GET` | `/v3/reports-b2c/webhooks/:id/deliveries` | Listar intentos recientes de entrega y respuestas HTTP |

---

## Eventos Suscribibles

Pasa `"events": ["*"]` (predeterminado) para recibir todos los eventos del ciclo de vida, o suscríbete a un subconjunto. Haz clic en cualquier fila para inspeccionar su sobre JSON canónico exacto, encabezados, campos y verificación:

| Tipo de evento | Cuándo se dispara | Referencia (.md) |
| --- | --- | --- |
| `order.created` | Se dispara cuando se crea una nueva orden de reporte Reports B2C desde la tienda o la API de revendedor. | [order.created](https://docs.verifik.co/verifik-es/resources/webhooks/eventos/reports-b2c-order-created.md) |
| `order.paid` | Se dispara cuando el pago (o redención de crédito de paquete prepago) se confirma para una orden Reports B2C. | [order.paid](https://docs.verifik.co/verifik-es/resources/webhooks/eventos/reports-b2c-order-paid.md) |
| `order.running` | Se dispara cuando Verifik inicia las consultas a fuentes oficiales para los módulos de una orden Reports B2C. | [order.running](https://docs.verifik.co/verifik-es/resources/webhooks/eventos/reports-b2c-order-running.md) |
| `order.completed` | Evento terminal exitoso emitido cuando todos los módulos de una orden Reports B2C finalizan correctamente. | [order.completed](https://docs.verifik.co/verifik-es/resources/webhooks/eventos/reports-b2c-order-completed.md) |
| `order.partial` | Se dispara cuando un reporte finaliza con resultados parciales porque una o más fuentes oficiales secundarias no respondieron. | [order.partial](https://docs.verifik.co/verifik-es/resources/webhooks/eventos/reports-b2c-order-partial.md) |
| `order.updated` | Se dispara cuando se actualizan los metadatos, módulos refrescados o estado de una orden Reports B2C existente. | [order.updated](https://docs.verifik.co/verifik-es/resources/webhooks/eventos/reports-b2c-order-updated.md) |
| `order.failed` | Evento terminal de fallo emitido cuando falla la generación del reporte en fuentes oficiales requeridas. | [order.failed](https://docs.verifik.co/verifik-es/resources/webhooks/eventos/reports-b2c-order-failed.md) |
| `order.refunded` | Evento terminal emitido cuando se reembolsa el pago de una orden Reports B2C o se revierte el crédito del paquete. | [order.refunded](https://docs.verifik.co/verifik-es/resources/webhooks/eventos/reports-b2c-order-refunded.md) |
| `order.expired` | Evento terminal emitido cuando una orden Reports B2C impaga o abandonada expira antes de completarse. | [order.expired](https://docs.verifik.co/verifik-es/resources/webhooks/eventos/reports-b2c-order-expired.md) |
| `order.pdf_exported` | Se dispara cuando finaliza la generación del archivo PDF descargable de una orden Reports B2C. | [order.pdf_exported](https://docs.verifik.co/verifik-es/resources/webhooks/eventos/reports-b2c-order-pdf-exported.md) |
| `order.share_link_created` | Se dispara cuando se crea un enlace compartible con token para una orden de reporte Reports B2C. | [order.share_link_created](https://docs.verifik.co/verifik-es/resources/webhooks/eventos/reports-b2c-order-share-link-created.md) |
| `order.share_link_revoked` | Se dispara cuando se revoca un enlace compartible previamente emitido para una orden Reports B2C. | [order.share_link_revoked](https://docs.verifik.co/verifik-es/resources/webhooks/eventos/reports-b2c-order-share-link-revoked.md) |
| `pack_order.paid` | Se dispara cuando se completa la compra de un paquete prepago de reportes y se acreditan los créditos al cliente. | [pack_order.paid](https://docs.verifik.co/verifik-es/resources/webhooks/eventos/reports-b2c-pack-order-paid.md) |
| `pack_order.expired` | Se dispara cuando expira la orden de compra de un paquete prepago antes de recibir pago. | [pack_order.expired](https://docs.verifik.co/verifik-es/resources/webhooks/eventos/reports-b2c-pack-order-expired.md) |
| `webhook.test` | Entrega sintética firmada emitida por `POST /v3/reports-b2c/webhooks/:id/test` para validar conectividad y firma HMAC-SHA256 sobre JSON canónico. | [webhook.test](https://docs.verifik.co/verifik-es/resources/webhooks/eventos/reports-b2c-webhook-test.md) |

---

## Verificación de Firma (JSON Canónico HMAC-SHA256)

Cada entrega de Reports B2C incluye estos encabezados:

| Encabezado | Descripción |
| --- | --- |
| `User-Agent` | `Verifik-Reports-Webhooks/3.0` |
| `X-Timestamp` | Marca de tiempo Unix (segundos) — aplica una ventana de tolerancia de **300 segundos** |
| `X-Signature-V2` | **Recomendado:** `HMAC-SHA256(secret, canonicalJson(payload))` — JSON UTF-8 compacto con claves ordenadas recursivamente |
| `X-Signature-V2-Previous` | Presente durante la ventana de rotación de 24 horas; `HMAC-SHA256(previousSecret, canonicalJson(payload))` |
| `X-Signature-Simple` | `HMAC-SHA256(secret, "${timestamp}:${entityId}:${status}:${webhookType}")` |
| `X-Signature` | `HMAC-SHA256(secret, rawBodyUtf8)` |

### Política de Entrega y Reintentos
- **Timeout**: `5000` ms por intento.
- **Intentos**: Hasta **3 intentos** en total (entrega inicial + reintentos tras `15s` y `60s`).
- **Seguridad**: Los endpoints en producción requieren HTTPS y pasan validación SSRF.

#### Node.js (Verificación JSON Canónico)

```javascript
const crypto = require('crypto');

function canonicalJson(value) {
  if (Array.isArray(value)) {
    return `[${value.map((v) => (v === undefined ? 'null' : canonicalJson(v))).join(',')}]`;
  }
  if (value && typeof value === 'object') {
    const keys = Object.keys(value)
      .filter((k) => value[k] !== undefined)
      .sort();
    return `{${keys.map((k) => `${JSON.stringify(k)}:${canonicalJson(value[k])}`).join(',')}}`;
  }
  return JSON.stringify(value ?? null);
}

function verifyReportsB2cWebhook(payload, headers, secret) {
  const ts = Number(headers['x-timestamp']);
  if (!Number.isFinite(ts) || Math.abs(Math.floor(Date.now() / 1000) - ts) > 300) {
    return false;
  }
  const expected = crypto
    .createHmac('sha256', secret)
    .update(canonicalJson(payload), 'utf8')
    .digest('hex');

  const candidates = [headers['x-signature-v2'], headers['x-signature-v2-previous']].filter(Boolean);
  return candidates.some((sig) => {
    const a = Buffer.from(expected, 'utf8');
    const b = Buffer.from(String(sig).trim().toLowerCase(), 'utf8');
    return a.length === b.length && crypto.timingSafeEqual(a, b);
  });
}
```

#### Python (Verificación JSON Canónico)

```python
import hashlib
import hmac
import json
import time

def verify_reports_b2c_webhook(payload: dict, headers: dict, secret: str) -> bool:
    ts = int(headers.get("x-timestamp", "0"))
    if abs(int(time.time()) - ts) > 300:
        return False

    canonical = json.dumps(payload, sort_keys=True, separators=(",", ":"), ensure_ascii=False)
    expected = hmac.new(secret.encode("utf-8"), canonical.encode("utf-8"), hashlib.sha256).hexdigest()

    for header_name in ("x-signature-v2", "x-signature-v2-previous"):
        candidate = headers.get(header_name)
        if candidate and hmac.compare_digest(expected, candidate.strip().lower()):
            return True
    return False
```

---

## Recursos Relacionados

- [Guía de Webhooks](/verifik-es/resources/webhooks) — Comparativa completa de los 3 pipelines
- [Webhooks de SmartReports](/verifik-es/resources/smart-reports-webhooks) — Callbacks de SmartBatch y SmartReports en `/v2/webhooks`
- [Webhooks de SmartAccess Auth](/verifik-es/acceso/usuarios-sesiones-webhooks) — `/v3/auth/webhooks`
