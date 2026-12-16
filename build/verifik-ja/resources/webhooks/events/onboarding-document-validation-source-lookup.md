# onboarding_document_validation_source_lookup — Document Official Source Lookup Finished

> Canonical docs: https://docs.verifik.co/verifik-ja/resources/webhooks/events/onboarding-document-validation-source-lookup/
Fired when Verifik finishes cross-checking the extracted document identity against the official source.

## 発火理由とタイミング

- Triggered after SmartEnroll queries the official source for the extracted `documentType` and `documentNumber` and evaluates name/data match.

### エッジケースと運用上の注意

- If the official source returns empty/invalid data or a name mismatch, `onboarding_document_validation_data_source_error` may fire instead or alongside.

## イベントライフサイクル

**一般的な先行イベント:**

- [`onboarding_document_validation_created`](/verifik-ja/resources/webhooks/events/onboarding-document-validation-created) — Document Validation Created

**考えられる後続イベント:**

- [`onboarding_biometric_validation_validated`](/verifik-ja/resources/webhooks/events/onboarding-biometric-validation-validated) — Biometric Liveness Validated
- [`onboarding_document_validation_manual_verification_required`](/verifik-ja/resources/webhooks/events/onboarding-document-validation-manual-verification-required) — Document Manual Verification Required
- [`onboarding_app_registration_sync_liveness`](/verifik-ja/resources/webhooks/events/onboarding-app-registration-sync-liveness) — Sync: Biometric Liveness Step Synced

## 配信・署名・リトライ仕様

| 項目 | 仕様 |
| --- | --- |
| パイプライン | [コアプラットフォーム (/v2/webhooks)](/verifik-ja/resources/webhooks) |
| ドメイン | 本人確認書類検証 & ステップ 2 ライブネス |
| HTTP メソッドとエンベロープ | `POST` · `{ type, object }` |
| フロー接頭辞 | はい（`${projectFlow.type}_${suffix}`、通常は `onboarding_`） |
| 署名検証 | HMAC-SHA256 via X-Verifik-Signature: t=&lt;unix&gt;,v1=&lt;hex&gt; over `<timestamp>.<rawBody>` (dual v1 emitted during 24h secret rotation; legacy webhooks unsigned until rotated). |
| 冪等性キー | `X-Verifik-Event-Id` |
| リトライポリシー | Up to 6 retries: 1m → 5m → 15m → 1h → 4h → 12h (±10% jitter; honors Retry-After on 429/503; stops permanently on HTTP 410 Gone). |
| デフォルトタイムアウト | `10000 ms` |
| 終端イベント | いいえ |
| 一時保持パージ | いいえ |
| マスク対象フィールド | `otp`, `encryptedOcr`, `prompt` |
| 一致する `events` サブスクリプションパターン | `onboarding_document_validation_source_lookup`, `onboarding_*`, `*` |

## サンプル HTTP ヘッダー

```http
Content-Type: application/json
User-Agent: Verifik-Webhooks/2.0
X-Verifik-Event: onboarding_document_validation_source_lookup
X-Verifik-Event-Id: evt_6b21d698eccfdc6b1f54cb7f
X-Verifik-Timestamp: 1797445800
X-Verifik-Attempt: 1
X-Verifik-Signature: t=1797445800,v1=9f86d081884c7d659a2feaa0c55ad015a3bf4f1b2b0b822cd15d6c15b0f00a08
```

## サンプル JSON ペイロード

```json
{
  "type": "onboarding_document_validation_source_lookup",
  "object": {
    "_id": "6b21d698eccfdc6b1f54cb82",
    "status": "VALIDATED",
    "documentType": "CC",
    "documentNumber": "1020304050",
    "country": "CO",
    "nameMatchScore": 0.98,
    "sourceLookupStatus": "matched",
    "appRegistration": "6b21d698eccfdc6b1f54cb7f",
    "project": "6af1feefe1a9fe457c28a0d9",
    "projectFlow": "6af1feefe1a9fe457c28a0da",
    "updatedAt": "2026-12-16T18:30:00.000Z"
  }
}
```

## フィールドリファレンス

| フィールドパス | 型 | 必須 | 説明 |
| --- | --- | --- | --- |
| `type` | `string` | はい | Exact event type string (`onboarding_document_validation_source_lookup`). |
| `object._id` | `string` | はい | `DocumentValidation` ObjectId. |
| `object.status` | `string` | はい | Updated validation status (`VALIDATED`, `NEEDS_MANUAL_VERIFICATION`, etc.). |
| `object.nameMatchScore` | `number` | いいえ | Similarity score comparing OCR name vs official source name. |
| `object.sourceLookupStatus` | `string` | いいえ | Outcome of the official source lookup (`matched`, `mismatch`, `unavailable`). |

## 推奨されるバックエンド処理

1. Record official source verification completion and inspect `object.status` before proceeding.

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

  if (type === 'onboarding_document_validation_source_lookup') {
    console.log('Handled onboarding_document_validation_source_lookup:', object?._id || object?.alertId);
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
  if (type === 'onboarding_document_validation_source_lookup') {
    console.log('onboarding_document_validation_source_lookup', req.headers.get('x-verifik-event-id'), object?._id || object?.alertId);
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
    if payload.get("type") == "onboarding_document_validation_source_lookup":
        obj = payload.get("object", {})
        print("Handled onboarding_document_validation_source_lookup:", obj.get("_id") or obj.get("alertId"))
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

> **AI エージェント / MCP**: `verifik_describe_webhook_event(eventType="onboarding_document_validation_source_lookup")` でこの仕様を無料で確認し、`verifik_test_webhook` で署名付きライブテストを送信できます。

## 関連リソース

- [対応イベント一覧（インタラクティブエクスプローラー）](/verifik-ja/resources/supported-events)
- [コアプラットフォーム (/v2/webhooks)](/verifik-ja/resources/webhooks)
- [機械可読 JSON カタログ](/webhooks-events-catalog.json)
