# onboarding_phone_validation_created — Phone OTP Created

> Canonical docs: https://docs.verifik.co/verifik-ja/resources/webhooks/events/onboarding-phone-validation-created/
Fired when Verifik creates a `PhoneValidation` session and sends the initial OTP via SMS or WhatsApp.

## 発火理由とタイミング

- Triggered during SmartEnroll phone verification (or `POST /v2/phone-validations`) when the first SMS or WhatsApp OTP is dispatched.
- The plaintext `otp` value is stripped before webhook dispatch.

### エッジケースと運用上の注意

- `object.otp` is stripped before dispatch.

## イベントライフサイクル

**一般的な先行イベント:**

- [`onboarding_app_registration_sync_sign_up_form`](/verifik-ja/resources/webhooks/events/onboarding-app-registration-sync-sign-up-form) — Sync: Sign-Up Form Submitted
- [`onboarding_email_validation_validated`](/verifik-ja/resources/webhooks/events/onboarding-email-validation-validated) — Email OTP Validated

**考えられる後続イベント:**

- [`onboarding_phone_validation_validated`](/verifik-ja/resources/webhooks/events/onboarding-phone-validation-validated) — Phone OTP Validated
- [`onboarding_phone_validation_resend`](/verifik-ja/resources/webhooks/events/onboarding-phone-validation-resend) — Phone OTP Resent
- [`onboarding_phone_validation_otp_incorect`](/verifik-ja/resources/webhooks/events/onboarding-phone-validation-otp-incorect) — Phone OTP Incorrect (Legacy Spelling)
- [`onboarding_phone_validation_expired`](/verifik-ja/resources/webhooks/events/onboarding-phone-validation-expired) — Phone OTP Expired

## 配信・署名・リトライ仕様

| 項目 | 仕様 |
| --- | --- |
| パイプライン | [コアプラットフォーム (/v2/webhooks)](/verifik-ja/resources/webhooks) |
| ドメイン | 電話番号 OTP 検証 |
| HTTP メソッドとエンベロープ | `POST` · `{ type, object }` |
| フロー接頭辞 | はい（`${projectFlow.type}_${suffix}`、通常は `onboarding_`） |
| 署名検証 | HMAC-SHA256 via X-Verifik-Signature: t=&lt;unix&gt;,v1=&lt;hex&gt; over `<timestamp>.<rawBody>` (dual v1 emitted during 24h secret rotation; legacy webhooks unsigned until rotated). |
| 冪等性キー | `X-Verifik-Event-Id` |
| リトライポリシー | Up to 6 retries: 1m → 5m → 15m → 1h → 4h → 12h (±10% jitter; honors Retry-After on 429/503; stops permanently on HTTP 410 Gone). |
| デフォルトタイムアウト | `10000 ms` |
| 終端イベント | いいえ |
| 一時保持パージ | いいえ |
| マスク対象フィールド | `otp`, `encryptedOcr`, `prompt` |
| 一致する `events` サブスクリプションパターン | `onboarding_phone_validation_created`, `onboarding_*`, `*` |

## サンプル HTTP ヘッダー

```http
Content-Type: application/json
User-Agent: Verifik-Webhooks/2.0
X-Verifik-Event: onboarding_phone_validation_created
X-Verifik-Event-Id: evt_6b21d698eccfdc6b1f54cb7f
X-Verifik-Timestamp: 1797445800
X-Verifik-Attempt: 1
X-Verifik-Signature: t=1797445800,v1=9f86d081884c7d659a2feaa0c55ad015a3bf4f1b2b0b822cd15d6c15b0f00a08
```

## サンプル JSON ペイロード

```json
{
  "type": "onboarding_phone_validation_created",
  "object": {
    "_id": "6b21d698eccfdc6b1f54cb81",
    "phone": "3001234567",
    "countryCode": "+57",
    "phoneGateway": "whatsapp",
    "status": "sent",
    "appRegistration": "6b21d698eccfdc6b1f54cb7f",
    "project": "6af1feefe1a9fe457c28a0d9",
    "projectFlow": "6af1feefe1a9fe457c28a0da",
    "createdAt": "2026-12-16T18:30:00.000Z"
  }
}
```

## フィールドリファレンス

| フィールドパス | 型 | 必須 | 説明 |
| --- | --- | --- | --- |
| `type` | `string` | はい | Exact event type string (`onboarding_phone_validation_created`). |
| `object._id` | `string` | はい | `PhoneValidation` ObjectId. |
| `object.phone` | `string` | はい | Local phone number without country code. |
| `object.countryCode` | `string` | はい | Dialing prefix (e.g. `+57`, `+1`). |
| `object.phoneGateway` | `string` | いいえ | Delivery channel (`sms`, `whatsapp`, or `both`). |
| `object.status` | `string` | はい | Initial status (`sent`). |

## 推奨されるバックエンド処理

1. Track phone OTP dispatch metrics by `object.phoneGateway` and `object.countryCode`.

## 受信ハンドラー実装例

#### Node.js (Express)

```javascript
import crypto from 'node:crypto';
import express from 'express';

const app = express();
const SECRET = process.env.VERIFIK_WEBHOOK_SECRET; // whsec_...
const seen = new Set(); // 本番環境では Redis または DB を使用してください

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

  if (type === 'onboarding_phone_validation_created') {
    console.log('Handled onboarding_phone_validation_created:', object?._id || object?.alertId);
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
  if (type === 'onboarding_phone_validation_created') {
    console.log('onboarding_phone_validation_created', req.headers.get('x-verifik-event-id'), object?._id || object?.alertId);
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
    if payload.get("type") == "onboarding_phone_validation_created":
        obj = payload.get("object", {})
        print("Handled onboarding_phone_validation_created:", obj.get("_id") or obj.get("alertId"))
    return {"received": True}
```

## このイベントをテスト

`POST https://api.verifik.co/v2/webhooks/test` を使用して署名付きテスト配信を送信します:

```bash
curl -X POST "https://api.verifik.co/v2/webhooks/test" \
  -H "Authorization: Bearer $VERIFIK_API_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "url": "https://your-app.example.com/webhooks/verifik",
    "webhookId": "<YOUR_WEBHOOK_ID>",
    "type": "onboarding_app_registration_completed"
  }'
```

> **AI エージェント / MCP**: `verifik_describe_webhook_event(eventType="onboarding_phone_validation_created")` でこの仕様を無料で確認し、`verifik_test_webhook` で署名付きライブテストを送信できます。

## 関連リソース

- [対応イベント一覧（インタラクティブエクスプローラー）](/verifik-ja/resources/supported-events)
- [コアプラットフォーム (/v2/webhooks)](/verifik-ja/resources/webhooks)
- [機械可読 JSON カタログ](/webhooks-events-catalog.json)
