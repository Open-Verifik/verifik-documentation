# onboarding_app_registration_sync_sign_up_form — Sync: Sign-Up Form Submitted

> Canonical docs: https://docs.verifik.co/verifik-pt/resources/webhooks/events/onboarding-app-registration-sync-sign-up-form/
Fired when the enrollee submits the SmartEnroll sign-up form via `sync` while registration status remains `ONGOING`.

## Por que e quando dispara

- Triggered by `PUT /v2/app-registrations/:id/sync` with step `signUpForm` (converted to snake_case suffix `sign_up_form`).
- Provides the enrollee's submitted contact details (`email`, `phone`, `fullName`) and custom form fields.

### Casos de borda e notas operacionais

- Every intermediate `sync` step while `status === "ONGOING"` follows the pattern `app_registration_sync_<snake_case_step>`.

## Ciclo de vida do evento

**Eventos anteriores típicos:**

- [`onboarding_app_registration_created`](/verifik-pt/resources/webhooks/events/onboarding-app-registration-created) — App Registration Created

**Possíveis próximos eventos:**

- [`onboarding_email_validation_created`](/verifik-pt/resources/webhooks/events/onboarding-email-validation-created) — Email OTP Created
- [`onboarding_phone_validation_created`](/verifik-pt/resources/webhooks/events/onboarding-phone-validation-created) — Phone OTP Created
- [`onboarding_app_registration_sync_instructions`](/verifik-pt/resources/webhooks/events/onboarding-app-registration-sync-instructions) — Sync: Instructions Acknowledged

## Contrato de entrega, assinatura e tentativas

| Propriedade | Especificação |
| --- | --- |
| Pipeline | [Plataforma Core (/v2/webhooks)](/verifik-pt/resources/webhooks) |
| Domínio | Registro de Aplicação (SmartEnroll) |
| Método HTTP e envelope | `POST` · `{ type, object }` |
| Prefixado por fluxo | Sim (`${projectFlow.type}_${suffix}`, normalmente `onboarding_`) |
| Verificação de assinatura | HMAC-SHA256 via X-Verifik-Signature: t=&lt;unix&gt;,v1=&lt;hex&gt; over `<timestamp>.<rawBody>` (dual v1 emitted during 24h secret rotation; legacy webhooks unsigned until rotated). |
| Chave de idempotência | `X-Verifik-Event-Id` |
| Política de tentativas | Up to 6 retries: 1m → 5m → 15m → 1h → 4h → 12h (±10% jitter; honors Retry-After on 429/503; stops permanently on HTTP 410 Gone). |
| Timeout padrão | `10000 ms` |
| Evento terminal | Não |
| Expurgo efêmero de retenção | Não |
| Campos ocultados | `otp`, `encryptedOcr`, `prompt` |
| Padrões `events` compatíveis | `onboarding_app_registration_sync_sign_up_form`, `onboarding_*`, `*` |

## Cabeçalhos HTTP de exemplo

```http
Content-Type: application/json
User-Agent: Verifik-Webhooks/2.0
X-Verifik-Event: onboarding_app_registration_sync_sign_up_form
X-Verifik-Event-Id: evt_6b21d698eccfdc6b1f54cb7f
X-Verifik-Timestamp: 1797445800
X-Verifik-Attempt: 1
X-Verifik-Signature: t=1797445800,v1=9f86d081884c7d659a2feaa0c55ad015a3bf4f1b2b0b822cd15d6c15b0f00a08
```

## Payload JSON de exemplo

```json
{
  "type": "onboarding_app_registration_sync_sign_up_form",
  "object": {
    "_id": "6b21d698eccfdc6b1f54cb7f",
    "status": "ONGOING",
    "currentStep": "signUpForm",
    "email": "camila.vargas@example.com",
    "phone": "+573001234567",
    "countryCode": "+57",
    "fullName": "Camila Vargas",
    "project": "6af1feefe1a9fe457c28a0d9",
    "projectFlow": "6af1feefe1a9fe457c28a0da",
    "webhook": "6af1feefe1a9fe457c28a0db",
    "updatedAt": "2026-12-16T18:30:00.000Z"
  }
}
```

## Referência de campos

| Caminho do campo | Tipo | Obrigatório | Descrição |
| --- | --- | --- | --- |
| `type` | `string` | Sim | Exact event type string (`onboarding_app_registration_sync_sign_up_form`). |
| `object._id` | `string` | Sim | `AppRegistration` ObjectId. |
| `object.status` | `string` | Sim | Remains `ONGOING` during intermediate sync steps. |
| `object.email` | `string` | Não | Submitted email address (if collected on the sign-up form). |
| `object.phone` | `string` | Não | Submitted phone number in E.164 or local format. |
| `object.fullName` | `string` | Não | Declared name entered by the user. |
| `object.webhook` | `string` | Não | Linked `Webhook` ObjectId when attached to the ProjectFlow. |

## Ações recomendadas no backend

1. Link `object._id` to your customer lead/user record using `object.email` or `object.phone`.
2. Treat this event as progress telemetry — do not grant account access until `onboarding_app_registration_completed` arrives.

## Exemplos de implementação do receptor

#### Node.js (Express)

```javascript
import crypto from 'node:crypto';
import express from 'express';

const app = express();
const SECRET = process.env.VERIFIK_WEBHOOK_SECRET; // whsec_...
const seen = new Set(); // Use Redis ou banco de dados em produção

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

  if (type === 'onboarding_app_registration_sync_sign_up_form') {
    console.log('Handled onboarding_app_registration_sync_sign_up_form:', object?._id || object?.alertId);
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
  if (type === 'onboarding_app_registration_sync_sign_up_form') {
    console.log('onboarding_app_registration_sync_sign_up_form', req.headers.get('x-verifik-event-id'), object?._id || object?.alertId);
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
    if payload.get("type") == "onboarding_app_registration_sync_sign_up_form":
        obj = payload.get("object", {})
        print("Handled onboarding_app_registration_sync_sign_up_form:", obj.get("_id") or obj.get("alertId"))
    return {"received": True}
```

## Testar este evento

Envie uma entrega de teste assinada usando `POST https://api.verifik.co/v2/webhooks/test`:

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

> **Agentes de IA / MCP**: Inspecione este contrato sem custo com `verifik_describe_webhook_event(eventType="onboarding_app_registration_sync_sign_up_form")` e envie um teste assinado ao vivo com `verifik_test_webhook`.

## Recursos relacionados

- [Eventos suportados (explorador interativo)](/verifik-pt/resources/supported-events)
- [Plataforma Core (/v2/webhooks)](/verifik-pt/resources/webhooks)
- [Catálogo JSON legível por máquina](/webhooks-events-catalog.json)
