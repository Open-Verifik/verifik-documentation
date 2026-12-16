# auth.login.succeeded — SmartAccess: Login Succeeded

> Canonical docs: https://docs.verifik.co/verifik-zh/resources/webhooks/events/auth-login-succeeded/
Fired whenever an end user completes SmartAccess authentication and a server-side `AuthSession` + access JWT are issued.

## 触发原因与时机

- Triggered after Email OTP, Phone OTP, Magic Link, Passkey, Face Liveness, or HumanID authentication succeeds.

### 边界情况与运维说明

- If `data.mfaPending` is `true`, the user still needs to complete their second factor before full AAL2 access.

## 事件生命周期

**可能的后续事件：**

- [`auth.new_device`](/verifik-zh/resources/webhooks/events/auth-new-device) — SmartAccess: Login From New Device
- [`auth.step_up_completed`](/verifik-zh/resources/webhooks/events/auth-step-up-completed) — SmartAccess: Step-Up Challenge Completed
- [`auth.session.revoked`](/verifik-zh/resources/webhooks/events/auth-session-revoked) — SmartAccess: Session Revoked

## 投递、签名与重试契约

| 属性 | 规范 |
| --- | --- |
| 通道 | [SmartAccess 认证 (/v3/auth/webhooks)](/verifik-zh/access/users-sessions-webhooks) |
| 业务域 | SmartAccess 认证与会话 |
| HTTP 方法与信封结构 | `POST` · `{ id, type, created, projectId, projectFlowId, data }` |
| 流程前缀 | 否（产品级精确事件名） |
| 签名校验 | HMAC-SHA256 via X-Verifik-Signature: t=&lt;unix&gt;,v1=&lt;hex&gt; over `<timestamp>.<rawBody>` using the ProjectFlow whsec_ signing secret (300s replay tolerance). |
| 幂等键 | `X-Verifik-Delivery` |
| 重试策略 | Managed async delivery with 5000 ms timeout, SSRF protection, and delivery audit logs recorded in WebhookEvents. |
| 默认超时 | `5000 ms` |
| 终态事件 | 否 |
| 临时数据清理 | 否 |
| 脱敏字段 | `otp`, `secret` |
| 匹配的 `events` 订阅模式 | `auth.login.succeeded` |

## 示例 HTTP 请求头

```http
Content-Type: application/json
X-Verifik-Event: auth.login.succeeded
X-Verifik-Delivery: evt_4f9b0c2e8a1d7c6b5e4a3f21
X-Verifik-Timestamp: 1797445800
X-Verifik-Signature: t=1797445800,v1=4c92a7b1e3d80f6c5a2b4e7d9f1a3c5e7b9d1f3a5c7e9b1d3f5a7c9e1b3d5f7a
```

## 示例 JSON 载荷

```json
{
  "id": "evt_4f9b0c2e8a1d7c6b5e4a3f21",
  "type": "auth.login.succeeded",
  "created": 1797445800,
  "projectId": "6af1feefe1a9fe457c28a0d9",
  "projectFlowId": "6af1feefe1a9fe457c28a0da",
  "data": {
    "authUserId": "6b21d698eccfdc6b1f54cb96",
    "sessionId": "6b21d698eccfdc6b1f54cb97",
    "email": "camila.vargas@example.com",
    "method": "passkey",
    "amr": [
      "hwk",
      "uv"
    ],
    "acr": "aal2",
    "mfaPending": false
  }
}
```

## 字段参考

| 字段路径 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| `id` | `string` | 是 | Unique delivery event ID (`evt_...`), matching `X-Verifik-Delivery`. |
| `type` | `string` | 是 | Always `"auth.login.succeeded"`. |
| `created` | `number` | 是 | Unix epoch timestamp (seconds) when the event was created. |
| `projectId` | `string` | 是 | Verifik Project ObjectId owning this SmartAccess tenant. |
| `projectFlowId` | `string` | 是 | SmartAccess login ProjectFlow ObjectId. |
| `data.authUserId` | `string` | 是 | Unified `AuthUser` ObjectId in SmartAccess. |
| `data.sessionId` | `string` | 是 | Newly issued server-side `AuthSession` ObjectId. |
| `data.method` | `string` | 是 | Primary login method (`emailOtp`, `phoneOtp`, `magicLink`, `passkey`, `faceLiveness`, `humanId`). |
| `data.amr` | `string[]` | 否 | RFC 8176 Authentication Methods References. |
| `data.acr` | `string` | 否 | Authentication Context Class Reference (`aal1` or `aal2`). |

## 推荐后端处理动作

1. Verify `X-Verifik-Signature` over `${timestamp}.${rawBody}`, deduplicate with `X-Verifik-Delivery`, and sync last-login audit records.

## 接收端实现示例

#### Node.js (Express)

```javascript
import crypto from 'node:crypto';
import express from 'express';

const app = express();
const SECRET = process.env.VERIFIK_SMARTACCESS_WEBHOOK_SECRET;
const seen = new Set(); // 生产环境请使用 Redis 或数据库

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
  if (evt.type === 'auth.login.succeeded') {
    console.log('Handled auth.login.succeeded:', evt.id, evt.data);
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
  if (evt.type === 'auth.login.succeeded') {
    console.log('auth.login.succeeded', evt.id, evt.data);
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
    if evt.get("type") == "auth.login.succeeded":
        print("Handled auth.login.succeeded:", evt.get("id"), evt.get("data"))
    return {"received": True}
```

## 测试此事件

使用 `POST https://api.verifik.co/v3/auth/webhooks/:projectFlowId/test` 发送一条已签名的测试投递：

```bash
curl -X POST "https://api.verifik.co/v3/auth/webhooks/<PROJECT_FLOW_ID>/test" \
  -H "Authorization: Bearer $VERIFIK_API_TOKEN" \
  -H "Content-Type: application/json"
```

> **AI 智能体 / MCP**：可通过 `verifik_describe_webhook_event(eventType="auth.login.succeeded")` 免费查看此事件契约，并通过 `verifik_test_webhook` 发送实时签名测试探测。

## 相关资源

- [支持的事件（交互式浏览器）](/verifik-zh/resources/supported-events)
- [SmartAccess 认证 (/v3/auth/webhooks)](/verifik-zh/access/users-sessions-webhooks)
- [机器可读 JSON 目录](/webhooks-events-catalog.json)
