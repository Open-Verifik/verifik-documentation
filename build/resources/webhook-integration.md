# Webhook Integration Guide

> Step-by-step guide to building, signing-verifying, and testing a Verifik webhook receiver locally with Express and POST /v2/webhooks/test.
> Canonical docs: https://docs.verifik.co/resources/webhook-integration/

This walkthrough shows how to build a production-ready Node.js webhook receiver with **Express `express.raw()`** and **HMAC-SHA256 signature verification**, register it yourself via API or the Verifik dashboard, and test it live with `POST /v2/webhooks/test`.

Verifik Core Platform webhooks send JSON with **`type`** and **`object`** fields. See [Supported Events](/resources/supported-events) for the full list of `type` values and [Webhooks Overview](/resources/webhooks) for Next.js, Python, and Go verification examples.

---

## 1. Prerequisites

- **Node.js 18+** and **npm**
- A Verifik account with an API token (JWT)
- A public HTTPS tunnel for local testing (e.g., `ngrok` or `cloudflared`)

## 2. Initialize the Project

Modern Express includes built-in raw body parsing (`express.raw`) — do **not** install deprecated `body-parser`.

```bash
mkdir verifik-webhook-receiver
cd verifik-webhook-receiver
npm init -y
npm install express
```

## 3. Create the Signed Webhook Receiver

Create `webhook.js`:

```javascript
const express = require('express');
const crypto = require('crypto');

const app = express();
const PORT = process.env.PORT || 3000;
const WEBHOOK_SECRET = process.env.VERIFIK_WEBHOOK_SECRET || ''; // whsec_...
const processedEvents = new Set(); // Use Redis or a database in production

function verifySignature(rawBody, signatureHeader, secret, toleranceSec = 300) {
  if (!signatureHeader || !secret) return false;

  let timestamp = null;
  const v1Signatures = [];
  for (const part of signatureHeader.split(',')) {
    const [key, value] = part.trim().split('=');
    if (key === 't') timestamp = Number(value);
    if (key === 'v1' && value) v1Signatures.push(value);
  }

  if (!Number.isFinite(timestamp) || v1Signatures.length === 0) return false;
  if (Math.abs(Math.floor(Date.now() / 1000) - timestamp) > toleranceSec) return false;

  const expected = crypto
    .createHmac('sha256', secret)
    .update(`${timestamp}.${rawBody}`, 'utf8')
    .digest('hex');

  const expectedBuf = Buffer.from(expected, 'utf8');
  return v1Signatures.some((sig) => {
    const sigBuf = Buffer.from(sig, 'utf8');
    return sigBuf.length === expectedBuf.length && crypto.timingSafeEqual(sigBuf, expectedBuf);
  });
}

// Use express.raw() on the webhook route so HMAC runs on exact raw bytes
app.post(
  '/webhooks/verifik',
  express.raw({ type: 'application/json' }),
  (req, res) => {
    const rawBody = req.body.toString('utf8');
    const sigHeader = req.headers['x-verifik-signature'];
    const eventId = req.headers['x-verifik-event-id'];

    if (!verifySignature(rawBody, sigHeader, WEBHOOK_SECRET)) {
      return res.status(401).json({ error: 'Invalid X-Verifik-Signature' });
    }

    if (eventId && processedEvents.has(eventId)) {
      return res.status(200).json({ received: true, duplicate: true });
    }
    if (eventId) processedEvents.add(eventId);

    const { type, object } = JSON.parse(rawBody);
    console.log('Verified Verifik event:', { eventId, type, objectId: object?._id });

    // Return 200 immediately; process heavy work asynchronously
    return res.status(200).json({ received: true });
  }
);

app.listen(PORT, () => {
  console.log(`Verifik webhook receiver listening on http://localhost:${PORT}/webhooks/verifik`);
});
```

## 4. Expose Your Local Receiver over HTTPS

Start a tunnel so Verifik can reach your local server over HTTPS:

```bash
ngrok http 3000
```

Copy the generated HTTPS URL, for example `https://<your-subdomain>.ngrok-free.app/webhooks/verifik`.

## 5. Register Your Webhook via API (Self-Service)

Create your webhook directly using `POST /v2/webhooks` (or from **SmartMonitor → Webhooks** in the Verifik dashboard):

```bash
curl -X POST https://api.verifik.co/v2/webhooks \
  -H "Authorization: Bearer <your_jwt_token>" \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Local Dev KYC Receiver",
    "url": "https://<your-subdomain>.ngrok-free.app/webhooks/verifik",
    "isActive": true,
    "events": ["onboarding_*", "document_liveness_*"],
    "link": ["<your_project_flow_id>"]
  }'
```

Copy the one-time `data.signingSecret` (`whsec_...`) and `data._id` from the response, then start your receiver with that secret:

```bash
export VERIFIK_WEBHOOK_SECRET="whsec_..."
node webhook.js
```

## 6. Test End-to-End with `POST /v2/webhooks/test`

Send a real, signed test delivery from Verifik to your tunnel using `webhookId` and a sample event type:

```bash
curl -X POST https://api.verifik.co/v2/webhooks/test \
  -H "Authorization: Bearer <your_jwt_token>" \
  -H "Content-Type: application/json" \
  -d '{
    "url": "https://<your-subdomain>.ngrok-free.app/webhooks/verifik",
    "webhookId": "<your_webhook_id>",
    "type": "onboarding_document_liveness_failed"
  }'
```

You will see `Verified Verifik event` logged in your terminal and receive `statusCode: 200`, `signed: true`, and `latencyMs` in the API response.

---

## Next Steps

- [Create a Webhook](/resources/create-a-webhook) — Full request and response reference
- [Test a Webhook](/resources/test-a-webhook) — All sample test event types
- [Rotate Webhook Secret](/resources/rotate-webhook-secret) — Zero-downtime 24h dual-signature rotation
- [Webhook Events & Redelivery](/resources/webhook-events) — Inspect delivery logs and resend failed events
