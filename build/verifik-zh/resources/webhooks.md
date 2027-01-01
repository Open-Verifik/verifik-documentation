# Webhooks 概览

> Verifik 三大 Webhook 通道完整指南：实时事件载荷、HMAC-SHA256 签名校验、零停机密钥轮换、指数退避重试与幂等性保障。
> Canonical docs: https://docs.verifik.co/verifik-zh/resources/webhooks/

> **INFO: 实时事件回调**
Webhook 让 Verifik 在异步流程发生状态变更时立即向您的后端推送实时 HTTP `POST` 回调，从而在 **SmartEnroll (KYC 与 HumanID)**、**Document Liveness**、**SmartScan**、**SmartFleet**、**SmartBatch / SmartReports**、**SmartAccess Auth** 和 **Reports B2C** 中彻底省去轮询。

---

## 三通道 Webhook 架构

Verifik 针对不同产品线运行三条专用 Webhook 通道。请根据您集成的产品选择对应通道：

| 通道 | 管理 API | 覆盖产品 | 载荷信封 | 签名请求头 | 重试策略 |
| --- | --- | --- | --- | --- | --- |
| **1. 核心平台 Webhooks** | `/v2/webhooks` 与 `/v2/webhook-events` | **SmartEnroll**、**SmartScan**、**Document Liveness**、**SmartFleet**、**SmartBatch / SmartReports**、**SmartSign** | `{ "type": "<event>", "object": { ... } }` | `X-Verifik-Signature: t=<unix>,v1=<hex>`（轮换期间 24 小时双 `v1` 签名；旧 Webhook 在轮换前不签名） | **6 次重试**：`1m`、`5m`、`15m`、`1h`、`4h`、`12h`（±10% 抖动；`410 Gone` 停止重试） |
| **2. SmartAccess 认证 Webhooks** | `/v3/auth/webhooks` | **SmartAccess** 身份与会话生命周期（13 个 `auth.*` 事件） | `{ "id", "type", "created", "data" }` | `X-Verifik-Signature: t=<unix>,v1=<hex>` | 托管异步投递并支持死信排查（[SmartAccess Webhooks](/verifik-zh/access/users-sessions-webhooks)） |
| **3. Reports B2C Webhooks** | `/v3/reports-b2c/webhooks` | **Reports B2C** 订单、预付套餐购买、PDF 导出与分享链接 | `{ "webhook_type", "status", "order_id" / "pack_order_id", "data" }` | `X-Signature-V2`（规范化 JSON 的 HMAC-SHA256）+ `X-Signature-V2-Previous`（24 小时宽限期） | **最多 3 次尝试**：首次 + `15s`、`60s`（[Reports B2C Webhooks](/verifik-zh/resources/reports-b2c-webhooks)） |

---

## 核心平台 Webhooks (`/v2/webhooks`)

### 载荷信封结构

每条核心平台 Webhook 均通过 HTTP `POST` 发送（`Content-Type: application/json`），采用扁平的双字段 JSON 信封：

```json
{
  "type": "onboarding_app_registration_completed",
  "object": {
    "_id": "674f9e2b1d8c3a001f4b9012",
    "status": "COMPLETED",
    "project": "66df24f4c80823e06a348010",
    "projectFlow": "66df24f4c80823e06a348019",
    "email": "user@example.com",
    "phone": "+573001234567",
    "zelfKey": {
      "enabled": true,
      "mode": "human_id",
      "outputFormat": "qr_code"
    },
    "createdAt": "2026-10-30T22:24:10.000Z",
    "updatedAt": "2026-10-30T22:25:00.000Z"
  }
}
```

- **`type`** — 完整事件名称。对于绑定 ProjectFlow 的事件（SmartEnroll / SmartAccess 登录），`type` 带有 `${projectFlow.type}_` 前缀（例如 `onboarding_app_registration_completed`、`onboarding_document_liveness_failed`）。产品级事件使用对应产品前缀（例如 `document_liveness_completed`、`fleet_alert_soat_expiring`、`smart_batch_batch_completed`）。
- **`object`** — 主实体快照（`appRegistration`、`documentValidation`、`documentLiveness`、`emailValidation`、`phoneValidation`、`biometricValidation`、`fleetAlert`、`batch` 等）。敏感 OTP 验证码会在发送前自动剔除。

