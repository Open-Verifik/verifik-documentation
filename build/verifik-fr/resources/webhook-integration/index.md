# Guide d'intégration Webhook

> Guide étape par étape pour créer, vérifier la signature HMAC-SHA256 et tester localement un récepteur webhook Verifik avec Express et POST /v2/webhooks/test.
> Canonical docs: https://docs.verifik.co/verifik-fr/resources/webhook-integration/

Ce guide pratique explique comment créer un récepteur webhook Node.js prêt pour la production avec **Express `express.raw()`** et la **vérification de signature HMAC-SHA256**, l'enregistrer en libre-service via l'API ou le tableau de bord Verifik, et le tester en direct avec `POST /v2/webhooks/test`.

Les webhooks Plateforme Core de Verifik envoient un JSON contenant les champs **`type`** et **`object`**. Consultez [Événements pris en charge](/verifik-fr/resources/supported-events) pour la liste complète des valeurs `type` et [Vue d'ensemble des Webhooks](/verifik-fr/resources/webhooks) pour les exemples Next.js, Python et Go.

---

## 1. Prérequis

- **Node.js 18+** et **npm**
- Un compte Verifik avec un jeton API (JWT)
- Un tunnel HTTPS public pour les tests locaux (ex. `ngrok` ou `cloudflared`)

## 2. Initialiser le projet

Les versions modernes d'Express incluent l'analyse du corps brut (`express.raw`) — n'installez **pas** le paquet obsolète `body-parser`.

```bash
mkdir verifik-webhook-receiver
cd verifik-webhook-receiver
npm init -y
npm install express
```

## 3. Créer le récepteur webhook signé

Créez `webhook.js` :

```javascript
const express = require('express');
const crypto = require('crypto');

const app = express();
const PORT = process.env.PORT || 3000;
const WEBHOOK_SECRET = process.env.VERIFIK_WEBHOOK_SECRET || ''; // whsec_...
const processedEvents = new Set();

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

    return res.status(200).json({ received: true });
  }
);

app.listen(PORT, () => {
  console.log(`Verifik webhook receiver listening on http://localhost:${PORT}/webhooks/verifik`);
});
```

## 4. Exposer votre récepteur local en HTTPS

Démarrez un tunnel afin que Verifik puisse joindre votre serveur local en HTTPS :

```bash
ngrok http 3000
```

Copiez l'URL HTTPS générée, par exemple `https://<votre-sous-domaine>.ngrok-free.app/webhooks/verifik`.

## 5. Enregistrer votre webhook via API (libre-service)

Créez directement votre webhook via `POST /v2/webhooks` (ou depuis **SmartMonitor → Webhooks** dans le tableau de bord Verifik) :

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

Copiez le secret unique `data.signingSecret` (`whsec_...`) et `data._id` depuis la réponse, puis démarrez votre récepteur avec ce secret :

```bash
export VERIFIK_WEBHOOK_SECRET="whsec_..."
node webhook.js
```

## 6. Tester de bout en bout avec `POST /v2/webhooks/test`

Envoyez une véritable livraison de test signée depuis Verifik vers votre tunnel en indiquant `webhookId` et un type d'événement exemple :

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

Vous verrez `Verified Verifik event` s'afficher dans votre terminal et recevrez `statusCode: 200`, `signed: true` et `latencyMs` dans la réponse de l'API.

---

## Étapes suivantes

- [Créer un Webhook](/verifik-fr/resources/create-a-webhook) — Référence complète de requête et réponse
- [Tester un Webhook](/verifik-fr/resources/test-a-webhook) — Tous les types d'événements de test pris en charge
- [Rotation du secret Webhook](/verifik-fr/resources/rotate-webhook-secret) — Rotation à double signature sur 24 h sans interruption
- [Événements et renvoi de Webhook](/verifik-fr/resources/webhook-events) — Consulter les journaux de livraison et renvoyer les événements échoués
