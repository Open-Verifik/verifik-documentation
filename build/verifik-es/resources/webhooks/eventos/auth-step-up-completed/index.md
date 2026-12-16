# auth.step_up_completed — SmartAccess: Desafío Step-Up Completado

> Canonical docs: https://docs.verifik.co/verifik-es/resources/webhooks/eventos/auth-step-up-completed/
Se dispara cuando un usuario final completa un desafío Step-Up AAL2 vinculado a una acción (incluye `sandbox: true | false`).

## Por qué y cuándo se dispara

- Se dispara cuando se verifica un desafío de acción crítica (como transferencia o registro de passkey) y se emite un `stepUpProof` de un solo uso.

### Casos borde y notas operativas

- Los desafíos en Sandbox emiten `data.sandbox: true` para pruebas E2E sin contaminar métricas de producción.

## Ciclo de vida del evento

**Eventos previos habituales:**

- [`auth.login.succeeded`](/verifik-es/resources/webhooks/eventos/auth-login-succeeded) — SmartAccess: Inicio de Sesión Exitoso

## Contrato de entrega, firma y reintentos

| Propiedad | Especificación |
| --- | --- |
| Pipeline | [SmartAccess Auth (/v3/auth/webhooks)](/verifik-es/acceso/usuarios-sesiones-webhooks) |
| Dominio | SmartAccess Auth y Sesiones |
| Método HTTP y sobre | `POST` · `{ id, type, created, projectId, projectFlowId, data }` |
| Prefijo por flujo | No (nombre exacto de producto) |
| Firma de seguridad | HMAC-SHA256 mediante X-Verifik-Signature: t=&lt;unix&gt;,v1=&lt;hex&gt; sobre `<timestamp>.<rawBody>` usando el secreto whsec_ del ProjectFlow (tolerancia de 300s). |
| Clave de idempotencia | `X-Verifik-Delivery` |
| Política de reintentos | Entrega asíncrona gestionada con timeout de 5000 ms, protección SSRF y bitácora de entregas en WebhookEvents. |
| Timeout predeterminado | `5000 ms` |
| Evento terminal | No |
| Purga efímera de retención | No |
| Campos redactados | `otp`, `secret` |
| Patrones de suscripción (`events`) | `auth.step_up_completed` |

## Encabezados HTTP de ejemplo

```http
Content-Type: application/json
X-Verifik-Event: auth.step_up_completed
X-Verifik-Delivery: evt_4f9b0c2e8a1d7c6b5e4a3f21
X-Verifik-Timestamp: 1797445800
X-Verifik-Signature: t=1797445800,v1=4c92a7b1e3d80f6c5a2b4e7d9f1a3c5e7b9d1f3a5c7e9b1d3f5a7c9e1b3d5f7a
```

## Payload JSON de ejemplo

```json
{
  "id": "evt_4f9b0c2e8a1d7c6b5e4a3f21",
  "type": "auth.step_up_completed",
  "created": 1797445800,
  "projectId": "6af1feefe1a9fe457c28a0d9",
  "projectFlowId": "6af1feefe1a9fe457c28a0da",
  "data": {
    "authUserId": "6b21d698eccfdc6b1f54cb96",
    "challengeId": "6b21d698eccfdc6b1f54cb99",
    "actionType": "payments.transfer.approve",
    "method": "passkey",
    "acr": "aal2",
    "sandbox": false,
    "completedAt": "2026-12-16T18:30:00.000Z"
  }
}
```

## Referencia de campos

| Ruta del campo | Tipo | Obligatorio | Descripción |
| --- | --- | --- | --- |
| `id` | `string` | Sí | ID único de entrega (`evt_...`), coincidente con `X-Verifik-Delivery`. |
| `type` | `string` | Sí | Siempre `"auth.step_up_completed"`. |
| `created` | `number` | Sí | Marca de tiempo Unix (segundos) de creación del evento. |
| `projectId` | `string` | Sí | ObjectId del Proyecto Verifik dueño del entorno SmartAccess. |
| `projectFlowId` | `string` | Sí | ObjectId del ProjectFlow de login en SmartAccess. |
| `data.authUserId` | `string` | Sí | ObjectId del `AuthUser`. |
| `data.challengeId` | `string` | Sí | ID del desafío Step-Up completado. |
| `data.actionType` | `string` | Sí | Alcance de acción vinculado al desafío. |
| `data.sandbox` | `boolean` | Sí | `true` en modo Sandbox de SmartAccess; `false` en producción. |

## Acciones recomendadas en tu backend

1. Verifica `data.sandbox === false` antes de registrar cumplimiento productivo; sigue validando `stepUpProof` de forma síncrona en tu ruta protegida.

## Ejemplos de receptor

#### Node.js (Express)

