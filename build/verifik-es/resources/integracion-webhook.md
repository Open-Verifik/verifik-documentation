# Guía de Integración de Webhooks

> Guía paso a paso para construir, verificar firmas HMAC-SHA256 y probar un receptor de webhooks Verifik localmente con Express y POST /v2/webhooks/test.
> Canonical docs: https://docs.verifik.co/verifik-es/resources/integracion-webhook/

Esta guía muestra cómo construir un receptor de webhooks en Node.js listo para producción usando **Express `express.raw()`** y **verificación HMAC-SHA256**, registrarlo tú mismo vía API o el panel de Verifik, y probarlo en vivo con `POST /v2/webhooks/test`.

Los webhooks Core de Verifik envían JSON con campos **`type`** y **`object`**. Consulta [Eventos soportados](/verifik-es/resources/eventos-soportados) para ver la lista completa de valores de `type` y la [Guía de Webhooks](/verifik-es/resources/webhooks) para ejemplos en Next.js, Python y Go.

---

## 1. Prerrequisitos

- **Node.js 18+** y **npm**
- Una cuenta de Verifik con un token API (JWT)
- Un túnel HTTPS público para pruebas locales (por ejemplo, `ngrok` o `cloudflared`)

## 2. Inicializar el Proyecto

Express moderno incluye análisis del cuerpo sin procesar (`express.raw`) integrado; **no** instales el paquete obsoleto `body-parser`.

```bash
mkdir verifik-webhook-receiver
cd verifik-webhook-receiver
npm init -y
npm install express
```

## 3. Crear el Receptor de Webhooks con Firma HMAC

Crea el archivo `webhook.js`:

```javascript
const express = require('express');
const crypto = require('crypto');

const app = express();
const PORT = process.env.PORT || 3000;
const WEBHOOK_SECRET = process.env.VERIFIK_WEBHOOK_SECRET || ''; // whsec_...
const processedEvents = new Set(); // Usa Redis o tu base de datos en producción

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

// Usa express.raw() en la ruta del webhook para calcular el HMAC sobre los bytes exactos
app.post(
  '/webhooks/verifik',
  express.raw({ type: 'application/json' }),
  (req, res) => {
    const rawBody = req.body.toString('utf8');
    const sigHeader = req.headers['x-verifik-signature'];
    const eventId = req.headers['x-verifik-event-id'];

    if (!verifySignature(rawBody, sigHeader, WEBHOOK_SECRET)) {
      return res.status(401).json({ error: 'X-Verifik-Signature inválida' });
    }

    if (eventId && processedEvents.has(eventId)) {
      return res.status(200).json({ received: true, duplicate: true });
    }
    if (eventId) processedEvents.add(eventId);

    const { type, object } = JSON.parse(rawBody);
    console.log('Evento Verifik verificado:', { eventId, type, objectId: object?._id });

    // Responde 200 de inmediato y procesa trabajo pesado de forma asíncrona
    return res.status(200).json({ received: true });
  }
);

app.listen(PORT, () => {
  console.log(`Receptor de webhooks Verifik escuchando en http://localhost:${PORT}/webhooks/verifik`);
});
```

## 4. Exponer tu Receptor Local sobre HTTPS

Inicia un túnel para que Verifik pueda alcanzar tu servidor local sobre HTTPS:

```bash
ngrok http 3000
```

Copia la URL HTTPS generada, por ejemplo `https://<tu-subdominio>.ngrok-free.app/webhooks/verifik`.

## 5. Registrar tu Webhook vía API (Autoservicio)

Crea tu webhook directamente con `POST /v2/webhooks` (o desde **SmartMonitor → Webhooks** en el panel de Verifik):

```bash
curl -X POST https://api.verifik.co/v2/webhooks \
  -H "Authorization: Bearer <tu_token_jwt>" \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Receptor Local KYC",
    "url": "https://<tu-subdominio>.ngrok-free.app/webhooks/verifik",
    "isActive": true,
    "events": ["onboarding_*", "document_liveness_*"],
    "link": ["<tu_project_flow_id>"]
  }'
```

Copia el valor único `data.signingSecret` (`whsec_...`) y `data._id` de la respuesta, y arranca tu servidor con ese secreto:

```bash
export VERIFIK_WEBHOOK_SECRET="whsec_..."
node webhook.js
```

## 6. Probar de Extremo a Extremo con `POST /v2/webhooks/test`

Envía una entrega de prueba real y firmada desde Verifik hacia tu túnel usando `webhookId` y un tipo de evento de muestra:

```bash
curl -X POST https://api.verifik.co/v2/webhooks/test \
  -H "Authorization: Bearer <tu_token_jwt>" \
  -H "Content-Type: application/json" \
  -d '{
    "url": "https://<tu-subdominio>.ngrok-free.app/webhooks/verifik",
    "webhookId": "<tu_webhook_id>",
    "type": "onboarding_document_liveness_failed"
  }'
```

Verás `Evento Verifik verificado` en tu terminal y recibirás `statusCode: 200`, `signed: true` y `latencyMs` en la respuesta de la API.

---

## Siguientes Pasos

- [Crear un Webhook](/verifik-es/resources/webhooks/crear-un-webhook) — Referencia completa de solicitud y respuesta
- [Probar un Webhook](/verifik-es/resources/probar-un-webhook) — Todos los tipos de eventos de prueba
- [Rotar Secreto de Webhook](/verifik-es/resources/rotar-secreto-webhook) — Rotación dual de 24 h sin interrupciones
- [Eventos de Webhook y Reenvío](/verifik-es/resources/eventos-de-webhook) — Inspecciona entregas y reenvía eventos fallidos
