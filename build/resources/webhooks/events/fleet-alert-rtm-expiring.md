# fleet_alert_rtm_expiring — SmartFleet: Technical Inspection (RTM) Expiring

> Canonical docs: https://docs.verifik.co/resources/webhooks/events/fleet-alert-rtm-expiring/
Fired when a vehicle's technical-mechanical inspection (RTM) enters the configured warning window.

## Why & When It Fires

- Fired when a vehicle's technical-mechanical inspection (RTM) enters the configured warning window.
- Sent when the SmartFleet watch rule enables the `webhook` channel. A rule with a `webhookUrl` uses only the active Webhook with exactly that URL; a rule without one uses the client's first active Webhook.

### Edge Cases & Operational Notes

- Product-level event (no `onboarding_` prefix). If the client has no active webhook, channel delivery is logged as `skipped` (`no_webhook_configured`).
- If the rule's `webhookUrl` does not match an active webhook, delivery is logged as `failed` (`webhook_url_not_registered`) and the alert is not sent to any other webhook.

## Delivery, Signing & Retry Contract

| Property | Specification |
| --- | --- |
| Pipeline | [Core Platform (/v2/webhooks)](/resources/webhooks) |
| Domain | SmartFleet Monitoring |
| HTTP Method & Envelope | `POST` · `{ type, object }` |
| Flow-Prefixed | No (exact product event name) |
| Signature Verification | HMAC-SHA256 via X-Verifik-Signature: t=&lt;unix&gt;,v1=&lt;hex&gt; over `<timestamp>.<rawBody>` (dual v1 emitted during 24h secret rotation; legacy webhooks unsigned until rotated). |
| Idempotency Key | `X-Verifik-Event-Id` |
| Retry Policy | Up to 6 retries: 1m → 5m → 15m → 1h → 4h → 12h (±10% jitter; honors Retry-After on 429/503; stops permanently on HTTP 410 Gone). |
| Default Timeout | `10000 ms` |
| Terminal Event | No |
| Ephemeral Retention Purge | No |
| Redacted Fields | `otp`, `encryptedOcr`, `prompt` |
| Matching `events` Patterns | `fleet_alert_rtm_expiring`, `fleet_alert_*`, `fleet_*`, `*` |

## Sample HTTP Headers

```http
Content-Type: application/json
User-Agent: Verifik-Webhooks/2.0
X-Verifik-Event: fleet_alert_rtm_expiring
X-Verifik-Event-Id: evt_6b21d698eccfdc6b1f54cb7f
X-Verifik-Timestamp: 1797445800
X-Verifik-Attempt: 1
X-Verifik-Signature: t=1797445800,v1=9f86d081884c7d659a2feaa0c55ad015a3bf4f1b2b0b822cd15d6c15b0f00a08
```

## Sample JSON Payload

```json
{
  "type": "fleet_alert_rtm_expiring",
  "object": {
    "alertId": "6b21d698eccfdc6b1f54cb88",
    "type": "rtm_expiring",
    "severity": "warning",
    "title": "Technical inspection expiring soon",
    "detectedAt": "2026-12-16T18:30:00.000Z",
    "payload": {
      "checkType": "rtm",
      "documentId": "RTM-0001",
      "expiresAt": "2027-01-01T00:00:00.000Z",
      "issuer": "Example Inspection Center",
      "status": "VIGENTE",
      "daysRemaining": 15,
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

## Field Reference

| Field Path | Type | Required | Description |
| --- | --- | --- | --- |
| `type` | `string` | Yes | Exact event type string (`fleet_alert_rtm_expiring`). |
| `object.alertId` | `string` | Yes | Unique SmartFleet alert ObjectId. |
| `object.type` | `string` | Yes | Alert subtype (`"rtm_expiring"`). |
| `object.severity` | `string` | Yes | Alert severity (`info`, `warning`, or `critical`). |
| `object.title` | `string` | Yes | Human-readable alert headline. |
| `object.detectedAt` | `string (ISO 8601)` | Yes | Timestamp when SmartFleet detected the condition. |
| `object.payload` | `object` | Yes | Alert-specific structured attributes. |
| `object.payload.checkType` | `string` | Yes | Check that raised the alert. |
| `object.payload.documentId` | `string` | Yes | Certificate number, or `null`. |
| `object.payload.expiresAt` | `string (ISO 8601)` | Yes | Expiry date. |
| `object.payload.issuer` | `string` | Yes | Company that issued the certificate, or `null`. |
| `object.payload.status` | `string` | Yes | Status as reported, or `null`. |
| `object.payload.daysRemaining` | `number` | Yes | Whole days until expiry; negative once it has passed. |
| `object.payload.thresholdDays` | `number` | Yes | Days of notice set on the watch rule. |
| `object.payload.statusInvalid` | `boolean` | Yes | `true` when the reported status is not valid, even if the date has not passed. |
| `object.asset.plate` | `string` | Yes | Monitored vehicle license plate. |
| `object.asset.country` | `string` | Yes | ISO-2 country code (e.g. `co`). |

## Recommended Backend Actions

1. Schedule a diagnostic inspection appointment before the RTM certificate lapses.
2. Deduplicate by `X-Verifik-Event-Id` or `object.alertId` and verify `X-Verifik-Signature`.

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

  if (type === 'fleet_alert_rtm_expiring') {
    console.log('Handled fleet_alert_rtm_expiring:', object?._id || object?.alertId);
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
  if (type === 'fleet_alert_rtm_expiring') {
    console.log('fleet_alert_rtm_expiring', req.headers.get('x-verifik-event-id'), object?._id || object?.alertId);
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
    if payload.get("type") == "fleet_alert_rtm_expiring":
        obj = payload.get("object", {})
        print("Handled fleet_alert_rtm_expiring:", obj.get("_id") or obj.get("alertId"))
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
    "type": "fleet_alert"
  }'
```

> **AI Agents / MCP**: Inspect this contract at zero cost with `verifik_describe_webhook_event(eventType="fleet_alert_rtm_expiring")` and send a live signed probe with `verifik_test_webhook`.

## Related Resources

- [Supported Events (Interactive Explorer)](/resources/supported-events)
- [Core Platform (/v2/webhooks)](/resources/webhooks)
- [Machine-Readable JSON Catalog](/webhooks-events-catalog.json)
