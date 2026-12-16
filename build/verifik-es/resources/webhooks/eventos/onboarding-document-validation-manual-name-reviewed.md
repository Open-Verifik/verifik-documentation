# onboarding_document_validation_manual_name_reviewed — Revisión Manual de Nombre Completada

> Canonical docs: https://docs.verifik.co/verifik-es/resources/webhooks/eventos/onboarding-document-validation-manual-name-reviewed/
Se dispara cuando un operador resuelve la revisión manual de coincidencia de nombre mediante `PUT /v2/document-validations/:id/manual-name-review`.

## Por qué y cuándo se dispara

- Se dispara inmediatamente cuando un revisor autorizado aprueba o rechaza si el nombre OCR coincide con la fuente oficial.
- Incluye `namesMatch`, `note`, `reviewedAt` y el registro `DocumentValidation` actualizado.

### Casos borde y notas operativas

- Resolver la revisión de nombre elimina ese bloqueo, pero otros bloqueos pendientes (p. ej. rostro) pueden mantener `NEEDS_MANUAL_VERIFICATION`.

## Ciclo de vida del evento

**Eventos previos habituales:**

- [`onboarding_document_validation_data_source_error`](/verifik-es/resources/webhooks/eventos/onboarding-document-validation-data-source-error) — Error o Discrepancia en Fuente Oficial
- [`onboarding_document_validation_manual_verification_required`](/verifik-es/resources/webhooks/eventos/onboarding-document-validation-manual-verification-required) — Documento Requiere Verificación Manual

**Posibles eventos siguientes:**

- [`onboarding_app_registration_completed`](/verifik-es/resources/webhooks/eventos/onboarding-app-registration-completed) — Registro de Aplicación Completado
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
| Patrones de suscripción (`events`) | `onboarding_document_validation_manual_name_reviewed`, `onboarding_*`, `*` |

## Encabezados HTTP de ejemplo

```http
Content-Type: application/json
User-Agent: Verifik-Webhooks/2.0
X-Verifik-Event: onboarding_document_validation_manual_name_reviewed
X-Verifik-Event-Id: evt_6b21d698eccfdc6b1f54cb7f
X-Verifik-Timestamp: 1797445800
X-Verifik-Attempt: 1
X-Verifik-Signature: t=1797445800,v1=9f86d081884c7d659a2feaa0c55ad015a3bf4f1b2b0b822cd15d6c15b0f00a08
```

## Payload JSON de ejemplo

```json
{
  "type": "onboarding_document_validation_manual_name_reviewed",
  "object": {
    "_id": "6b21d698eccfdc6b1f54cb82",
    "status": "VALIDATED",
    "namesMatch": true,
    "note": "Second surname abbreviated on physical ID; confirmed match with official source.",
    "reviewedAt": "2026-12-16T18:30:00.000Z",
    "appRegistration": "6b21d698eccfdc6b1f54cb7f",
    "project": "6af1feefe1a9fe457c28a0d9",
    "projectFlow": "6af1feefe1a9fe457c28a0da"
  }
}
```

## Referencia de campos

| Ruta del campo | Tipo | Obligatorio | Descripción |
| --- | --- | --- | --- |
| `type` | `string` | Sí | Cadena exacta del tipo de evento (`onboarding_document_validation_manual_name_reviewed`). |
| `object._id` | `string` | Sí | ObjectId de `DocumentValidation`. |
| `object.namesMatch` | `boolean` | Sí | Decisión del operador: `true` si los nombres coinciden, `false` si se rechaza. |
| `object.note` | `string` | No | Nota de auditoría del revisor. |
| `object.reviewedAt` | `string (ISO 8601)` | Sí | Fecha y hora de registro de la revisión. |

## Acciones recomendadas en tu backend

1. Registra `object.namesMatch`, `object.note` y `object.reviewedAt` en tu bitácora de cumplimiento.
2. Espera un evento posterior `onboarding_app_registration_completed` (o `failed`) cuando finalice el registro padre.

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

  if (type === 'onboarding_document_validation_manual_name_reviewed') {
    console.log('Handled onboarding_document_validation_manual_name_reviewed:', object?._id || object?.alertId);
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
  if (type === 'onboarding_document_validation_manual_name_reviewed') {
    console.log('onboarding_document_validation_manual_name_reviewed', req.headers.get('x-verifik-event-id'), object?._id || object?.alertId);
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
    if payload.get("type") == "onboarding_document_validation_manual_name_reviewed":
        obj = payload.get("object", {})
        print("Handled onboarding_document_validation_manual_name_reviewed:", obj.get("_id") or obj.get("alertId"))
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

> **Agentes IA / MCP**: Puedes inspeccionar este contrato sin costo con `verifik_describe_webhook_event(eventType="onboarding_document_validation_manual_name_reviewed")` y disparar una prueba en vivo con `verifik_test_webhook`.

## Recursos relacionados

- [Eventos soportados (explorador interactivo)](/verifik-es/resources/eventos-soportados)
- [Plataforma Core (/v2/webhooks)](/verifik-es/resources/webhooks)
- [Catálogo JSON legible por máquina](/webhooks-events-catalog.json)
