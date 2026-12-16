# auth.passkey.registered — SmartAccess: Passkey Registered

> Canonical docs: https://docs.verifik.co/verifik-ja/resources/webhooks/events/auth-passkey-registered/
Fired when an end user registers a new FIDO2 / WebAuthn passkey credential on their SmartAccess account.

## 発火理由とタイミング

- Triggered upon successful verification of `POST /v3/auth/passkeys/register/verify`.

### エッジケースと運用上の注意

- Self-service registration may require a Step-Up proof when the user already has active factors.

## イベントライフサイクル

**一般的な先行イベント:**

- [`auth.login.succeeded`](/verifik-ja/resources/webhooks/events/auth-login-succeeded) — SmartAccess: Login Succeeded

**考えられる後続イベント:**

- [`auth.passkey.revoked`](/verifik-ja/resources/webhooks/events/auth-passkey-revoked) — SmartAccess: Passkey Revoked

## 配信・署名・リトライ仕様

| 項目 | 仕様 |
| --- | --- |
| パイプライン | [SmartAccess 認証 (/v3/auth/webhooks)](/verifik-ja/access/users-sessions-webhooks) |
| ドメイン | SmartAccess 認証 & セッション |
| HTTP メソッドとエンベロープ | `POST` · `{ id, type, created, projectId, projectFlowId, data }` |
| フロー接頭辞 | いいえ（製品固有のイベント名） |
| 署名検証 | HMAC-SHA256 via X-Verifik-Signature: t=&lt;unix&gt;,v1=&lt;hex&gt; over `<timestamp>.<rawBody>` using the ProjectFlow whsec_ signing secret (300s replay tolerance). |
| 冪等性キー | `X-Verifik-Delivery` |
| リトライポリシー | Managed async delivery with 5000 ms timeout, SSRF protection, and delivery audit logs recorded in WebhookEvents. |
| デフォルトタイムアウト | `5000 ms` |
| 終端イベント | いいえ |
| 一時保持パージ | いいえ |
| マスク対象フィールド | `otp`, `secret` |
| 一致する `events` サブスクリプションパターン | `auth.passkey.registered` |

## サンプル HTTP ヘッダー

```http
Content-Type: application/json
X-Verifik-Event: auth.passkey.registered
X-Verifik-Delivery: evt_4f9b0c2e8a1d7c6b5e4a3f21
X-Verifik-Timestamp: 1797445800
X-Verifik-Signature: t=1797445800,v1=4c92a7b1e3d80f6c5a2b4e7d9f1a3c5e7b9d1f3a5c7e9b1d3f5a7c9e1b3d5f7a
```

## サンプル JSON ペイロード

```json
{
  "id": "evt_4f9b0c2e8a1d7c6b5e4a3f21",
  "type": "auth.passkey.registered",
  "created": 1797445800,
  "projectId": "6af1feefe1a9fe457c28a0d9",
  "projectFlowId": "6af1feefe1a9fe457c28a0da",
  "data": {
    "authUserId": "6b21d698eccfdc6b1f54cb96",
    "credentialId": "6b21d698eccfdc6b1f54cb98",
    "label": "MacBook Pro Touch ID",
    "backedUp": true,
    "registeredAt": "2026-12-16T18:30:00.000Z"
  }
}
```

## フィールドリファレンス

| フィールドパス | 型 | 必須 | 説明 |
| --- | --- | --- | --- |
| `id` | `string` | はい | Unique delivery event ID (`evt_...`), matching `X-Verifik-Delivery`. |
| `type` | `string` | はい | Always `"auth.passkey.registered"`. |
| `created` | `number` | はい | Unix epoch timestamp (seconds) when the event was created. |
| `projectId` | `string` | はい | Verifik Project ObjectId owning this SmartAccess tenant. |
| `projectFlowId` | `string` | はい | SmartAccess login ProjectFlow ObjectId. |
| `data.authUserId` | `string` | はい | `AuthUser` ObjectId. |
| `data.credentialId` | `string` | はい | Registered passkey credential identifier. |
| `data.label` | `string` | いいえ | User-assigned authenticator label. |

## 推奨されるバックエンド処理

1. Send a security notification email informing the user a new passkey was added to their account.

## 受信ハンドラー実装例

#### Node.js (Express)

```javascript
import crypto from 'node:crypto';
import express from 'express';

const app = express();
const SECRET = process.env.VERIFIK_SMARTACCESS_WEBHOOK_SECRET;
const seen = new Set(); // 本番環境では Redis または DB を使用してください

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
  if (evt.type === 'auth.passkey.registered') {
    console.log('Handled auth.passkey.registered:', evt.id, evt.data);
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
  if (evt.type === 'auth.passkey.registered') {
    console.log('auth.passkey.registered', evt.id, evt.data);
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
    if evt.get("type") == "auth.passkey.registered":
        print("Handled auth.passkey.registered:", evt.get("id"), evt.get("data"))
    return {"received": True}
```

## このイベントをテスト

`POST https://api.verifik.co/v3/auth/webhooks/:projectFlowId/test` を使用して署名付きテスト配信を送信します:

```bash
curl -X POST "https://api.verifik.co/v3/auth/webhooks/<PROJECT_FLOW_ID>/test" \
  -H "Authorization: Bearer $VERIFIK_API_TOKEN" \
  -H "Content-Type: application/json"
```

> **AI エージェント / MCP**: `verifik_describe_webhook_event(eventType="auth.passkey.registered")` でこの仕様を無料で確認し、`verifik_test_webhook` で署名付きライブテストを送信できます。

## 関連リソース

- [対応イベント一覧（インタラクティブエクスプローラー）](/verifik-ja/resources/supported-events)
- [SmartAccess 認証 (/v3/auth/webhooks)](/verifik-ja/access/users-sessions-webhooks)
- [機械可読 JSON カタログ](/webhooks-events-catalog.json)
