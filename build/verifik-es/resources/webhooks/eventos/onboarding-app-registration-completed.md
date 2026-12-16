# onboarding_app_registration_completed — Registro de Aplicación Completado

> Canonical docs: https://docs.verifik.co/verifik-es/resources/webhooks/eventos/onboarding-app-registration-completed/
Evento terminal exitoso emitido cuando todas las validaciones de SmartEnroll se cumplen (vía `sync` `end` o `adminOverride`) y el estado pasa a `COMPLETED`.

## Por qué y cuándo se dispara

- Se emite cuando `PUT /v2/app-registrations/:id/sync` (`step: "end"`) confirma que todos los pasos requeridos (OTP, documento, fuente oficial, liveness y comparación facial) aprobaron sin bloqueos.
- También se emite cuando un operador aprueba un registro bloqueado mediante `adminOverride` hacia `COMPLETED`.
- Incluye metadatos `zelfKey` de HumanID cuando las pruebas zero-knowledge están habilitadas en el ProjectFlow.

### Casos borde y notas operativas

- Dispara la purga de retención efímera en proyectos configurados en modo `ephemeral`.
- Puede emitirse después de un `onboarding_app_registration_needs_manual_verification` previo cuando operaciones resuelve los bloqueos y ejecuta `sync` o `adminOverride`.

## Ciclo de vida del evento

**Eventos previos habituales:**

- [`onboarding_face_verification_compare`](/verifik-es/resources/webhooks/eventos/onboarding-face-verification-compare) — Comparación Facial 1:1 Completada
- [`onboarding_biometric_validation_validated`](/verifik-es/resources/webhooks/eventos/onboarding-biometric-validation-validated) — Prueba de Vida Biométrica Aprobada
- [`onboarding_app_registration_needs_manual_verification`](/verifik-es/resources/webhooks/eventos/onboarding-app-registration-needs-manual-verification) — Registro Requiere Verificación Manual

## Contrato de entrega, firma y reintentos

| Propiedad | Especificación |
| --- | --- |
| Pipeline | [Plataforma Core (/v2/webhooks)](/verifik-es/resources/webhooks) |
| Dominio | Registro de Aplicación (SmartEnroll) |
| Método HTTP y sobre | `POST` · `{ type, object }` |
| Prefijo por flujo | Sí (`${projectFlow.type}_${suffix}`, normalmente `onboarding_`) |
| Firma de seguridad | HMAC-SHA256 mediante X-Verifik-Signature: t=&lt;unix&gt;,v1=&lt;hex&gt; sobre `<timestamp>.<rawBody>` (doble v1 durante la rotación de 24h; webhooks heredados sin firma hasta rotar). |
| Clave de idempotencia | `X-Verifik-Event-Id` |
| Política de reintentos | Hasta 6 reintentos: 1m → 5m → 15m → 1h → 4h → 12h (±10% jitter; respeta Retry-After en 429/503; se detiene permanentemente ante HTTP 410 Gone). |
| Timeout predeterminado | `10000 ms` |
| Evento terminal | Sí |
| Purga efímera de retención | Sí (persiste PII antes de la purga) |
| Campos redactados | `otp`, `encryptedOcr`, `prompt` |
| Patrones de suscripción (`events`) | `onboarding_app_registration_completed`, `onboarding_*`, `*` |

## Encabezados HTTP de ejemplo

```http
Content-Type: application/json
User-Agent: Verifik-Webhooks/2.0
X-Verifik-Event: onboarding_app_registration_completed
X-Verifik-Event-Id: evt_6b21d698eccfdc6b1f54cb7f
X-Verifik-Timestamp: 1797445800
X-Verifik-Attempt: 1
X-Verifik-Signature: t=1797445800,v1=9f86d081884c7d659a2feaa0c55ad015a3bf4f1b2b0b822cd15d6c15b0f00a08
```

## Payload JSON de ejemplo

```json
{
  "type": "onboarding_app_registration_completed",
  "object": {
    "_id": "6b21d698eccfdc6b1f54cb7f",
    "status": "COMPLETED",
    "project": "6af1feefe1a9fe457c28a0d9",
    "projectFlow": "6af1feefe1a9fe457c28a0da",
    "email": "camila.vargas@example.com",
    "phone": "+573001234567",
    "documentValidation": "6b21d698eccfdc6b1f54cb82",
    "biometricValidation": "6b21d698eccfdc6b1f54cb84",
    "informationValidation": "6b21d698eccfdc6b1f54cb85",
    "person": "6b21d698eccfdc6b1f54cb86",
    "zelfKey": {
      "enabled": true,
      "mode": "human_id",
      "outputFormat": "qr_code"
    },
    "createdAt": "2026-12-16T18:30:00.000Z",
    "updatedAt": "2026-12-16T18:30:00.000Z"
  }
}
```

## Referencia de campos

| Ruta del campo | Tipo | Obligatorio | Descripción |
| --- | --- | --- | --- |
| `type` | `string` | Sí | Cadena exacta del tipo de evento (`onboarding_app_registration_completed`). |
| `object._id` | `string` | Sí | ObjectId del `AppRegistration`. |
| `object.status` | `string` | Sí | Siempre `"COMPLETED"`. |
| `object.documentValidation` | `string` | No | ObjectId de la `DocumentValidation` completada. |
| `object.biometricValidation` | `string` | No | ObjectId de la `BiometricValidation` completada. |
| `object.person` | `string` | No | ObjectId de la `Person` creada o asociada en biometría. |
| `object.zelfKey` | `object` | No | Metadatos de prueba zero-knowledge HumanID cuando HumanID está activo. |

## Acciones recomendadas en tu backend

1. Verifica `X-Verifik-Signature` y deduplica por `X-Verifik-Event-Id` antes de habilitar la cuenta verificada del usuario.
2. Si tu proyecto usa Retención de Datos en modo efímero, guarda de inmediato los atributos KYC necesarios — Verifik purga PII y biometría tras entregar este evento terminal.
3. Opcionalmente consulta el detalle completo con `GET /v2/app-registrations/:id` antes de que venza la ventana de retención.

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

  if (type === 'onboarding_app_registration_completed') {
    console.log('Handled onboarding_app_registration_completed:', object?._id || object?.alertId);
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
  if (type === 'onboarding_app_registration_completed') {
    console.log('onboarding_app_registration_completed', req.headers.get('x-verifik-event-id'), object?._id || object?.alertId);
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
    if payload.get("type") == "onboarding_app_registration_completed":
        obj = payload.get("object", {})
        print("Handled onboarding_app_registration_completed:", obj.get("_id") or obj.get("alertId"))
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
    "type": "onboarding_app_registration_completed"
  }'
```

> **Agentes IA / MCP**: Puedes inspeccionar este contrato sin costo con `verifik_describe_webhook_event(eventType="onboarding_app_registration_completed")` y disparar una prueba en vivo con `verifik_test_webhook`.

## Recursos relacionados

- [Eventos soportados (explorador interactivo)](/verifik-es/resources/eventos-soportados)
- [Plataforma Core (/v2/webhooks)](/verifik-es/resources/webhooks)
- [Catálogo JSON legible por máquina](/webhooks-events-catalog.json)