完整目录请查看 [支持的事件](/verifik-zh/resources/supported-events)。

### 标准投递请求头

每次核心平台投递均包含以下 HTTP 请求头：

| 请求头 | 说明 |
| --- | --- |
| `User-Agent` | `Verifik-Webhooks/2.0` |
| `X-Verifik-Event` | 精确的事件 `type` 字符串（与 `payload.type` 一致） |
| `X-Verifik-Event-Id` | 在所有重试中保持不变的唯一事件 ID — 请将其用作**幂等键** |
| `X-Verifik-Timestamp` | Verifik 签名并派发本次尝试时的 Unix 时间戳（秒） |
| `X-Verifik-Attempt` | 从 1 开始的尝试计数（首次投递为 `1`，重试为 `2`–`7`） |
| `X-Verifik-Signature` | 格式为 `t=<unix>,v1=<hex>` 的 HMAC-SHA256 签名（24 小时轮换窗口期间同时携带新旧两个 `v1`） |

> **TIP: 现有 Webhook 的向后兼容性**
通过 `POST /v2/webhooks` 新建的 Webhook 会自动生成 `whsec_...` 签名密钥（创建响应中**仅返回一次**），并使用 `X-Verifik-Signature` 签名所有出站请求。在签名功能上线前创建的旧版 Webhook 会继续携带标准 `X-Verifik-*` 元数据头（未签名）投递，直到您调用 [`POST /v2/webhooks/:id/rotate-secret`](/verifik-zh/resources/rotate-webhook-secret) 零停机开启 HMAC 签名。

### 事件订阅过滤 (`events`)

默认情况下（`events: []`），Webhook 会接收其关联 ProjectFlow 或产品范围内的全部事件。您可以在创建或更新时传入 `events` 数组缩小订阅范围：

- **精确事件名**：`["onboarding_app_registration_completed", "onboarding_document_liveness_failed", "document_liveness_failed"]`
- **前缀通配符**：`["onboarding_*", "document_liveness_*", "fleet_*", "smart_batch_*"]`
- **全部事件**：`[]` 或 `["*"]`

> **NOTE: 独立证件活体检测事件**
由独立 `POST /v2/document-liveness` 或 SmartScan 重跑触发的产品级证件活体检测事件（`document_liveness_completed` 与 `document_liveness_failed`）会发送给显式订阅了 `document_liveness_*`、`document_liveness_completed` 或 `document_liveness_failed` 的启用状态 Webhook。SmartEnroll 第 2 步活体失败事件（`onboarding_document_liveness_failed`）始终发送给关联 ProjectFlow 的 Webhook。

---

## 签名校验与幂等性

Verifik 使用 **HMAC-SHA256** 对加上时间戳前缀的原始 UTF-8 请求体计算 `X-Verifik-Signature`：

```text
signed_payload = "<timestamp>.<raw_request_body>"
expected_hex   = HMAC-SHA256(signing_secret, signed_payload)
```

安全校验核心平台 Webhook 的标准步骤：

1. 在任何 JSON 解析器修改空白或键顺序之前，先读取**精确的原始请求体（raw body）字节**。
2. 从 `X-Verifik-Signature` 中解析 `t=<timestamp>` 以及**全部** `v1=<hex>` 签名（24 小时密钥轮换期间可能存在两个 `v1`）。
3. 若 `t` 与当前 Unix 时间相差超过 **300 秒**（5 分钟），请拒绝请求以防重放攻击。
4. 计算 `HMAC-SHA256(secret, "<timestamp>.<rawBody>")`，并使用**常量时间比较**逐一比对每个 `v1` 签名。
5. 在数据库或缓存中基于 `X-Verifik-Event-Id` 去重，确保重试投递最多只处理一次。

#### Node.js (Express)

