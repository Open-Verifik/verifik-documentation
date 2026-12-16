# onboarding_app_registration_completed — App Registration Completed

> Canonical docs: https://docs.verifik.co/verifik-zh/resources/webhooks/events/onboarding-app-registration-completed/
Terminal success event emitted when SmartEnroll completeness checks pass (via `sync` `end` or staff `adminOverride`) and status becomes `COMPLETED`.

## 触发原因与时机

- Emitted when `PUT /v2/app-registrations/:id/sync` (`step: "end"`) verifies all required steps (OTP, document, official source lookup, liveness, face comparison) passed without unresolved blockers.
- Also emitted when an operator approves a blocked registration via `adminOverride` to `COMPLETED`.
- Includes `zelfKey` HumanID metadata when HumanID zero-knowledge face proofs are enabled on the ProjectFlow.

### 边界情况与运维说明

- Triggers ephemeral data-retention purge on projects configured in `ephemeral` retention mode.
- Can fire after an earlier `onboarding_app_registration_needs_manual_verification` once ops resolve all blockers and re-sync or apply `adminOverride`.

## 事件生命周期

**典型前置事件：**

- [`onboarding_face_verification_compare`](/verifik-zh/resources/webhooks/events/onboarding-face-verification-compare) — Face Verification Compare Finished
- [`onboarding_biometric_validation_validated`](/verifik-zh/resources/webhooks/events/onboarding-biometric-validation-validated) — Biometric Liveness Validated
- [`onboarding_app_registration_needs_manual_verification`](/verifik-zh/resources/webhooks/events/onboarding-app-registration-needs-manual-verification) — App Registration Needs Manual Verification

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
| 终态事件 | 是 |
| 临时数据清理 | 是（请立即持久化所需的 PII 数据） |
| 脱敏字段 | `otp`, `encryptedOcr`, `prompt` |
| 匹配的 `events` 订阅模式 | `onboarding_app_registration_completed`, `onboarding_*`, `*` |

## 示例 HTTP 请求头

```http
Content-Type: application/json
User-Agent: Verifik-Webhooks/2.0
X-Verifik-Event: onboarding_app_registration_completed
X-Verifik-Event-Id: evt_6b21d698eccfdc6b1f54cb7f
X-Verifik-Timestamp: 1797445800
X-Verifik-Attempt: 1
X-Verifik-Signature: t=1797445800,v1=9f86d081884c7d659a2feaa0c55ad015a3bf4f1b2b0b822cd15d6c15b0f00a08
```

## 示例 JSON 载荷

```json
{
  "type": "onboarding_app_registration_completed",
  "object": {
    "_id": "6b21d698eccfdc6b1f54cb7f",
    "status": "COMPLETED",
    "project": "6af1feefe1a9fe457c28a0d9",
    "projectFlow": "6af1feefe1a9fe457c28a0da",
    "email": "camila.vargas@example.com",
    "phone": "+573001234567",
    "documentValidation": "6b21d698eccfdc6b1f54cb82",
    "biometricValidation": "6b21d698eccfdc6b1f54cb84",
    "informationValidation": "6b21d698eccfdc6b1f54cb85",
    "person": "6b21d698eccfdc6b1f54cb86",
    "zelfKey": {
      "enabled": true,
      "mode": "human_id",
      "outputFormat": "qr_code"
    },
    "createdAt": "2026-12-16T18:30:00.000Z",
    "updatedAt": "2026-12-16T18:30:00.000Z"
  }
}
```

## 字段参考

| 字段路径 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| `type` | `string` | 是 | Exact event type string (`onboarding_app_registration_completed`). |
| `object._id` | `string` | 是 | `AppRegistration` ObjectId. |
| `object.status` | `string` | 是 | Always `"COMPLETED"`. |
| `object.documentValidation` | `string` | 否 | Completed `DocumentValidation` ObjectId. |
| `object.biometricValidation` | `string` | 否 | Completed `BiometricValidation` ObjectId. |
| `object.person` | `string` | 否 | Linked `Person` ObjectId when biometric enrollment created or matched a person. |
| `object.zelfKey` | `object` | 否 | HumanID zero-knowledge proof configuration/metadata when HumanID is enabled. |

## 推荐后端处理动作

1. Verify `X-Verifik-Signature` and deduplicate on `X-Verifik-Event-Id` before provisioning the user's verified account.
2. If ephemeral Data Retention is enabled on your project, persist all required KYC attributes immediately — Verifik purges PII/biometric files after terminal webhook dispatch.
3. Optionally hydrate full nested document/biometric artifacts via `GET /v2/app-registrations/:id` before the retention window closes.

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

  if (type === 'onboarding_app_registration_completed') {
    console.log('Handled onboarding_app_registration_completed:', object?._id || object?.alertId);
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
  if (type === 'onboarding_app_registration_completed') {
    console.log('onboarding_app_registration_completed', req.headers.get('x-verifik-event-id'), object?._id || object?.alertId);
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
    if payload.get("type") == "onboarding_app_registration_completed":
        obj = payload.get("object", {})
        print("Handled onboarding_app_registration_completed:", obj.get("_id") or obj.get("alertId"))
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

> **AI 智能体 / MCP**：可通过 `verifik_describe_webhook_event(eventType="onboarding_app_registration_completed")` 免费查看此事件契约，并通过 `verifik_test_webhook` 发送实时签名测试探测。

## 相关资源

- [支持的事件（交互式浏览器）](/verifik-zh/resources/supported-events)
- [核心平台 (/v2/webhooks)](/verifik-zh/resources/webhooks)
- [机器可读 JSON 目录](/webhooks-events-catalog.json)
