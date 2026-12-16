# Webhook 連携ガイド

> Express と POST /v2/webhooks/test を使用して Verifik Webhook 受信サーバーをローカル構築し、HMAC-SHA256 署名検証とテストを行うステップバイステップガイド。
> Canonical docs: https://docs.verifik.co/verifik-ja/resources/webhook-integration/

このガイドでは、**Express `express.raw()`** と **HMAC-SHA256 署名検証**を備えた本番品質の Node.js Webhook 受信サーバーを構築し、API または Verifik ダッシュボードからセルフサービス登録して、`POST /v2/webhooks/test` でエンドツーエンド検証する手順を解説します。

Verifik コアプラットフォーム Webhook は **`type`** と **`object`** フィールドを含む JSON を送信します。`type` の全一覧は [対応イベント一覧](/verifik-ja/resources/supported-events)、Next.js・Python・Go の検証コードは [Webhook 概要](/verifik-ja/resources/webhooks) をご覧ください。

---

## 1. 前提条件

- **Node.js 18+** と **npm**
- API トークン（JWT）を持つ Verifik アカウント
- ローカルテスト用の公開 HTTPS トンネル（例: `ngrok` または `cloudflared`）

## 2. プロジェクトの初期化

最新の Express には生ボディパーサー（`express.raw`）が組み込まれています。非推奨の `body-parser` はインストールし**ないでください**。

```bash
mkdir verifik-webhook-receiver
cd verifik-webhook-receiver
npm init -y
npm install express
```

## 3. 署名検証付き Webhook 受信サーバーの作成

`webhook.js` を作成します:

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

## 4. ローカル受信サーバーを HTTPS で公開

Verifik からローカルサーバーへ HTTPS 到達できるようにトンネルを起動します:

```bash
ngrok http 3000
```

生成された HTTPS URL（例: `https://<your-subdomain>.ngrok-free.app/webhooks/verifik`）をコピーします。

## 5. API で Webhook をセルフサービス登録

`POST /v2/webhooks`（または Verifik ダッシュボードの **SmartMonitor → Webhooks**）から直接 Webhook を作成します:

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

レスポンスから一度だけ表示される `data.signingSecret`（`whsec_...`）と `data._id` をコピーし、そのシークレットを設定して受信サーバーを起動します:

```bash
export VERIFIK_WEBHOOK_SECRET="whsec_..."
node webhook.js
```

## 6. `POST /v2/webhooks/test` でエンドツーエンドテスト

`webhookId` とサンプルイベント種別を指定して、Verifik から署名付きテスト配信を送信します:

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

ターミナルに `Verified Verifik event` が記録され、API レスポンスとして `statusCode: 200`、`signed: true`、`latencyMs` が返ります。

---

## 次のステップ

- [Webhook 作成](/verifik-ja/resources/create-a-webhook) — リクエスト・レスポンス完全仕様
- [Webhook テスト](/verifik-ja/resources/test-a-webhook) — すべてのサンプルテストイベント種別
- [Webhook シークレットローテーション](/verifik-ja/resources/rotate-webhook-secret) — 24 時間デュアル署名による無停止ローテーション
- [Webhook イベントと再送](/verifik-ja/resources/webhook-events) — 配信ログの確認と失敗イベントの手動再送