```javascript
const express = require('express');
const crypto = require('crypto');

const app = express();
const WEBHOOK_SECRET = process.env.VERIFIK_WEBHOOK_SECRET; // whsec_...
const processedEventIds = new Set();

function verifyVerifikSignature(rawBody, signatureHeader, secret, toleranceSec = 300) {
  if (!signatureHeader || !secret) return false;

  let timestamp = null;
  const signatures = [];
  for (const part of signatureHeader.split(',')) {
    const [key, value] = part.trim().split('=');
    if (key === 't') timestamp = Number(value);
    if (key === 'v1' && value) signatures.push(value);
  }

  if (!Number.isFinite(timestamp) || signatures.length === 0) return false;
  if (Math.abs(Math.floor(Date.now() / 1000) - timestamp) > toleranceSec) return false;

  const expected = crypto
    .createHmac('sha256', secret)
    .update(`${timestamp}.${rawBody}`, 'utf8')
    .digest('hex');

  const expectedBuf = Buffer.from(expected, 'utf8');
  return signatures.some((sig) => {
    const sigBuf = Buffer.from(sig, 'utf8');
    return sigBuf.length === expectedBuf.length && crypto.timingSafeEqual(sigBuf, expectedBuf);
  });
}

app.post(
  '/webhooks/verifik',
  express.raw({ type: 'application/json' }),
  async (req, res) => {
    const rawBody = req.body.toString('utf8');
    const sigHeader = req.headers['x-verifik-signature'];
    const eventId = req.headers['x-verifik-event-id'];

    if (!verifyVerifikSignature(rawBody, sigHeader, WEBHOOK_SECRET)) {
      return res.status(401).json({ error: 'Invalid webhook signature' });
    }

    if (eventId && processedEventIds.has(eventId)) {
      return res.status(200).json({ received: true, duplicate: true });
    }
    if (eventId) processedEventIds.add(eventId);

    const { type, object } = JSON.parse(rawBody);
    res.status(200).json({ received: true });

    console.log('Verified Verifik event:', { eventId, type, id: object?._id });
  }
);

app.listen(3000, () => console.log('Webhook listener running on port 3000'));
```

#### Next.js (App Router)

```typescript
import crypto from 'node:crypto';
import { NextRequest, NextResponse } from 'next/server';

const WEBHOOK_SECRET = process.env.VERIFIK_WEBHOOK_SECRET ?? '';

function verifySignature(rawBody: string, header: string | null, secret: string): boolean {
  if (!header || !secret) return false;
  let timestamp = NaN;
  const v1List: string[] = [];

  for (const segment of header.split(',')) {
    const [k, v] = segment.trim().split('=');
    if (k === 't') timestamp = Number(v);
    if (k === 'v1' && v) v1List.push(v);
  }

  if (!Number.isFinite(timestamp) || v1List.length === 0) return false;
  if (Math.abs(Math.floor(Date.now() / 1000) - timestamp) > 300) return false;

  const expected = crypto
    .createHmac('sha256', secret)
    .update(`${timestamp}.${rawBody}`, 'utf8')
    .digest('hex');

  const expectedBuf = Buffer.from(expected, 'utf8');
  return v1List.some((candidate) => {
    const buf = Buffer.from(candidate, 'utf8');
    return buf.length === expectedBuf.length && crypto.timingSafeEqual(buf, expectedBuf);
  });
}

export async function POST(req: NextRequest) {
  const rawBody = await req.text();
  const sigHeader = req.headers.get('x-verifik-signature');
  const eventId = req.headers.get('x-verifik-event-id');

  if (!verifySignature(rawBody, sigHeader, WEBHOOK_SECRET)) {
    return NextResponse.json({ error: 'Invalid signature' }, { status: 401 });
  }

  const { type, object } = JSON.parse(rawBody);
  console.log('Verifik webhook:', { eventId, type, entityId: object?._id });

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
from fastapi import FastAPI, HTTPException, Request, status

app = FastAPI()
WEBHOOK_SECRET = os.environ.get("VERIFIK_WEBHOOK_SECRET", "")
PROCESSED_EVENTS: set[str] = set()

def verify_verifik_signature(raw_body: bytes, header: str | None, secret: str, tolerance_sec: int = 300) -> bool:
    if not header or not secret:
        return False

    timestamp = None
    signatures: list[str] = []
    for part in header.split(","):
        if "=" not in part:
            continue
        key, val = part.strip().split("=", 1)
        if key == "t" and val.isdigit():
            timestamp = int(val)
        elif key == "v1" and val:
            signatures.append(val)

    if timestamp is None or not signatures:
        return False
    if abs(int(time.time()) - timestamp) > tolerance_sec:
        return False

    signed_payload = f"{timestamp}.".encode("utf-8") + raw_body
    expected = hmac.new(secret.encode("utf-8"), signed_payload, hashlib.sha256).hexdigest()
    return any(hmac.compare_digest(expected, sig) for sig in signatures)

@app.post("/webhooks/verifik")
async def handle_verifik_webhook(request: Request):
    raw_body = await request.body()
    sig_header = request.headers.get("x-verifik-signature")
    event_id = request.headers.get("x-verifik-event-id")

    if not verify_verifik_signature(raw_body, sig_header, WEBHOOK_SECRET):
        raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="Invalid signature")

    if event_id and event_id in PROCESSED_EVENTS:
        return {"received": True, "duplicate": True}
    if event_id:
        PROCESSED_EVENTS.add(event_id)

    payload = json.loads(raw_body.decode("utf-8"))
    event_type = payload.get("type")
    entity = payload.get("object", {})
    print(f"Verified event {event_id}: {event_type} ({entity.get('_id')})")

    return {"received": True}
```

