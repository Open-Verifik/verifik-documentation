# order.completed — Reports B2C: Orden Completada

> Canonical docs: https://docs.verifik.co/verifik-es/resources/webhooks/eventos/reports-b2c-order-completed/
Evento terminal exitoso emitido cuando todos los módulos de una orden Reports B2C finalizan correctamente.

## Por qué y cuándo se dispara

- Se dispara cuando todos los módulos finalizan con éxito y el reporte está listo para visualización o descarga PDF.

### Casos borde y notas operativas

- Revisa `is_sandbox` / `environment` para evitar que órdenes de prueba disparen correos de producción.

## Ciclo de vida del evento

**Eventos previos habituales:**

- [`order.running`](/verifik-es/resources/webhooks/eventos/reports-b2c-order-running) — Reports B2C: Orden en Ejecución

**Posibles eventos siguientes:**

- [`order.pdf_exported`](/verifik-es/resources/webhooks/eventos/reports-b2c-order-pdf-exported) — Reports B2C: PDF Exportado
- [`order.share_link_created`](/verifik-es/resources/webhooks/eventos/reports-b2c-order-share-link-created) — Reports B2C: Enlace Compartido Creado

## Contrato de entrega, firma y reintentos

| Propiedad | Especificación |
| --- | --- |
| Pipeline | [Reports B2C (/v3/reports-b2c/webhooks)](/verifik-es/resources/reports-b2c-webhooks) |
| Dominio | Órdenes y Paquetes Reports B2C |
| Método HTTP y sobre | `POST` · `{ event_id, webhook_type, status, order_id, pack_order_id, product_code, plate, environment, is_sandbox, external_ref_id, created_at, timestamp, data }` |
| Prefijo por flujo | No (nombre exacto de producto) |
| Firma de seguridad | Recomendado: X-Signature-V2 = HMAC-SHA256(secret, canonicalJson(payload)) con ventana anti-repetición de 300s en X-Timestamp (X-Signature-V2-Previous activo durante rotación de 24h). También envía X-Signature-Simple y X-Signature. |
| Clave de idempotencia | `event_id (in JSON body)` |
| Política de reintentos | Hasta 3 intentos en total: entrega inicial + reintentos tras 15s y 60s. HTTPS y validación SSRF obligatorios en producción. |
| Timeout predeterminado | `5000 ms` |
| Evento terminal | Sí |
| Purga efímera de retención | No |
| Campos redactados | Ninguno |
| Patrones de suscripción (`events`) | `order.completed`, `*` |

## Encabezados HTTP de ejemplo

```http
Content-Type: application/json; charset=utf-8
User-Agent: Verifik-Reports-Webhooks/3.0
X-Timestamp: 1797445800
X-Signature-V2: e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855
X-Signature-Simple: a591a6d40bf420404a011733cfb7b190d62c65bf0bcda32b57b277d9ad9f146e
X-Signature: 7d865e959b2466918c9863afca942d0fb89d7c9ac0c99bafc3749504ded97730
```

## Payload JSON de ejemplo

```json
{
  "event_id": "9b1deb4d-3b7d-4bad-9bdd-2b0d7b3dcb6d",
  "webhook_type": "order.completed",
  "status": "completed",
  "order_id": "6b21d698eccfdc6b1f54cb94",
  "pack_order_id": null,
  "product_code": "co_vehicle_full",
  "plate": "KLM482",
  "environment": "live",
  "is_sandbox": false,
  "external_ref_id": "storefront-ord-2026-0842",
  "created_at": 1797445800,
  "timestamp": 1797445800,
  "data": {
    "orderId": "6b21d698eccfdc6b1f54cb94",
    "status": "completed",
    "modulesSucceeded": 6,
    "modulesTotal": 6,
    "completedAt": "2026-12-16T18:30:00.000Z"
  }
}
```

## Referencia de campos

| Ruta del campo | Tipo | Obligatorio | Descripción |
| --- | --- | --- | --- |
| `event_id` | `string (UUID)` | Sí | UUID único del evento compartido entre reintentos para deduplicación idempotente. |
| `webhook_type` | `string` | Sí | Siempre `"order.completed"` para este evento. |
| `status` | `string` | Sí | Estado actual de la orden o paquete (`"completed"`). |
| `order_id` | `string | null` | Sí | ObjectId de la orden Reports B2C (nulo en órdenes de paquete y pruebas). |
| `pack_order_id` | `string | null` | No | ObjectId de la orden de paquete prepago (presente en eventos `pack_order.*`). |
| `environment` | `string` | Sí | Entorno de ejecución `live` o `sandbox`. |
| `timestamp` | `number` | Sí | Marca de tiempo Unix (segundos) coincidente con `X-Timestamp`. |
| `data.modulesSucceeded` | `number` | No | Cantidad de módulos completados con éxito. |
| `data.completedAt` | `string (ISO 8601)` | No | Marca de tiempo de finalización. |

## Acciones recomendadas en tu backend

1. Entrega el enlace del reporte o notifica al comprador que su reporte completo está listo.

## Ejemplos de receptor

#### Node.js (Express)