```javascript
import crypto from 'node:crypto';
import express from 'express';

const app = express();
const SECRET = process.env.VERIFIK_SMARTACCESS_WEBHOOK_SECRET;
const seen = new Set(); // Usa Redis o BD en producción

function verifySignature(rawBody, sigHeader, secret) {
  if (!sigHeader || !secret) return false;
  const parts = Object.fromEntries(sigHeader.split(',').map((s) => s.trim().split('=')));
  const ts = Number(parts.t);
  if (!Number.isFinite(ts) || Math.abs(Math.floor(Date.now() / 1000) - ts) > 300) return false;
  const expected = crypto.createHmac('sha256', secret).update(`${ts}.${rawBody}`, 'utf8').digest('hex');
  const a = Buffer.from(parts.v1 || '', 'hex');
  const b = Buffer.from(expected, 'hex');
  return a.length === b.length && crypto.timingSafeEqual(a, b);
}

app.post('/webhooks/verifik-auth', express.raw({ type: 'application/json' }), (req, res) => {
  const rawBody = req.body.toString('utf8');
  if (!verifySignature(rawBody, req.headers['x-verifik-signature'], SECRET)) {
    return res.status(401).json({ error: 'Invalid signature' });
  }
  const deliveryId = req.headers['x-verifik-delivery'];
  if (deliveryId && seen.has(deliveryId)) return res.status(200).json({ received: true, duplicate: true });
  if (deliveryId) seen.add(deliveryId);

  const evt = JSON.parse(rawBody);
  if (evt.type === 'auth.step_up_completed') {
    console.log('Handled auth.step_up_completed:', evt.id, evt.data);
  }
  return res.status(200).json({ received: true });
});
```

#### Next.js (App Router)

```typescript
import crypto from 'node:crypto';
import { NextRequest, NextResponse } from 'next/server';

const SECRET = process.env.VERIFIK_SMARTACCESS_WEBHOOK_SECRET ?? '';

export async function POST(req: NextRequest) {
  const rawBody = await req.text();
  const sigHeader = req.headers.get('x-verifik-signature') ?? '';
  const parts = Object.fromEntries(sigHeader.split(',').map((s) => s.trim().split('=')));
  const ts = Number(parts.t);
  if (!Number.isFinite(ts) || Math.abs(Math.floor(Date.now() / 1000) - ts) > 300) {
    return NextResponse.json({ error: 'Invalid timestamp' }, { status: 401 });
  }
  const expected = crypto.createHmac('sha256', SECRET).update(`${ts}.${rawBody}`, 'utf8').digest('hex');
  const a = Buffer.from(parts.v1 || '', 'hex');
  const b = Buffer.from(expected, 'hex');
  if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) {
    return NextResponse.json({ error: 'Invalid signature' }, { status: 401 });
  }

  const evt = JSON.parse(rawBody);
  if (evt.type === 'auth.step_up_completed') {
    console.log('auth.step_up_completed', evt.id, evt.data);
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
SECRET = os.environ["VERIFIK_SMARTACCESS_WEBHOOK_SECRET"]
PROCESSED: set[str] = set()

@app.post("/webhooks/verifik-auth")
async def handle_auth_webhook(request: Request):
    raw_body = await request.body()
    sig_header = request.headers.get("x-verifik-signature", "")
    parts = dict(seg.strip().split("=", 1) for seg in sig_header.split(",") if "=" in seg)
    ts = int(parts.get("t", "0"))
    if abs(int(time.time()) - ts) > 300:
        raise HTTPException(status_code=401, detail="Expired timestamp")

    expected = hmac.new(SECRET.encode(), f"{ts}.".encode() + raw_body, hashlib.sha256).hexdigest()
    if not hmac.compare_digest(expected, parts.get("v1", "")):
        raise HTTPException(status_code=401, detail="Invalid signature")

    delivery_id = request.headers.get("x-verifik-delivery")
    if delivery_id and delivery_id in PROCESSED:
        return {"received": True, "duplicate": True}
    if delivery_id:
        PROCESSED.add(delivery_id)

    evt = json.loads(raw_body.decode("utf-8"))
    if evt.get("type") == "auth.step_up_completed":
        print("Handled auth.step_up_completed:", evt.get("id"), evt.get("data"))
    return {"received": True}
```

## Probar este evento

Envía una entrega de prueba firmada usando `POST https://api.verifik.co/v3/auth/webhooks/:projectFlowId/test`:

```bash
curl -X POST "https://api.verifik.co/v3/auth/webhooks/<PROJECT_FLOW_ID>/test" \
  -H "Authorization: Bearer $VERIFIK_API_TOKEN" \
  -H "Content-Type: application/json"
```

> **Agentes IA / MCP**: Puedes inspeccionar este contrato sin costo con `verifik_describe_webhook_event(eventType="auth.step_up_completed")` y disparar una prueba en vivo con `verifik_test_webhook`.

## Recursos relacionados

- [Eventos soportados (explorador interactivo)](/verifik-es/resources/eventos-soportados)
- [SmartAccess Auth (/v3/auth/webhooks)](/verifik-es/acceso/usuarios-sesiones-webhooks)
- [Catálogo JSON legible por máquina](/webhooks-events-catalog.json)