#### Go (net/http)

```go
package main

import (
	"crypto/hmac"
	"crypto/sha256"
	"encoding/hex"
	"encoding/json"
	"io"
	"log"
	"math"
	"net/http"
	"os"
	"strconv"
	"strings"
	"sync"
	"time"
)

var (
	webhookSecret = os.Getenv("VERIFIK_WEBHOOK_SECRET")
	seenEvents    sync.Map
)

func verifySignature(rawBody []byte, header, secret string) bool {
	if header == "" || secret == "" {
		return false
	}
	var ts int64
	var sigs []string
	for _, part := range strings.Split(header, ",") {
		kv := strings.SplitN(strings.TrimSpace(part), "=", 2)
		if len(kv) != 2 {
			continue
		}
		if kv[0] == "t" {
			ts, _ = strconv.ParseInt(kv[1], 10, 64)
		} else if kv[0] == "v1" && kv[1] != "" {
			sigs = append(sigs, kv[1])
		}
	}
	if ts == 0 || len(sigs) == 0 {
		return false
	}
	if math.Abs(float64(time.Now().Unix()-ts)) > 300 {
		return false
	}

	mac := hmac.New(sha256.New, []byte(secret))
	mac.Write([]byte(strconv.FormatInt(ts, 10) + "."))
	mac.Write(rawBody)
	expected := hex.EncodeToString(mac.Sum(nil))

	for _, sig := range sigs {
		if hmac.Equal([]byte(expected), []byte(sig)) {
			return true
		}
	}
	return false
}

func webhookHandler(w http.ResponseWriter, r *http.Request) {
	rawBody, err := io.ReadAll(r.Body)
	if err != nil {
		http.Error(w, "failed to read body", http.StatusBadRequest)
		return
	}

	if !verifySignature(rawBody, r.Header.Get("X-Verifik-Signature"), webhookSecret) {
		http.Error(w, "invalid signature", http.StatusUnauthorized)
		return
	}

	eventID := r.Header.Get("X-Verifik-Event-Id")
	if eventID != "" {
		if _, loaded := seenEvents.LoadOrStore(eventID, true); loaded {
			w.WriteHeader(http.StatusOK)
			_, _ = w.Write([]byte(`{"received":true,"duplicate":true}`))
			return
		}
	}

	var envelope struct {
		Type   string         `json:"type"`
		Object map[string]any `json:"object"`
	}
	if err := json.Unmarshal(rawBody, &envelope); err != nil {
		http.Error(w, "invalid json", http.StatusBadRequest)
		return
	}

	log.Printf("Verified Verifik event %s: %s", eventID, envelope.Type)
	w.Header().Set("Content-Type", "application/json")
	w.WriteHeader(http.StatusOK)
	_, _ = w.Write([]byte(`{"received":true}`))
}

func main() {
	http.HandleFunc("/webhooks/verifik", webhookHandler)
	log.Fatal(http.ListenAndServe(":3000", nil))
}
```

---

