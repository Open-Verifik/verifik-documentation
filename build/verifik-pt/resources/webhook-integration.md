# Guia de integração de Webhook

> Guia passo a passo para criar, verificar assinatura HMAC-SHA256 e testar localmente um receptor de webhooks Verifik com Express e POST /v2/webhooks/test.
> Canonical docs: https://docs.verifik.co/verifik-pt/resources/webhook-integration/

Este guia mostra como construir um receptor de webhooks Node.js pronto para produção com **Express `express.raw()`** e **verificação de assinatura HMAC-SHA256**, registrá-lo em autoatendimento via API ou painel Verifik e testá-lo ao vivo com `POST /v2/webhooks/test`.

Os webhooks da Plataforma Core da Verifik enviam JSON com os campos **`type`** e **`object`**. Veja [Eventos suportados](/verifik-pt/resources/supported-events) para a lista completa de valores `type` e [Visão geral dos Webhooks](/verifik-pt/resources/webhooks) para exemplos em Next.js, Python e Go.

---

## 1. Pré-requisitos

- **Node.js 18+** e **npm**
- Uma conta Verifik com token de API (JWT)
- Um túnel HTTPS público para testes locais (ex.: `ngrok` ou `cloudflared`)

## 2. Inicializar o projeto

O Express moderno já inclui leitura de corpo bruto (`express.raw`) — **não** instale o pacote obsoleto `body-parser`.

```bash
mkdir verifik-webhook-receiver
cd verifik-webhook-receiver
npm init -y
npm install express
```

## 3. Criar o receptor de webhook assinado

Crie `webhook.js`:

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

## 4. Expor o receptor local via HTTPS

Inicie um túnel para que a Verifik alcance seu servidor local via HTTPS:

```bash
ngrok http 3000
```

Copie a URL HTTPS gerada, por exemplo `https://<seu-subdominio>.ngrok-free.app/webhooks/verifik`.

## 5. Registrar seu webhook via API (autoatendimento)

Crie seu webhook diretamente via `POST /v2/webhooks` (ou em **SmartMonitor → Webhooks** no painel da Verifik):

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

Copie o segredo único `data.signingSecret` (`whsec_...`) e o `data._id` da resposta e inicie seu receptor com esse segredo:

```bash
export VERIFIK_WEBHOOK_SECRET="whsec_..."
node webhook.js
```

## 6. Testar de ponta a ponta com `POST /v2/webhooks/test`

Envie uma entrega de teste real assinada pela Verifik para o seu túnel informando `webhookId` e um tipo de evento de exemplo:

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

Você verá `Verified Verifik event` no terminal e receberá `statusCode: 200`, `signed: true` e `latencyMs` na resposta da API.

---

## Próximos passos

- [Criar um Webhook](/verifik-pt/resources/create-a-webhook) — Referência completa de requisição e resposta
- [Testar um Webhook](/verifik-pt/resources/test-a-webhook) — Todos os tipos de eventos de teste
- [Rotacionar segredo do Webhook](/verifik-pt/resources/rotate-webhook-secret) — Rotação com dupla assinatura de 24h sem downtime
- [Eventos e reenvio de Webhook](/verifik-pt/resources/webhook-events) — Inspecionar logs de entrega e reenviar eventos com falha
