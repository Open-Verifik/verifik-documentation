# onboarding_document_liveness_failed — Document Liveness Failed (SmartEnroll Step 2)

> Canonical docs: https://docs.verifik.co/verifik-fr/resources/webhooks/events/onboarding-document-liveness-failed/
Fired when SmartEnroll Step 2 Document Liveness detects a spoofed ID (screen replay, printed copy, portrait swap, or digital forgery) BEFORE returning HTTP 409.

## Pourquoi et quand il se déclenche

- Triggered automatically during `POST /v3/document-validations` when `projectFlow.documents.documentLiveness` is enabled and `isLive` evaluates to `false`.
- Dispatched non-blocking BEFORE the API returns HTTP `409 document_liveness_failed` so your fraud/monitoring backend captures forensic evidence even when the enrollee retries.

### Cas limites et notes opérationnelles

- Fires BEFORE HTTP `409 document_liveness_failed` is returned to the client SDK.
- Non-terminal event: does NOT trigger ephemeral data-retention purge.
- Distinct from standalone `document_liveness_failed` (no prefix), which is emitted by standalone `POST /v2/document-liveness`.

## Cycle de vie de l'événement

**Événements précédents habituels :**

- [`onboarding_app_registration_sync_instructions`](/verifik-fr/resources/webhooks/events/onboarding-app-registration-sync-instructions) — Sync: Instructions Acknowledged

**Événements suivants possibles :**

- [`onboarding_document_validation_created`](/verifik-fr/resources/webhooks/events/onboarding-document-validation-created) — Document Validation Created
- [`onboarding_app_registration_failed`](/verifik-fr/resources/webhooks/events/onboarding-app-registration-failed) — App Registration Failed

## Contrat de livraison, signature et tentatives

| Propriété | Spécification |
| --- | --- |
| Pipeline | [Plateforme Core (/v2/webhooks)](/verifik-fr/resources/webhooks) |
| Domaine | Validation documentaire et vivacité étape 2 |
| Méthode HTTP et enveloppe | `POST` · `{ type, object }` |
| Préfixé par flux | Oui (`${projectFlow.type}_${suffix}`, généralement `onboarding_`) |
| Vérification de signature | HMAC-SHA256 via X-Verifik-Signature: t=&lt;unix&gt;,v1=&lt;hex&gt; over `<timestamp>.<rawBody>` (dual v1 emitted during 24h secret rotation; legacy webhooks unsigned until rotated). |
| Clé d'idempotence | `X-Verifik-Event-Id` |
| Politique de tentatives | Up to 6 retries: 1m → 5m → 15m → 1h → 4h → 12h (±10% jitter; honors Retry-After on 429/503; stops permanently on HTTP 410 Gone). |
| Délai par défaut | `10000 ms` |
| Événement terminal | Non |
| Purge de rétention éphémère | Non |
| Champs masqués | `otp`, `encryptedOcr`, `prompt` |
| Motifs `events` compatibles | `onboarding_document_liveness_failed`, `onboarding_*`, `*` |

## En-têtes HTTP d'exemple

```http
Content-Type: application/json
User-Agent: Verifik-Webhooks/2.0
X-Verifik-Event: onboarding_document_liveness_failed
X-Verifik-Event-Id: evt_6b21d698eccfdc6b1f54cb7f
X-Verifik-Timestamp: 1797445800
X-Verifik-Attempt: 1
X-Verifik-Signature: t=1797445800,v1=9f86d081884c7d659a2feaa0c55ad015a3bf4f1b2b0b822cd15d6c15b0f00a08
```

## Payload JSON d'exemple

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

## Référence des champs

| Chemin du champ | Type | Obligatoire | Description |
| --- | --- | --- | --- |
| `type` | `string` | Oui | Exact event type string (`onboarding_document_liveness_failed`). |
| `object.status` | `string` | Oui | Always `"FAILED"` when Step 2 Document Liveness rejects the capture. |
| `object.failedReason` | `string` | Oui | Always `"document_liveness_failed"`. |
| `object.appRegistration` | `string` | Oui | Parent `AppRegistration` ObjectId. |
| `object.documentLiveness.isLive` | `boolean` | Oui | `false` indicating a detected presentation attack or manipulation. |
| `object.documentLiveness.aggregatedScore` | `number` | Oui | Minimum authenticity score across active detectors (`0.00`–`1.00`). |
| `object.documentLiveness.aggregateWarnings` | `string[]` | Oui | Triggered fraud warning codes (e.g. `SCREEN_REPLAY_DETECTED`, `PRINTED_COPY_DETECTED`). |
| `object.documentLiveness.screenReplayProbability` | `number` | Non | Screen replay authenticity score (`0.00`–`1.00`, lower means higher spoof probability). |

## Actions backend recommandées

1. Verify `X-Verifik-Signature` and deduplicate via `X-Verifik-Event-Id`.
2. Record `object.documentLiveness.aggregateWarnings` and per-detector scores in your fraud audit trail.
3. Do not hard-ban on the first capture failure unless required — the user may retry up to `documents.attemptLimit`.

## Exemples d'implémentation du récepteur

#### Node.js (Express)

```javascript
import crypto from 'node:crypto';
import express from 'express';

const app = express();
const SECRET = process.env.VERIFIK_WEBHOOK_SECRET; // whsec_...
const seen = new Set(); // Utilisez Redis ou une base de données en production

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

## Tester cet événement

Envoyez une livraison de test signée via `POST https://api.verifik.co/v2/webhooks/test` :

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

> **Agents IA / MCP** : Inspectez ce contrat sans coût avec `verifik_describe_webhook_event(eventType="onboarding_document_liveness_failed")` et envoyez un test signé en direct avec `verifik_test_webhook`.

## Ressources associées

- [Événements pris en charge (explorateur interactif)](/verifik-fr/resources/supported-events)
- [Plateforme Core (/v2/webhooks)](/verifik-fr/resources/webhooks)
- [Catalogue JSON lisible par machine](/webhooks-events-catalog.json)