## 投递保障、重试与安全

### 非阻塞派发与超时
核心平台 Webhook 异步派发，客户接收端响应缓慢或不可达不会给终端用户的 SmartEnroll 或核验请求带来任何延迟。每个 Webhook 支持配置 `timeoutMs`（默认 **`10000` ms**，允许范围 `2000`–`15000` ms）。任意 HTTP `2xx` 响应均视为成功投递。

### 指数退避重试计划
如果您的服务器返回非 `2xx` 状态码、超时或发生网络错误，Verifik 将附带 ±10% 抖动自动安排最多 **6 次重试**：

| 重试次数 | 距上次失败的延迟 |
| --- | --- |
| 第 1 次重试 (`X-Verifik-Attempt: 2`) | **1 分钟** |
| 第 2 次重试 (`X-Verifik-Attempt: 3`) | **5 分钟** |
| 第 3 次重试 (`X-Verifik-Attempt: 4`) | **15 分钟** |
| 第 4 次重试 (`X-Verifik-Attempt: 5`) | **1 小时** |
| 第 5 次重试 (`X-Verifik-Attempt: 6`) | **4 小时** |
| 第 6 次重试 (`X-Verifik-Attempt: 7`) | **12 小时** |

- **`410 Gone` 或 SSRF 拦截不重试**：返回 HTTP `410 Gone` 会永久终止该条投递的重试。
- **支持 `Retry-After`**：遇到 HTTP `429` 或 `503` 时，Verifik 会遵循数值型 `Retry-After` 响应头（限制在 `60` 至 `3600` 秒之间）。
- **手动重发**：可随时通过 [`PUT /v2/webhook-events/:id/resend`](/verifik-zh/resources/webhook-events) 查看并重发历史事件。

### SSRF 防护与强制 HTTPS
- 生产环境 Webhook URL 必须使用带有有效 TLS 证书的 **`https://`**。
- 私有 IP 网段、回环地址（`localhost`、`127.0.0.1`、`::1`）、云元数据 IP（`169.254.169.254`）以及内部主机名会在建立任何出站连接前被 Verifik 的 SSRF 校验器拦截。

### 临时数据保留与终态事件
当 SmartEnroll 项目启用**数据保留（`ephemeral` 模式）**时，Verifik 会在按保留窗口清理 PII 与生物特征数据**之前**投递终态 Webhook 事件（`onboarding_app_registration_completed`、`onboarding_app_registration_failed` 或 `onboarding_app_registration_completed_without_kyc`）。请在收到终态事件时立即持久化所需字段。详见 [数据保留](/verifik-zh/smartenroll/data-retention)。

---

## 相关资源

- [Webhook 集成指南](/verifik-zh/resources/webhook-integration) — 使用 Express `express.raw()` HMAC 校验与 `POST /v2/webhooks/test` 本地搭建
- [支持的事件](/verifik-zh/resources/supported-events) — 核心平台事件后缀与完整 `type` 名称目录
- [Smart Enroll (KYC) Webhooks](/verifik-zh/resources/smart-enroll-kyc-webhooks) — 注册流程时间线、第 2 步证件活体检测、HumanID (`zelfKey`) 与人工复核
- [SmartFleet Webhooks](/verifik-zh/resources/smart-fleet-webhooks) — 车辆监控 `fleet_alert_*` 事件
- [SmartReports Webhooks](/verifik-zh/resources/smart-reports-webhooks) — `smart_batch_*` 报告与批次生命周期事件
- [Reports B2C Webhooks](/verifik-zh/resources/reports-b2c-webhooks) — `/v3/reports-b2c/webhooks` 规范化 JSON 签名与订单事件
- [SmartAccess 认证 Webhooks](/verifik-zh/access/users-sessions-webhooks) — `/v3/auth/webhooks`（`auth.*` 事件）
- [Webhook 对象](/verifik-zh/resources/the-webhook-object) · [创建 Webhook](/verifik-zh/resources/create-a-webhook) · [测试 Webhook](/verifik-zh/resources/test-a-webhook) · [轮换 Webhook 密钥](/verifik-zh/resources/rotate-webhook-secret) · [Webhook 事件与重发](/verifik-zh/resources/webhook-events)
