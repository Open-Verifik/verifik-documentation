# auth.user.erased — SmartAccess: Auth User GDPR Erased

> Canonical docs: https://docs.verifik.co/verifik-fr/resources/webhooks/events/auth-user-erased/
Terminal compliance event fired when an operator permanently erases an `AuthUser` along with all sessions, passkeys, MFA factors, and tokens.

## Pourquoi et quand il se déclenche

- Triggered by `DELETE /v3/auth/users/:id` (GDPR Right to Erasure).

### Cas limites et notes opérationnelles

- Irreversible terminal event — PII is intentionally omitted from `data`.

## Cycle de vie de l'événement

**Événements précédents habituels :**

- [`auth.login.succeeded`](/verifik-fr/resources/webhooks/events/auth-login-succeeded) — SmartAccess: Login Succeeded
- [`auth.user.blocked`](/verifik-fr/resources/webhooks/events/auth-user-blocked) — SmartAccess: Auth User Blocked

## Contrat de livraison, signature et tentatives

| Propriété | Spécification |
| --- | --- |
| Pipeline | [SmartAccess Auth (/v3/auth/webhooks)](/verifik-fr/access/users-sessions-webhooks) |
| Domaine | SmartAccess Auth et sessions |
| Méthode HTTP et enveloppe | `POST` · `{ id, type, created, projectId, projectFlowId, data }` |
| Préfixé par flux | Non (nom d'événement produit exact) |
| Vérification de signature | HMAC-SHA256 via X-Verifik-Signature: t=&lt;unix&gt;,v1=&lt;hex&gt; over `<timestamp>.<rawBody>` using the ProjectFlow whsec_ signing secret (300s replay tolerance). |
| Clé d'idempotence | `X-Verifik-Delivery` |
| Politique de tentatives | Managed async delivery with 5000 ms timeout, SSRF protection, and delivery audit logs recorded in WebhookEvents. |
| Délai par défaut | `5000 ms` |
| Événement terminal | Oui |
| Purge de rétention éphémère | Oui (persistez immédiatement les données PII requises) |
| Champs masqués | `otp`, `secret` |
| Motifs `events` compatibles | `auth.user.erased` |

## En-têtes HTTP d'exemple

```http
Content-Type: application/json
X-Verifik-Event: auth.user.erased
X-Verifik-Delivery: evt_4f9b0c2e8a1d7c6b5e4a3f21
X-Verifik-Timestamp: 1797445800
X-Verifik-Signature: t=1797445800,v1=4c92a7b1e3d80f6c5a2b4e7d9f1a3c5e7b9d1f3a5c7e9b1d3f5a7c9e1b3d5f7a
```

## Payload JSON d'exemple

```json
{
  "id": "evt_4f9b0c2e8a1d7c6b5e4a3f21",
  "type": "auth.user.erased",
  "created": 1797445800,
  "projectId": "6af1feefe1a9fe457c28a0d9",
  "projectFlowId": "6af1feefe1a9fe457c28a0da",
  "data": {
    "authUserId": "6b21d698eccfdc6b1f54cb96",
    "erasedAt": "2026-12-16T18:30:00.000Z",
    "deletedResources": {
      "sessions": 4,
      "passkeys": 1,
      "mfaFactors": 1
    }
  }
}
```

## Référence des champs

| Chemin du champ | Type | Obligatoire | Description |
| --- | --- | --- | --- |
| `id` | `string` | Oui | Unique delivery event ID (`evt_...`), matching `X-Verifik-Delivery`. |
| `type` | `string` | Oui | Always `"auth.user.erased"`. |
| `created` | `number` | Oui | Unix epoch timestamp (seconds) when the event was created. |
| `projectId` | `string` | Oui | Verifik Project ObjectId owning this SmartAccess tenant. |
| `projectFlowId` | `string` | Oui | SmartAccess login ProjectFlow ObjectId. |
| `data.authUserId` | `string` | Oui | Permanently erased `AuthUser` ObjectId. |
| `data.erasedAt` | `string (ISO 8601)` | Oui | Erasure timestamp. |
| `data.deletedResources` | `object` | Non | Counts of purged sessions, passkeys, and MFA factors. |

## Actions backend recommandées

1. Cascade-delete or anonymize the user's PII in your downstream databases to stay synchronized with GDPR erasure.

## Exemples d'implémentation du récepteur

#### Node.js (Express)

```javascript
import crypto from 'node:crypto';
import express from 'express';

const app = express();
const SECRET = process.env.VERIFIK_SMARTACCESS_WEBHOOK_SECRET;
const seen = new Set(); // Utilisez Redis ou une base de données en production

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
  if (evt.type === 'auth.user.erased') {
    console.log('Handled auth.user.erased:', evt.id, evt.data);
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
  if (evt.type === 'auth.user.erased') {
    console.log('auth.user.erased', evt.id, evt.data);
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
    if evt.get("type") == "auth.user.erased":
        print("Handled auth.user.erased:", evt.get("id"), evt.get("data"))
    return {"received": True}
```

## Tester cet événement

Envoyez une livraison de test signée via `POST https://api.verifik.co/v3/auth/webhooks/:projectFlowId/test` :

```bash
curl -X POST "https://api.verifik.co/v3/auth/webhooks/<PROJECT_FLOW_ID>/test" \
  -H "Authorization: Bearer $VERIFIK_API_TOKEN" \
  -H "Content-Type: application/json"
```

> **Agents IA / MCP** : Inspectez ce contrat sans coût avec `verifik_describe_webhook_event(eventType="auth.user.erased")` et envoyez un test signé en direct avec `verifik_test_webhook`.

## Ressources associées

- [Événements pris en charge (explorateur interactif)](/verifik-fr/resources/supported-events)
- [SmartAccess Auth (/v3/auth/webhooks)](/verifik-fr/access/users-sessions-webhooks)
- [Catalogue JSON lisible par machine](/webhooks-events-catalog.json)
