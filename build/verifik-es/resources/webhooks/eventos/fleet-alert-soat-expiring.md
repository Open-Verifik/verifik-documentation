# fleet_alert_soat_expiring — SmartFleet: SOAT Próximo a Vencer

> Canonical docs: https://docs.verifik.co/verifik-es/resources/webhooks/eventos/fleet-alert-soat-expiring/
Se dispara cuando el seguro obligatorio SOAT de un vehículo monitoreado entra en la ventana de aviso de vencimiento.

## Por qué y cuándo se dispara

- Se dispara cuando el seguro obligatorio SOAT de un vehículo monitoreado entra en la ventana de aviso de vencimiento.
- Se envía cuando la regla de SmartFleet tiene habilitado el canal `webhook`. Una regla con `webhookUrl` usa solo el Webhook activo con exactamente esa URL; una regla sin `webhookUrl` usa el primer Webhook activo del cliente.

### Casos borde y notas operativas

- Evento a nivel de producto (sin prefijo `onboarding_`). Si el cliente no tiene un webhook activo, la entrega se registra como `skipped` (`no_webhook_configured`).
- Si el `webhookUrl` de la regla no coincide con un webhook activo, la entrega se registra como `failed` (`webhook_url_not_registered`) y la alerta no se envía a ningún otro webhook.

## Contrato de entrega, firma y reintentos

| Propiedad | Especificación |
| --- | --- |
| Pipeline | [Plataforma Core (/v2/webhooks)](/verifik-es/resources/webhooks) |
| Dominio | Monitoreo SmartFleet |
| Método HTTP y sobre | `POST` · `{ type, object }` |
| Prefijo por flujo | No (nombre exacto de producto) |
| Firma de seguridad | HMAC-SHA256 mediante X-Verifik-Signature: t=&lt;unix&gt;,v1=&lt;hex&gt; sobre `<timestamp>.<rawBody>` (doble v1 durante la rotación de 24h; webhooks heredados sin firma hasta rotar). |
| Clave de idempotencia | `X-Verifik-Event-Id` |
| Política de reintentos | Hasta 6 reintentos: 1m → 5m → 15m → 1h → 4h → 12h (±10% jitter; respeta Retry-After en 429/503; se detiene permanentemente ante HTTP 410 Gone). |
| Timeout predeterminado | `10000 ms` |
| Evento terminal | No |
| Purga efímera de retención | No |
| Campos redactados | `otp`, `encryptedOcr`, `prompt` |
| Patrones de suscripción (`events`) | `fleet_alert_soat_expiring`, `fleet_alert_*`, `fleet_*`, `*` |

## Encabezados HTTP de ejemplo

```http
Content-Type: application/json
User-Agent: Verifik-Webhooks/2.0
X-Verifik-Event: fleet_alert_soat_expiring
X-Verifik-Event-Id: evt_6b21d698eccfdc6b1f54cb7f
X-Verifik-Timestamp: 1797445800
X-Verifik-Attempt: 1
X-Verifik-Signature: t=1797445800,v1=9f86d081884c7d659a2feaa0c55ad015a3bf4f1b2b0b822cd15d6c15b0f00a08
```

## Payload JSON de ejemplo

```json
{
  "type": "fleet_alert_soat_expiring",
  "object": {
    "alertId": "6b21d698eccfdc6b1f54cb88",
    "type": "soat_expiring",
    "severity": "warning",
    "title": "SOAT expiring soon",
    "detectedAt": "2026-12-16T18:30:00.000Z",
    "payload": {
      "checkType": "soat",
      "documentId": "SOAT-0001",
      "expiresAt": "2026-12-29T00:00:00.000Z",
      "issuer": "Example Insurer",
      "status": "VIGENTE",
      "daysRemaining": 12,
      "thresholdDays": 30,
      "statusInvalid": false
    },
    "asset": {
      "id": "6b21d698eccfdc6b1f54cb89",
      "plate": "ABC123",
      "vin": null,
      "nickname": "Truck 1",
      "group": "north",
      "country": "co"
    }
  }
}
```

