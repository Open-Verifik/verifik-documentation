# onboarding_document_validation_created — Document Validation Created

> Canonical docs: https://docs.verifik.co/verifik-zh/resources/webhooks/events/onboarding-document-validation-created/
Fired when a new SmartEnroll document validation starts after capture (and includes the populated `documentLiveness` summary when Step 2 liveness passed).

## 触发原因与时机

- Triggered when SmartScan OCR extracts the ID document and creates the `DocumentValidation` record.
- When Step 2 Document Liveness is enabled on the flow and passed (`isLive: true`), `object.documentLiveness` is attached directly to this event.

### 边界情况与运维说明

- Sensitive OCR payload fields (`encryptedOcr`, `prompt`) are automatically redacted before dispatch.

## 事件生命周期

**典型前置事件：**

- [`onboarding_app_registration_sync_instructions`](/verifik-zh/resources/webhooks/events/onboarding-app-registration-sync-instructions) — Sync: Instructions Acknowledged
- [`onboarding_document_liveness_failed`](/verifik-zh/resources/webhooks/events/onboarding-document-liveness-failed) — Document Liveness Failed (SmartEnroll Step 2)

**可能的后续事件：**

- [`onboarding_document_validation_source_lookup`](/verifik-zh/resources/webhooks/events/onboarding-document-validation-source-lookup) — Document Official Source Lookup Finished
- [`onboarding_document_validation_data_source_error`](/verifik-zh/resources/webhooks/events/onboarding-document-validation-data-source-error) — Document Official Source Error / Mismatch
- [`onboarding_document_validation_manual_verification_required`](/verifik-zh/resources/webhooks/events/onboarding-document-validation-manual-verification-required) — Document Manual Verification Required

## 投递、签名与重试契约

| 属性 | 规范 |
| --- | --- |
| 通道 | [核心平台 (/v2/webhooks)](/verifik-zh/resources/webhooks) |
| 业务域 | 证件验证与第 2 步活体检测 |
| HTTP 方法与信封结构 | `POST` · `{ type, object }` |
| 流程前缀 | 是（`${projectFlow.type}_${suffix}`，通常为 `onboarding_`） |
| 签名校验 | HMAC-SHA256 via X-Verifik-Signature: t=&lt;unix&gt;,v1=&lt;hex&gt; over `<timestamp>.<rawBody>` (dual v1 emitted during 24h secret rotation; legacy webhooks unsigned until rotated). |
| 幂等键 | `X-Verifik-Event-Id` |
| 重试策略 | Up to 6 retries: 1m → 5m → 15m → 1h → 4h → 12h (±10% jitter; honors Retry-After on 429/503; stops permanently on HTTP 410 Gone). |
| 默认超时 | `10000 ms` |
| 终态事件 | 否 |
| 临时数据清理 | 否 |
| 脱敏字段 | `otp`, `encryptedOcr`, `prompt` |
| 匹配的 `events` 订阅模式 | `onboarding_document_validation_created`, `onboarding_*`, `*` |

## 示例 HTTP 请求头

```http
Content-Type: application/json
User-Agent: Verifik-Webhooks/2.0
X-Verifik-Event: onboarding_document_validation_created
X-Verifik-Event-Id: evt_6b21d698eccfdc6b1f54cb7f
X-Verifik-Timestamp: 1797445800
X-Verifik-Attempt: 1
X-Verifik-Signature: t=1797445800,v1=9f86d081884c7d659a2feaa0c55ad015a3bf4f1b2b0b822cd15d6c15b0f00a08
```

## 示例 JSON 载荷

```json
{
  "type": "onboarding_document_validation_created",
  "object": {
    "_id": "6b21d698eccfdc6b1f54cb82",
    "status": "ASSESSING",
    "documentType": "CC",
    "documentNumber": "1020304050",
    "country": "CO",
    "email": "camila.vargas@example.com",
    "phone": "+573001234567",
    "appRegistration": "6b21d698eccfdc6b1f54cb7f",
    "project": "6af1feefe1a9fe457c28a0d9",
    "projectFlow": "6af1feefe1a9fe457c28a0da",
    "documentLiveness": {
      "_id": "6b21d698eccfdc6b1f54cb83",
      "isLive": true,
      "aggregatedScore": 0.96,
      "aggregateWarnings": []
    },
    "createdAt": "2026-12-16T18:30:00.000Z"
  }
}
```

## 字段参考

| 字段路径 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| `type` | `string` | 是 | Exact event type string (`onboarding_document_validation_created`). |
| `object._id` | `string` | 是 | `DocumentValidation` ObjectId. |
| `object.status` | `string` | 是 | Initial document validation status (`ASSESSING` or `NEW`). |
| `object.documentType` | `string` | 否 | Extracted document type code (e.g. `CC`, `INE`, `PASSPORT`). |
| `object.documentNumber` | `string` | 否 | OCR-extracted document identifier. |
| `object.appRegistration` | `string` | 是 | Parent `AppRegistration` ObjectId. |
| `object.documentLiveness` | `object` | 否 | Populated Step 2 Document Liveness summary when liveness passed. |

## 推荐后端处理动作

1. Store `object._id` and `object.documentLiveness.aggregatedScore` on your KYC case.
2. Wait for `onboarding_document_validation_source_lookup` before assuming official registry verification succeeded.

## 接收端实现示例

#### Node.js (Express)

```javascript
import crypto from 'node:crypto';
import express from 'express';

const app = express();
const SECRET = process.env.VERIFIK_WEBHOOK_SECRET; // whsec_...
const seen = new Set(); // 生产环境请使用 Redis 或数据库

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

  if (type === 'onboarding_document_validation_created') {
    console.log('Handled onboarding_document_validation_created:', object?._id || object?.alertId);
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
  if (type === 'onboarding_document_validation_created') {
    console.log('onboarding_document_validation_created', req.headers.get('x-verifik-event-id'), object?._id || object?.alertId);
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
    if payload.get("type") == "onboarding_document_validation_created":
        obj = payload.get("object", {})
        print("Handled onboarding_document_validation_created:", obj.get("_id") or obj.get("alertId"))
    return {"received": True}
```

## 测试此事件

使用 `POST https://api.verifik.co/v2/webhooks/test` 发送一条已签名的测试投递：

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

> **AI 智能体 / MCP**：可通过 `verifik_describe_webhook_event(eventType="onboarding_document_validation_created")` 免费查看此事件契约，并通过 `verifik_test_webhook` 发送实时签名测试探测。

## 相关资源

- [支持的事件（交互式浏览器）](/verifik-zh/resources/supported-events)
- [核心平台 (/v2/webhooks)](/verifik-zh/resources/webhooks)
- [机器可读 JSON 目录](/webhooks-events-catalog.json)
