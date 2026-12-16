# Webhook 集成指南

> 使用 Express 与 POST /v2/webhooks/test 在本地构建、校验 HMAC-SHA256 签名并测试 Verifik Webhook 接收服务的分步指南。
> Canonical docs: https://docs.verifik.co/verifik-zh/resources/webhook-integration/

本教程演示如何使用 **Express `express.raw()`** 与 **HMAC-SHA256 签名校验**构建生产级 Node.js Webhook 接收服务，通过 API 或 Verifik 控制台自助注册，并使用 `POST /v2/webhooks/test` 进行端到端实时测试。

Verifik 核心平台 Webhook 发送包含 **`type`** 与 **`object`** 字段的 JSON。完整 `type` 列表请参阅 [支持的事件](/verifik-zh/resources/supported-events)，Next.js、Python 与 Go 校验示例请参阅 [Webhooks 概览](/verifik-zh/resources/webhooks)。

---

## 1. 前置条件

- **Node.js 18+** 与 **npm**
- 拥有 API 令牌（JWT）的 Verifik 账号
- 用于本地测试的公网 HTTPS 隧道（例如 `ngrok` 或 `cloudflared`）

## 2. 初始化项目

现代 Express 已内置原始请求体解析（`express.raw`），请**不要**安装已废弃的 `body-parser`。

```bash
mkdir verifik-webhook-receiver
cd verifik-webhook-receiver
npm init -y
npm install express
```

## 3. 创建带签名校验的 Webhook 接收服务

创建 `webhook.js`：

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

## 4. 通过 HTTPS 暴露本地接收服务

启动隧道，使 Verifik 可通过 HTTPS 访问您的本地服务：

```bash
ngrok http 3000
```

复制生成的 HTTPS URL，例如 `https://<your-subdomain>.ngrok-free.app/webhooks/verifik`。

## 5. 通过 API 自助注册 Webhook

直接调用 `POST /v2/webhooks`（或在 Verifik 控制台的 **SmartMonitor → Webhooks** 中）创建 Webhook：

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

从响应中复制仅显示一次的 `data.signingSecret`（`whsec_...`）和 `data._id`，然后使用该密钥启动接收服务：

```bash
export VERIFIK_WEBHOOK_SECRET="whsec_..."
node webhook.js
```

## 6. 使用 `POST /v2/webhooks/test` 端到端测试

传入 `webhookId` 与示例事件类型，让 Verifik 向您的隧道发送一条真实签名的测试投递：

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

您将在终端看到 `Verified Verifik event` 日志，并在 API 响应中获得 `statusCode: 200`、`signed: true` 和 `latencyMs`。

---

## 后续步骤

- [创建 Webhook](/verifik-zh/resources/create-a-webhook) — 完整请求与响应参考
- [测试 Webhook](/verifik-zh/resources/test-a-webhook) — 所有示例测试事件类型
- [轮换 Webhook 密钥](/verifik-zh/resources/rotate-webhook-secret) — 24 小时双签名零停机轮换
- [Webhook 事件与重发](/verifik-zh/resources/webhook-events) — 查看投递日志并重发失败事件