## Referencia de campos

| Ruta del campo | Tipo | Obligatorio | Descripción |
| --- | --- | --- | --- |
| `type` | `string` | Sí | Cadena exacta del tipo de evento (`fleet_alert_soat_expiring`). |
| `object.alertId` | `string` | Sí | ObjectId único de la alerta SmartFleet. |
| `object.type` | `string` | Sí | Subtipo de alerta (`"soat_expiring"`). |
| `object.severity` | `string` | Sí | Severidad de la alerta (`info`, `warning` o `critical`). |
| `object.title` | `string` | Sí | Título legible de la alerta. |
| `object.detectedAt` | `string (ISO 8601)` | Sí | Marca de tiempo de detección. |
| `object.payload` | `object` | Sí | Atributos estructurados específicos de la alerta. |
| `object.payload.checkType` | `string` | Sí | Consulta que generó la alerta. |
| `object.payload.documentId` | `string` | Sí | Número de la póliza, o `null`. |
| `object.payload.expiresAt` | `string (ISO 8601)` | Sí | Fecha de vencimiento. |
| `object.payload.issuer` | `string` | Sí | Entidad que expidió la póliza, o `null`. |
| `object.payload.status` | `string` | Sí | Estado según lo reportado, o `null`. |
| `object.payload.daysRemaining` | `number` | Sí | Días completos hasta el vencimiento; negativo cuando ya pasó. |
| `object.payload.thresholdDays` | `number` | Sí | Días de aviso configurados en la regla. |
| `object.payload.statusInvalid` | `boolean` | Sí | `true` cuando el estado reportado no es válido, aunque la fecha no haya pasado. |
| `object.asset.plate` | `string` | Sí | Placa del vehículo monitoreado. |
| `object.asset.country` | `string` | Sí | Código de país ISO-2 (p. ej. `co`). |

## Acciones recomendadas en tu backend

1. Notifica al administrador de flota o conductor para renovar el SOAT antes del vencimiento.
2. Deduplica usando `X-Verifik-Event-Id` u `object.alertId` y verifica `X-Verifik-Signature`.

## Ejemplos de receptor

#### Node.js (Express)

```javascript
import crypto from 'node:crypto';
import express from 'express';

const app = express();
const SECRET = process.env.VERIFIK_WEBHOOK_SECRET; // whsec_...
const seen = new Set(); // Usa Redis o BD en producción

function verifySignature(rawBody, header, secret) {
  if (!header || !secret) return false;
  let ts = NaN;
  const sigs = [];
  for (const seg of header.split(',')) {
    const [k, v] = seg.trim().split('=');
    if (k === 't') ts = Number(v);
    if (k === 'v1' && v) sigs.push(v);
  }
  if (!Number.isFinite(ts) || !sigs.length || Math.abs(Math.floor(Date.now() / 1000) - ts) > 300) return false;
  const expected = Buffer.from(crypto.createHmac('sha256', secret).update(`${ts}.${rawBody}`, 'utf8').digest('hex'), 'utf8');
  return sigs.some((sig) => {
    const buf = Buffer.from(sig, 'utf8');
    return buf.length === expected.length && crypto.timingSafeEqual(buf, expected);
  });
}

app.post('/webhooks/verifik', express.raw({ type: 'application/json' }), (req, res) => {
  const rawBody = req.body.toString('utf8');
  if (!verifySignature(rawBody, req.headers['x-verifik-signature'], SECRET)) {
    return res.status(401).json({ error: 'Invalid signature' });
  }
  const eventId = req.headers['x-verifik-event-id'];
  if (eventId && seen.has(eventId)) return res.status(200).json({ received: true, duplicate: true });
  if (eventId) seen.add(eventId);

  const { type, object } = JSON.parse(rawBody);
  res.status(200).json({ received: true });

  if (type === 'fleet_alert_soat_expiring') {
    console.log('Handled fleet_alert_soat_expiring:', object?._id || object?.alertId);
  }
});
```

#### Next.js (App Router)

