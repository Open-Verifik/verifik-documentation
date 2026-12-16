# auth.login.succeeded — SmartAccess: Inicio de Sesión Exitoso

> Canonical docs: https://docs.verifik.co/verifik-es/resources/webhooks/eventos/auth-login-succeeded/
Se dispara cada vez que un usuario final completa la autenticación en SmartAccess y se emiten una `AuthSession` y un JWT de acceso.

## Por qué y cuándo se dispara

- Se dispara al completar autenticación con OTP por correo, OTP telefónico, Magic Link, Passkey, Liveness Facial o HumanID.

### Casos borde y notas operativas

- Si `data.mfaPending` es `true`, el usuario aún debe completar su segundo factor para alcanzar AAL2.

## Ciclo de vida del evento

**Posibles eventos siguientes:**

- [`auth.new_device`](/verifik-es/resources/webhooks/eventos/auth-new-device) — SmartAccess: Inicio de Sesión Desde Nuevo Dispositivo
- [`auth.step_up_completed`](/verifik-es/resources/webhooks/eventos/auth-step-up-completed) — SmartAccess: Desafío Step-Up Completado
- [`auth.session.revoked`](/verifik-es/resources/webhooks/eventos/auth-session-revoked) — SmartAccess: Sesión Revocada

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
| Patrones de suscripción (`events`) | `auth.login.succeeded` |

## Encabezados HTTP de ejemplo

```http
Content-Type: application/json
X-Verifik-Event: auth.login.succeeded
X-Verifik-Delivery: evt_4f9b0c2e8a1d7c6b5e4a3f21
X-Verifik-Timestamp: 1797445800
X-Verifik-Signature: t=1797445800,v1=4c92a7b1e3d80f6c5a2b4e7d9f1a3c5e7b9d1f3a5c7e9b1d3f5a7c9e1b3d5f7a
```

## Payload JSON de ejemplo

```json
{
  "id": "evt_4f9b0c2e8a1d7c6b5e4a3f21",
  "type": "auth.login.succeeded",
  "created": 1797445800,
  "projectId": "6af1feefe1a9fe457c28a0d9",
  "projectFlowId": "6af1feefe1a9fe457c28a0da",
  "data": {
    "authUserId": "6b21d698eccfdc6b1f54cb96",
    "sessionId": "6b21d698eccfdc6b1f54cb97",
    "email": "camila.vargas@example.com",
    "method": "passkey",
    "amr": [
      "hwk",
      "uv"
    ],
    "acr": "aal2",
    "mfaPending": false
  }
}
```

## Referencia de campos

| Ruta del campo | Tipo | Obligatorio | Descripción |
| --- | --- | --- | --- |
| `id` | `string` | Sí | ID único de entrega (`evt_...`), coincidente con `X-Verifik-Delivery`. |
| `type` | `string` | Sí | Siempre `"auth.login.succeeded"`. |
| `created` | `number` | Sí | Marca de tiempo Unix (segundos) de creación del evento. |
| `projectId` | `string` | Sí | ObjectId del Proyecto Verifik dueño del entorno SmartAccess. |
| `projectFlowId` | `string` | Sí | ObjectId del ProjectFlow de login en SmartAccess. |
| `data.authUserId` | `string` | Sí | ObjectId unificado del `AuthUser` en SmartAccess. |
| `data.sessionId` | `string` | Sí | ObjectId de la nueva `AuthSession` en servidor. |
| `data.method` | `string` | Sí | Método de inicio de sesión usado. |
| `data.amr` | `string[]` | No | Referencias de métodos de autenticación (RFC 8176). |
| `data.acr` | `string` | No | Nivel de aseguramiento (`aal1` o `aal2`). |

## Acciones recomendadas en tu backend

1. Verifica `X-Verifik-Signature` sobre `${timestamp}.${rawBody}`, deduplica con `X-Verifik-Delivery` y actualiza tu bitácora de accesos.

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
  if (evt.type === 'auth.login.succeeded') {
    console.log('Handled auth.login.succeeded:', evt.id, evt.data);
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
  if (evt.type === 'auth.login.succeeded') {
    console.log('auth.login.succeeded', evt.id, evt.data);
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
    if evt.get("type") == "auth.login.succeeded":
        print("Handled auth.login.succeeded:", evt.get("id"), evt.get("data"))
    return {"received": True}
```

## Probar este evento

Envía una entrega de prueba firmada usando `POST https://api.verifik.co/v3/auth/webhooks/:projectFlowId/test`:

```bash
curl -X POST "https://api.verifik.co/v3/auth/webhooks/<PROJECT_FLOW_ID>/test" \
  -H "Authorization: Bearer $VERIFIK_API_TOKEN" \
  -H "Content-Type: application/json"
```

> **Agentes IA / MCP**: Puedes inspeccionar este contrato sin costo con `verifik_describe_webhook_event(eventType="auth.login.succeeded")` y disparar una prueba en vivo con `verifik_test_webhook`.

## Recursos relacionados

- [Eventos soportados (explorador interactivo)](/verifik-es/resources/eventos-soportados)
- [SmartAccess Auth (/v3/auth/webhooks)](/verifik-es/acceso/usuarios-sesiones-webhooks)
- [Catálogo JSON legible por máquina](/webhooks-events-catalog.json)
