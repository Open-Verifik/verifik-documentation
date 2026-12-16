# 웹훅 연동 가이드

> Express와 POST /v2/webhooks/test를 사용해 Verifik 웹훅 수신기를 로컬에서 구축하고 HMAC-SHA256 서명을 검증·테스트하는 단계별 가이드.
> Canonical docs: https://docs.verifik.co/verifik-ko/resources/webhook-integration/

이 가이드는 **Express `express.raw()`**와 **HMAC-SHA256 서명 검증**을 갖춘 프로덕션 수준의 Node.js 웹훅 수신기를 구축하고, API 또는 Verifik 대시보드에서 직접 등록한 뒤 `POST /v2/webhooks/test`로 실시간 테스트하는 방법을 설명합니다.

Verifik 코어 플랫폼 웹훅은 **`type`**과 **`object`** 필드가 포함된 JSON을 전송합니다. 전체 `type` 목록은 [지원되는 이벤트](/verifik-ko/resources/supported-events)에서, Next.js·Python·Go 검증 예제는 [웹훅 개요](/verifik-ko/resources/webhooks)에서 확인하세요.

---

## 1. 사전 준비 사항

- **Node.js 18+** 및 **npm**
- API 토큰(JWT)이 있는 Verifik 계정
- 로컬 테스트용 공개 HTTPS 터널 (예: `ngrok` 또는 `cloudflared`)

## 2. 프로젝트 초기화

최신 Express에는 원시 본문 파서(`express.raw`)가 내장되어 있으므로 구식 `body-parser` 패키지를 설치하지 **마세요**.

```bash
mkdir verifik-webhook-receiver
cd verifik-webhook-receiver
npm init -y
npm install express
```

## 3. 서명 검증 웹훅 수신기 작성

`webhook.js` 파일을 생성하세요:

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

## 4. HTTPS로 로컬 수신기 노출

Verifik이 로컬 서버에 HTTPS로 접근할 수 있도록 터널을 실행하세요:

```bash
ngrok http 3000
```

생성된 HTTPS URL(예: `https://<your-subdomain>.ngrok-free.app/webhooks/verifik`)을 복사하세요.

## 5. API로 웹훅 직접 등록 (셀프 서비스)

`POST /v2/webhooks`를 호출하거나 Verifik 대시보드의 **SmartMonitor → Webhooks**에서 웹훅을 직접 생성하세요:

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

응답에서 일회성 `data.signingSecret`(`whsec_...`)과 `data._id`를 복사한 뒤 해당 시크릿으로 수신기를 실행하세요:

```bash
export VERIFIK_WEBHOOK_SECRET="whsec_..."
node webhook.js
```

## 6. `POST /v2/webhooks/test`로 종단간 테스트

`webhookId`와 샘플 이벤트 유형을 전달해 Verifik에서 서명된 실제 테스트 이벤트를 터널로 전송하세요:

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

터미널에 `Verified Verifik event`가 출력되며 API 응답으로 `statusCode: 200`, `signed: true`, `latencyMs`를 받게 됩니다.

---

## 다음 단계

- [Webhook 생성](/verifik-ko/resources/create-a-webhook) — 전체 요청 및 응답 레퍼런스
- [Webhook 테스트](/verifik-ko/resources/test-a-webhook) — 모든 샘플 테스트 이벤트 유형
- [Webhook 시크릿 순환](/verifik-ko/resources/rotate-webhook-secret) — 무중단 24시간 이중 서명 순환
- [Webhook 이벤트 및 재전송](/verifik-ko/resources/webhook-events) — 전달 로그 조회 및 실패 이벤트 재전송