```typescript
import crypto from 'node:crypto';
import { NextRequest, NextResponse } from 'next/server';

const SECRET = process.env.VERIFIK_WEBHOOK_SECRET ?? '';

export async function POST(req: NextRequest) {
  const rawBody = await req.text();
  const header = req.headers.get('x-verifik-signature') ?? '';
  let ts = NaN;
  const v1: string[] = [];
  for (const seg of header.split(',')) {
    const [k, v] = seg.trim().split('=');
    if (k === 't') ts = Number(v);
    if (k === 'v1' && v) v1.push(v);
  }
  if (!Number.isFinite(ts) || !v1.length || Math.abs(Math.floor(Date.now() / 1000) - ts) > 300) {
    return NextResponse.json({ error: 'Invalid signature' }, { status: 401 });
  }
  const expected = Buffer.from(crypto.createHmac('sha256', SECRET).update(`${ts}.${rawBody}`, 'utf8').digest('hex'), 'utf8');
  const ok = v1.some((sig) => {
    const b = Buffer.from(sig, 'utf8');
    return b.length === expected.length && crypto.timingSafeEqual(b, expected);
  });
  if (!ok) return NextResponse.json({ error: 'Invalid signature' }, { status: 401 });

  const { type, object } = JSON.parse(rawBody);
  if (type === 'fleet_alert_soat_expiring') {
    console.log('fleet_alert_soat_expiring', req.headers.get('x-verifik-event-id'), object?._id || object?.alertId);
  }
  return NextResponse.json({ received: true });
}
```

#### Python (FastAPI)

```python
import hashlib
import hmac
import json
import os
import time
from fastapi import FastAPI, HTTPException, Request

app = FastAPI()
SECRET = os.environ["VERIFIK_WEBHOOK_SECRET"]
PROCESSED: set[str] = set()

@app.post("/webhooks/verifik")
async def handle_verifik(request: Request):
    raw_body = await request.body()
    header = request.headers.get("x-verifik-signature", "")
    ts = None
    sigs = []
    for part in header.split(","):
        if "=" not in part:
            continue
        k, v = part.strip().split("=", 1)
        if k == "t" and v.isdigit():
            ts = int(v)
        elif k == "v1" and v:
            sigs.append(v)
    if ts is None or not sigs or abs(int(time.time()) - ts) > 300:
        raise HTTPException(status_code=401, detail="Invalid signature")

    expected = hmac.new(SECRET.encode(), f"{ts}.".encode() + raw_body, hashlib.sha256).hexdigest()
    if not any(hmac.compare_digest(expected, s) for s in sigs):
        raise HTTPException(status_code=401, detail="Invalid signature")

    event_id = request.headers.get("x-verifik-event-id")
    if event_id and event_id in PROCESSED:
        return {"received": True, "duplicate": True}
    if event_id:
        PROCESSED.add(event_id)

    payload = json.loads(raw_body.decode("utf-8"))
    if payload.get("type") == "fleet_alert_soat_expiring":
        obj = payload.get("object", {})
        print("Handled fleet_alert_soat_expiring:", obj.get("_id") or obj.get("alertId"))
    return {"received": True}
```

## Probar este evento

Envía una entrega de prueba firmada usando `POST https://api.verifik.co/v2/webhooks/test`:

```bash
curl -X POST "https://api.verifik.co/v2/webhooks/test" \
  -H "Authorization: Bearer $VERIFIK_API_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "url": "https://your-app.example.com/webhooks/verifik",
    "webhookId": "<YOUR_WEBHOOK_ID>",
    "type": "fleet_alert"
  }'
```

> **Agentes IA / MCP**: Puedes inspeccionar este contrato sin costo con `verifik_describe_webhook_event(eventType="fleet_alert_soat_expiring")` y disparar una prueba en vivo con `verifik_test_webhook`.

## Recursos relacionados

- [Eventos soportados (explorador interactivo)](/verifik-es/resources/eventos-soportados)
- [Plataforma Core (/v2/webhooks)](/verifik-es/resources/webhooks)
- [Catálogo JSON legible por máquina](/webhooks-events-catalog.json)
