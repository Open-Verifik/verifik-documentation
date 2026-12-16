# onboarding_document_liveness_failed — Document Liveness Failed (SmartEnroll Step 2)

> Canonical docs: https://docs.verifik.co/verifik-zh/resources/webhooks/events/onboarding-document-liveness-failed/
Fired when SmartEnroll Step 2 Document Liveness detects a spoofed ID (screen replay, printed copy, portrait swap, or digital forgery) BEFORE returning HTTP 409.

## 触发原因与时机

- Triggered automatically during `POST /v3/document-validations` when `projectFlow.documents.documentLiveness` is enabled and `isLive` evaluates to `false`.
- Dispatched non-blocking BEFORE the API returns HTTP `409 document_liveness_failed` so your fraud/monitoring backend captures forensic evidence even when the enrollee retries.

### 边界情况与运维说明

- Fires BEFORE HTTP `409 document_liveness_failed` is returned to the client SDK.
- Non-terminal event: does NOT trigger ephemeral data-retention purge.
- Distinct from standalone `document_liveness_failed` (no prefix), which is emitted by standalone `POST /v2/document-liveness`.

## 事件生命周期

**典型前置事件：**

- [`onboarding_app_registration_sync_instructions`](/verifik-zh/resources/webhooks/events/onboarding-app-registration-sync-instructions) — Sync: Instructions Acknowledged

**可能的后续事件：**

- [`onboarding_document_validation_created`](/verifik-zh/resources/webhooks/events/onboarding-document-validation-created) — Document Validation Created
- [`onboarding_app_registration_failed`](/verifik-zh/resources/webhooks/events/onboarding-app-registration-failed) — App Registration Failed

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
| 匹配的 `events` 订阅模式 | `onboarding_document_liveness_failed`, `onboarding_*`, `*` |

## 示例 HTTP 请求头

```http
Content-Type: application/json
User-Agent: Verifik-Webhooks/2.0
X-Verifik-Event: onboarding_document_liveness_failed
X-Verifik-Event-Id: evt_6b21d698eccfdc6b1f54cb7f
X-Verifik-Timestamp: 1797445800
X-Verifik-Attempt: 1
X-Verifik-Signature: t=1797445800,v1=9f86d081884c7d659a2feaa0c55ad015a3bf4f1b2b0b822cd15d6c15b0f00a08
```

## 示例 JSON 载荷

```json
{
  "type": "onboarding_document_liveness_failed",
  "object": {
    "_id": "6b21d698eccfdc6b1f54cb82",
    "status": "FAILED",
    "failedReason": "document_liveness_failed",
    "appRegistration": "6b21d698eccfdc6b1f54cb7f",
    "project": "6af1feefe1a9fe457c28a0d9",
    "projectFlow": "6af1feefe1a9fe457c28a0da",
    "documentLiveness": {
      "_id": "6b21d698eccfdc6b1f54cb83",
      "isLive": false,
      "aggregatedScore": 0.24,
      "aggregateWarnings": [
        "SCREEN_REPLAY_DETECTED"
      ],
      "screenReplayProbability": 0.18,
      "printedCopyProbability": 0.89,
      "portraitSubstitutionProbability": 0.94,
      "digitalManipulationProbability": 0.91
    },
    "createdAt": "2026-12-16T18:30:00.000Z"
  }
}
```

## 字段参考

| 字段路径 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| `type` | `string` | 是 | Exact event type string (`onboarding_document_liveness_failed`). |
| `object.status` | `string` | 是 | Always `"FAILED"` when Step 2 Document Liveness rejects the capture. |
| `object.failedReason` | `string` | 是 | Always `"document_liveness_failed"`. |
| `object.appRegistration` | `string` | 是 | Parent `AppRegistration` ObjectId. |
| `object.documentLiveness.isLive` | `boolean` | 是 | `false` indicating a detected presentation attack or manipulation. |
| `object.documentLiveness.aggregatedScore` | `number` | 是 | Minimum authenticity score across active detectors (`0.00`–`1.00`). |
| `object.documentLiveness.aggregateWarnings` | `string[]` | 是 | Triggered fraud warning codes (e.g. `SCREEN_REPLAY_DETECTED`, `PRINTED_COPY_DETECTED`). |
| `object.documentLiveness.screenReplayProbability` | `number` | 否 | Screen replay authenticity score (`0.00`–`1.00`, lower means higher spoof probability). |

## 推荐后端处理动作

1. Verify `X-Verifik-Signature` and deduplicate via `X-Verifik-Event-Id`.
2. Record `object.documentLiveness.aggregateWarnings` and per-detector scores in your fraud audit trail.
3. Do not hard-ban on the first capture failure unless required — the user may retry up to `documents.attemptLimit`.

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

  if (type === 'onboarding_document_liveness_failed') {
    console.log('Handled onboarding_document_liveness_failed:', object?._id || object?.alertId);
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
  if (type === 'onboarding_document_liveness_failed') {
    console.log('onboarding_document_liveness_failed', req.headers.get('x-verifik-event-id'), object?._id || object?.alertId);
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
    if payload.get("type") == "onboarding_document_liveness_failed":
        obj = payload.get("object", {})
        print("Handled onboarding_document_liveness_failed:", obj.get("_id") or obj.get("alertId"))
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
    "type": "onboarding_document_liveness_failed"
  }'
```

> **AI 智能体 / MCP**：可通过 `verifik_describe_webhook_event(eventType="onboarding_document_liveness_failed")` 免费查看此事件契约，并通过 `verifik_test_webhook` 发送实时签名测试探测。

## 相关资源

- [支持的事件（交互式浏览器）](/verifik-zh/resources/supported-events)
- [核心平台 (/v2/webhooks)](/verifik-zh/resources/webhooks)
- [机器可读 JSON 目录](/webhooks-events-catalog.json)
