# onboarding_biometrics_liveness_score_not_acceptable — Biometric Liveness Score Below Threshold

> Canonical docs: https://docs.verifik.co/resources/webhooks/events/onboarding-biometrics-liveness-score-not-acceptable/
Fired when the computed face liveness score falls below the `ProjectFlow` minimum threshold (`livenessMinScore`).

## Why & When It Fires

- Triggered when passive liveness produces a score below your project's configured threshold (often due to poor lighting, motion blur, or low-confidence presentation).
- Payload may include `projectFlow` context alongside the score.

### Edge Cases & Operational Notes

- Notice the plural prefix `biometrics_` (not `biometric_validation_`) — match `onboarding_biometrics_liveness_score_not_acceptable` verbatim.

## Event Lifecycle

**Typical preceding events:**

- [`onboarding_biometric_validation_new`](/resources/webhooks/events/onboarding-biometric-validation-new) — Biometric Validation Started

**Possible next events:**

- [`onboarding_biometric_validation_validated`](/resources/webhooks/events/onboarding-biometric-validation-validated) — Biometric Liveness Validated
- [`onboarding_app_registration_failed`](/resources/webhooks/events/onboarding-app-registration-failed) — App Registration Failed

## Delivery, Signing & Retry Contract

| Property | Specification |
| --- | --- |
| Pipeline | [Core Platform (/v2/webhooks)](/resources/webhooks) |
| Domain | Biometrics & Face Verification |
| HTTP Method & Envelope | `POST` · `{ type, object }` |
| Flow-Prefixed | Yes (`${projectFlow.type}_${suffix}`, typically `onboarding_`) |
| Signature Verification | HMAC-SHA256 via X-Verifik-Signature: t=&lt;unix&gt;,v1=&lt;hex&gt; over `<timestamp>.<rawBody>` (dual v1 emitted during 24h secret rotation; legacy webhooks unsigned until rotated). |
| Idempotency Key | `X-Verifik-Event-Id` |
| Retry Policy | Up to 6 retries: 1m → 5m → 15m → 1h → 4h → 12h (±10% jitter; honors Retry-After on 429/503; stops permanently on HTTP 410 Gone). |
| Default Timeout | `10000 ms` |
| Terminal Event | No |
| Ephemeral Retention Purge | No |
| Redacted Fields | `otp`, `encryptedOcr`, `prompt` |
| Matching `events` Patterns | `onboarding_biometrics_liveness_score_not_acceptable`, `onboarding_*`, `*` |

## Sample HTTP Headers

```http
Content-Type: application/json
User-Agent: Verifik-Webhooks/2.0
X-Verifik-Event: onboarding_biometrics_liveness_score_not_acceptable
X-Verifik-Event-Id: evt_6b21d698eccfdc6b1f54cb7f
X-Verifik-Timestamp: 1797445800
X-Verifik-Attempt: 1
X-Verifik-Signature: t=1797445800,v1=9f86d081884c7d659a2feaa0c55ad015a3bf4f1b2b0b822cd15d6c15b0f00a08
```

## Sample JSON Payload

```json
{
  "type": "onboarding_biometrics_liveness_score_not_acceptable",
  "object": {
    "_id": "6b21d698eccfdc6b1f54cb84",
    "status": "failed",
    "livenessScore": 0.52,
    "livenessMinScore": 0.65,
    "appRegistration": "6b21d698eccfdc6b1f54cb7f",
    "project": "6af1feefe1a9fe457c28a0d9",
    "projectFlow": "6af1feefe1a9fe457c28a0da",
    "updatedAt": "2026-12-16T18:30:00.000Z"
  }
}
```

## Field Reference

| Field Path | Type | Required | Description |
| --- | --- | --- | --- |
| `type` | `string` | Yes | Exact event type string (`onboarding_biometrics_liveness_score_not_acceptable`). |
| `object._id` | `string` | Yes | `BiometricValidation` ObjectId. |
| `object.livenessScore` | `number` | Yes | Measured liveness score that missed the threshold. |
| `object.livenessMinScore` | `number` | Yes | ProjectFlow minimum required score. |
| `object.projectFlow` | `string` | No | Associated `ProjectFlow` ObjectId. |

## Recommended Backend Actions

1. Track threshold rejections to tune UX guidance (better lighting, remove glasses) or calibrate `livenessMinScore` if false rejections spike.

## Receiver Implementation Examples

#### Node.js (Express)

```javascript
import crypto from 'node:crypto';
import express from 'express';

const app = express();
const SECRET = process.env.VERIFIK_WEBHOOK_SECRET; // whsec_...
const seen = new Set(); // Use Redis or DB in production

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

  if (type === 'onboarding_biometrics_liveness_score_not_acceptable') {
    console.log('Handled onboarding_biometrics_liveness_score_not_acceptable:', object?._id || object?.alertId);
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
  if (type === 'onboarding_biometrics_liveness_score_not_acceptable') {
    console.log('onboarding_biometrics_liveness_score_not_acceptable', req.headers.get('x-verifik-event-id'), object?._id || object?.alertId);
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
    if payload.get("type") == "onboarding_biometrics_liveness_score_not_acceptable":
        obj = payload.get("object", {})
        print("Handled onboarding_biometrics_liveness_score_not_acceptable:", obj.get("_id") or obj.get("alertId"))
    return {"received": True}
```

## Test This Event

Dispatch a signed test delivery using `POST https://api.verifik.co/v2/webhooks/test`:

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

> **AI Agents / MCP**: Inspect this contract at zero cost with `verifik_describe_webhook_event(eventType="onboarding_biometrics_liveness_score_not_acceptable")` and send a live signed probe with `verifik_test_webhook`.

## Related Resources

- [Supported Events (Interactive Explorer)](/resources/supported-events)
- [Core Platform (/v2/webhooks)](/resources/webhooks)
- [Machine-Readable JSON Catalog](/webhooks-events-catalog.json)