```javascript
import crypto from 'node:crypto';
import express from 'express';

const app = express();
app.use(express.json({ limit: '1mb' }));

const WEBHOOK_SECRET = process.env.VERIFIK_REPORTS_B2C_WEBHOOK_SECRET;
const seenEventIds = new Set(); // Usa Redis o BD en producción

function canonicalJson(value) {
  if (Array.isArray(value)) return `[${value.map((v) => (v === undefined ? 'null' : canonicalJson(v))).join(',')}]`;
  if (value && typeof value === 'object') {
    const keys = Object.keys(value).filter((k) => value[k] !== undefined).sort();
    return `{${keys.map((k) => `${JSON.stringify(k)}:${canonicalJson(value[k])}`).join(',')}}`;
  }
  return JSON.stringify(value ?? null);
}

function verifySignature(payload, headers, secret) {
  const ts = Number(headers['x-timestamp']);
  if (!Number.isFinite(ts) || Math.abs(Math.floor(Date.now() / 1000) - ts) > 300) return false;
  const expected = crypto.createHmac('sha256', secret).update(canonicalJson(payload), 'utf8').digest('hex');
  return [headers['x-signature-v2'], headers['x-signature-v2-previous']].filter(Boolean).some((sig) => {
    const a = Buffer.from(expected, 'utf8');
    const b = Buffer.from(String(sig).trim().toLowerCase(), 'utf8');
    return a.length === b.length && crypto.timingSafeEqual(a, b);
  });
}

app.post('/webhooks/verifik-reports-b2c', (req, res) => {
  if (!verifySignature(req.body, req.headers, WEBHOOK_SECRET)) {
    return res.status(401).json({ error: 'Invalid signature' });
  }
  if (seenEventIds.has(req.body.event_id)) {
    return res.status(200).json({ received: true, duplicate: true });
  }
  seenEventIds.add(req.body.event_id);

  if (req.body.webhook_type === 'order.completed') {
    console.log('Handled order.completed:', req.body.order_id || req.body.pack_order_id, req.body.status);
  }
  return res.status(200).json({ received: true });
});
```

#### Next.js (App Router)

```typescript
import crypto from 'node:crypto';
import { NextRequest, NextResponse } from 'next/server';

const SECRET = process.env.VERIFIK_REPORTS_B2C_WEBHOOK_SECRET ?? '';

function canonicalJson(v: unknown): string {
  if (Array.isArray(v)) return `[${v.map((x) => (x === undefined ? 'null' : canonicalJson(x))).join(',')}]`;
  if (v && typeof v === 'object') {
    const rec = v as Record<string, unknown>;
    const keys = Object.keys(rec).filter((k) => rec[k] !== undefined).sort();
    return `{${keys.map((k) => `${JSON.stringify(k)}:${canonicalJson(rec[k])}`).join(',')}}`;
  }
  return JSON.stringify(v ?? null);
}

export async function POST(req: NextRequest) {
  const payload = await req.json();
  const ts = Number(req.headers.get('x-timestamp'));
  if (!Number.isFinite(ts) || Math.abs(Math.floor(Date.now() / 1000) - ts) > 300) {
    return NextResponse.json({ error: 'Expired timestamp' }, { status: 401 });
  }
  const expected = crypto.createHmac('sha256', SECRET).update(canonicalJson(payload), 'utf8').digest('hex');
  const sigs = [req.headers.get('x-signature-v2'), req.headers.get('x-signature-v2-previous')].filter(Boolean) as string[];
  const valid = sigs.some((sig) => {
    const a = Buffer.from(expected, 'utf8');
    const b = Buffer.from(sig.trim().toLowerCase(), 'utf8');
    return a.length === b.length && crypto.timingSafeEqual(a, b);
  });
  if (!valid) return NextResponse.json({ error: 'Invalid signature' }, { status: 401 });

  if (payload.webhook_type === 'order.completed') {
    console.log('order.completed', payload.event_id, payload.order_id || payload.pack_order_id);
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
SECRET = os.environ["VERIFIK_REPORTS_B2C_WEBHOOK_SECRET"]
PROCESSED: set[str] = set()

@app.post("/webhooks/verifik-reports-b2c")
async def handle_reports_b2c(request: Request):
    payload = await request.json()
    ts = int(request.headers.get("x-timestamp", "0"))
    if abs(int(time.time()) - ts) > 300:
        raise HTTPException(status_code=401, detail="Expired timestamp")

    canonical = json.dumps(payload, sort_keys=True, separators=(",", ":"), ensure_ascii=False)
    expected = hmac.new(SECRET.encode("utf-8"), canonical.encode("utf-8"), hashlib.sha256).hexdigest()
    candidates = [request.headers.get("x-signature-v2"), request.headers.get("x-signature-v2-previous")]
    if not any(c and hmac.compare_digest(expected, c.strip().lower()) for c in candidates):
        raise HTTPException(status_code=401, detail="Invalid signature")

    event_id = payload.get("event_id")
    if event_id in PROCESSED:
        return {"received": True, "duplicate": True}
    PROCESSED.add(event_id)

    if payload.get("webhook_type") == "order.completed":
        print("Handled order.completed:", payload.get("order_id") or payload.get("pack_order_id"))
    return {"received": True}
```

## Probar este evento

Envía una entrega de prueba firmada usando `POST https://api.verifik.co/v3/reports-b2c/webhooks/:id/test`:

```bash
curl -X POST "https://api.verifik.co/v3/reports-b2c/webhooks/<WEBHOOK_ID>/test" \
  -H "Authorization: Bearer $VERIFIK_API_TOKEN" \
  -H "Content-Type: application/json"
```

> **Agentes IA / MCP**: Puedes inspeccionar este contrato sin costo con `verifik_describe_webhook_event(eventType="order.completed")` y disparar una prueba en vivo con `verifik_test_webhook`.

## Recursos relacionados

- [Eventos soportados (explorador interactivo)](/verifik-es/resources/eventos-soportados)
- [Reports B2C (/v3/reports-b2c/webhooks)](/verifik-es/resources/reports-b2c-webhooks)
- [Catálogo JSON legible por máquina](/webhooks-events-catalog.json)
