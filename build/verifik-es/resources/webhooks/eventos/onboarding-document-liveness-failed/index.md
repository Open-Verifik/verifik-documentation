# onboarding_document_liveness_failed — Fallo de Vivacidad Documental (Paso 2 SmartEnroll)

> Canonical docs: https://docs.verifik.co/verifik-es/resources/webhooks/eventos/onboarding-document-liveness-failed/
Se dispara cuando la Vivacidad de Documentos del Paso 2 de SmartEnroll detecta una falsificación (pantalla, copia impresa, cambio de foto o edición digital) ANTES de devolver HTTP 409.

## Por qué y cuándo se dispara

- Se dispara automáticamente en `POST /v3/document-validations` cuando `projectFlow.documents.documentLiveness` está activo e `isLive` resulta `false`.
- Se envía de forma no bloqueante ANTES de responder HTTP `409 document_liveness_failed` para que tu backend antifraude registre la evidencia forense aunque el usuario reintente.

### Casos borde y notas operativas

- Se dispara ANTES de devolver HTTP `409 document_liveness_failed` al SDK cliente.
- Evento no terminal: NO dispara la purga efímera de retención de datos.
- Distinto del evento independiente `document_liveness_failed` (sin prefijo) emitido por `POST /v2/document-liveness`.

## Ciclo de vida del evento

**Eventos previos habituales:**

- [`onboarding_app_registration_sync_instructions`](/verifik-es/resources/webhooks/eventos/onboarding-app-registration-sync-instructions) — Sync: Instrucciones Confirmadas

**Posibles eventos siguientes:**

- [`onboarding_document_validation_created`](/verifik-es/resources/webhooks/eventos/onboarding-document-validation-created) — Validación de Documento Creada
- [`onboarding_app_registration_failed`](/verifik-es/resources/webhooks/eventos/onboarding-app-registration-failed) — Registro de Aplicación Fallido

## Contrato de entrega, firma y reintentos

| Propiedad | Especificación |
| --- | --- |
| Pipeline | [Plataforma Core (/v2/webhooks)](/verifik-es/resources/webhooks) |
| Dominio | Validación Documental y Vivacidad Paso 2 |
| Método HTTP y sobre | `POST` · `{ type, object }` |
| Prefijo por flujo | Sí (`${projectFlow.type}_${suffix}`, normalmente `onboarding_`) |
| Firma de seguridad | HMAC-SHA256 mediante X-Verifik-Signature: t=&lt;unix&gt;,v1=&lt;hex&gt; sobre `<timestamp>.<rawBody>` (doble v1 durante la rotación de 24h; webhooks heredados sin firma hasta rotar). |
| Clave de idempotencia | `X-Verifik-Event-Id` |
| Política de reintentos | Hasta 6 reintentos: 1m → 5m → 15m → 1h → 4h → 12h (±10% jitter; respeta Retry-After en 429/503; se detiene permanentemente ante HTTP 410 Gone). |
| Timeout predeterminado | `10000 ms` |
| Evento terminal | No |
| Purga efímera de retención | No |
| Campos redactados | `otp`, `encryptedOcr`, `prompt` |
| Patrones de suscripción (`events`) | `onboarding_document_liveness_failed`, `onboarding_*`, `*` |

## Encabezados HTTP de ejemplo

```http
Content-Type: application/json
User-Agent: Verifik-Webhooks/2.0
X-Verifik-Event: onboarding_document_liveness_failed
X-Verifik-Event-Id: evt_6b21d698eccfdc6b1f54cb7f
X-Verifik-Timestamp: 1797445800
X-Verifik-Attempt: 1
X-Verifik-Signature: t=1797445800,v1=9f86d081884c7d659a2feaa0c55ad015a3bf4f1b2b0b822cd15d6c15b0f00a08
```

## Payload JSON de ejemplo

```json
{
  "type": "onboarding_document_liveness_failed",
  "object": {
    "_id": "6b21d698eccfdc6b1f54cb82",
    "status": "FAILED",
    "failedReason": "document_liveness_failed",
    "appRegistration": "6b21d698eccfdc6b1f54cb7f",
    "project": "6af1feefe1a9fe457c28a0d9",
    "projectFlow": "6af1feefe1a9fe457c28a0da",
    "documentLiveness": {
      "_id": "6b21d698eccfdc6b1f54cb83",
      "isLive": false,
      "aggregatedScore": 0.24,
      "aggregateWarnings": [
        "SCREEN_REPLAY_DETECTED"
      ],
      "screenReplayProbability": 0.18,
      "printedCopyProbability": 0.89,
      "portraitSubstitutionProbability": 0.94,
      "digitalManipulationProbability": 0.91
    },
    "createdAt": "2026-12-16T18:30:00.000Z"
  }
}
```

## Referencia de campos

| Ruta del campo | Tipo | Obligatorio | Descripción |
| --- | --- | --- | --- |
| `type` | `string` | Sí | Cadena exacta del tipo de evento (`onboarding_document_liveness_failed`). |
| `object.status` | `string` | Sí | Siempre `"FAILED"` cuando la Vivacidad de Documentos del Paso 2 rechaza la captura. |
| `object.failedReason` | `string` | Sí | Siempre `"document_liveness_failed"`. |
| `object.appRegistration` | `string` | Sí | ObjectId del `AppRegistration` padre. |
| `object.documentLiveness.isLive` | `boolean` | Sí | `false` indicando un ataque de presentación o manipulación detectada. |
| `object.documentLiveness.aggregatedScore` | `number` | Sí | Puntaje mínimo de autenticidad entre detectores activos (`0.00`–`1.00`). |
| `object.documentLiveness.aggregateWarnings` | `string[]` | Sí | Códigos de alerta antifraude activados (p. ej. `SCREEN_REPLAY_DETECTED`, `PRINTED_COPY_DETECTED`). |
| `object.documentLiveness.screenReplayProbability` | `number` | No | Puntaje de autenticidad ante captura de pantalla (`0.00`–`1.00`). |

## Acciones recomendadas en tu backend

1. Verifica `X-Verifik-Signature` y deduplica mediante `X-Verifik-Event-Id`.
2. Registra `object.documentLiveness.aggregateWarnings` y los puntajes por detector en tu bitácora antifraude.
3. Evita bloquear definitivamente al primer intento salvo política estricta — el usuario puede reintentar hasta `documents.attemptLimit`.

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

  if (type === 'onboarding_document_liveness_failed') {
    console.log('Handled onboarding_document_liveness_failed:', object?._id || object?.alertId);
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
  if (type === 'onboarding_document_liveness_failed') {
    console.log('onboarding_document_liveness_failed', req.headers.get('x-verifik-event-id'), object?._id || object?.alertId);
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
    if payload.get("type") == "onboarding_document_liveness_failed":
        obj = payload.get("object", {})
        print("Handled onboarding_document_liveness_failed:", obj.get("_id") or obj.get("alertId"))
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
    "type": "onboarding_document_liveness_failed"
  }'
```

> **Agentes IA / MCP**: Puedes inspeccionar este contrato sin costo con `verifik_describe_webhook_event(eventType="onboarding_document_liveness_failed")` y disparar una prueba en vivo con `verifik_test_webhook`.

## Recursos relacionados

- [Eventos soportados (explorador interactivo)](/verifik-es/resources/eventos-soportados)
- [Plataforma Core (/v2/webhooks)](/verifik-es/resources/webhooks)
- [Catálogo JSON legible por máquina](/webhooks-events-catalog.json)
