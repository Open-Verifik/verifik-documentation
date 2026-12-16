# onboarding_app_registration_needs_manual_verification — App Registration Needs Manual Verification

> Canonical docs: https://docs.verifik.co/verifik-zh/resources/webhooks/events/onboarding-app-registration-needs-manual-verification/
Fired when `sync` `end` evaluates completeness and finds unresolved blockers (such as manual document or name review), holding status at `NEEDS_MANUAL_VERIFICATION`.

## 触发原因与时机

- Triggered during `PUT /v2/app-registrations/:id/sync` (`step: "end"`) even if the client requested `status: "COMPLETED"`, whenever server-side completeness rules detect open manual review items.
- Keeps the registration blocked until compliance/ops clear the pending review and trigger a follow-up `sync` or `adminOverride`.

### 边界情况与运维说明

- Non-terminal: does NOT trigger ephemeral data-retention purge so reviewers can still inspect document/selfie evidence.

## 事件生命周期

**典型前置事件：**

- [`onboarding_document_validation_manual_verification_required`](/verifik-zh/resources/webhooks/events/onboarding-document-validation-manual-verification-required) — Document Manual Verification Required
- [`onboarding_face_verification_compare`](/verifik-zh/resources/webhooks/events/onboarding-face-verification-compare) — Face Verification Compare Finished

**可能的后续事件：**

- [`onboarding_document_validation_manual_name_reviewed`](/verifik-zh/resources/webhooks/events/onboarding-document-validation-manual-name-reviewed) — Document Manual Name Review Completed
- [`onboarding_app_registration_completed`](/verifik-zh/resources/webhooks/events/onboarding-app-registration-completed) — App Registration Completed
- [`onboarding_app_registration_failed`](/verifik-zh/resources/webhooks/events/onboarding-app-registration-failed) — App Registration Failed

## 投递、签名与重试契约

| 属性 | 规范 |
| --- | --- |
| 通道 | [核心平台 (/v2/webhooks)](/verifik-zh/resources/webhooks) |
| 业务域 | 应用注册 (SmartEnroll) |
| HTTP 方法与信封结构 | `POST` · `{ type, object }` |
| 流程前缀 | 是（`${projectFlow.type}_${suffix}`，通常为 `onboarding_`） |
| 签名校验 | HMAC-SHA256 via X-Verifik-Signature: t=&lt;unix&gt;,v1=&lt;hex&gt; over `<timestamp>.<rawBody>` (dual v1 emitted during 24h secret rotation; legacy webhooks unsigned until rotated). |
| 幂等键 | `X-Verifik-Event-Id` |
| 重试策略 | Up to 6 retries: 1m → 5m → 15m → 1h → 4h → 12h (±10% jitter; honors Retry-After on 429/503; stops permanently on HTTP 410 Gone). |
| 默认超时 | `10000 ms` |
| 终态事件 | 否 |
| 临时数据清理 | 否 |
| 脱敏字段 | `otp`, `encryptedOcr`, `prompt` |
| 匹配的 `events` 订阅模式 | `onboarding_app_registration_needs_manual_verification`, `onboarding_*`, `*` |

## 示例 HTTP 请求头

```http
Content-Type: application/json
User-Agent: Verifik-Webhooks/2.0
X-Verifik-Event: onboarding_app_registration_needs_manual_verification
X-Verifik-Event-Id: evt_6b21d698eccfdc6b1f54cb7f
X-Verifik-Timestamp: 1797445800
X-Verifik-Attempt: 1
X-Verifik-Signature: t=1797445800,v1=9f86d081884c7d659a2feaa0c55ad015a3bf4f1b2b0b822cd15d6c15b0f00a08
```

## 示例 JSON 载荷

```json
{
  "type": "onboarding_app_registration_needs_manual_verification",
  "object": {
    "_id": "6b21d698eccfdc6b1f54cb7f",
    "status": "NEEDS_MANUAL_VERIFICATION",
    "project": "6af1feefe1a9fe457c28a0d9",
    "projectFlow": "6af1feefe1a9fe457c28a0da",
    "email": "camila.vargas@example.com",
    "documentValidation": "6b21d698eccfdc6b1f54cb82",
    "biometricValidation": "6b21d698eccfdc6b1f54cb84",
    "manualVerificationReasons": [
      "document_manual_review_pending"
    ],
    "updatedAt": "2026-12-16T18:30:00.000Z"
  }
}
```

## 字段参考

| 字段路径 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| `type` | `string` | 是 | Exact event type string (`onboarding_app_registration_needs_manual_verification`). |
| `object._id` | `string` | 是 | `AppRegistration` ObjectId. |
| `object.status` | `string` | 是 | Always `"NEEDS_MANUAL_VERIFICATION"`. |
| `object.manualVerificationReasons` | `string[]` | 否 | Blocker codes preventing automatic completion. |
| `object.documentValidation` | `string` | 否 | Linked `DocumentValidation` ObjectId needing review. |

## 推荐后端处理动作

1. Place the customer in a 'Under Manual Review' UI state instead of approving or rejecting them.
2. Create a compliance review ticket linking `object._id` and `object.documentValidation`.
3. Listen for a subsequent `onboarding_app_registration_completed` or `onboarding_app_registration_failed` once ops finalize the case.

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

  if (type === 'onboarding_app_registration_needs_manual_verification') {
    console.log('Handled onboarding_app_registration_needs_manual_verification:', object?._id || object?.alertId);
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
  if (type === 'onboarding_app_registration_needs_manual_verification') {
    console.log('onboarding_app_registration_needs_manual_verification', req.headers.get('x-verifik-event-id'), object?._id || object?.alertId);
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
    if payload.get("type") == "onboarding_app_registration_needs_manual_verification":
        obj = payload.get("object", {})
        print("Handled onboarding_app_registration_needs_manual_verification:", obj.get("_id") or obj.get("alertId"))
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

> **AI 智能体 / MCP**：可通过 `verifik_describe_webhook_event(eventType="onboarding_app_registration_needs_manual_verification")` 免费查看此事件契约，并通过 `verifik_test_webhook` 发送实时签名测试探测。

## 相关资源

- [支持的事件（交互式浏览器）](/verifik-zh/resources/supported-events)
- [核心平台 (/v2/webhooks)](/verifik-zh/resources/webhooks)
- [机器可读 JSON 目录](/webhooks-events-catalog.json)
