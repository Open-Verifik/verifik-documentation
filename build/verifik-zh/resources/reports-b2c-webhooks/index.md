# Reports B2C Webhooks (`/v3/reports-b2c/webhooks`)

> /v3/reports-b2c/webhooks 参考文档 — 订单与套餐生命周期事件、规范化 JSON HMAC-SHA256 签名校验、双密钥轮换与投递日志。
> Canonical docs: https://docs.verifik.co/verifik-zh/resources/reports-b2c-webhooks/

Reports B2C 为分销商和商城集成提供专用 Webhook 通道，涵盖报告订单、预付套餐购买、PDF 导出和分享链接事件。

---

## 管理端点

所有端点均需要有效的 Verifik `Authorization: Bearer <token>` 请求头。

| 方法 | 端点 | 说明 |
| --- | --- | --- |
| `GET` | `/v3/reports-b2c/webhooks` | 列出已配置的 Reports B2C Webhooks |
| `POST` | `/v3/reports-b2c/webhooks` | 创建 Webhook（仅一次返回以 `whsec_` 开头的 `secret`） |
| `PATCH` | `/v3/reports-b2c/webhooks/:id` | 更新 `url`、`events`、`isActive` 或 `description` |
| `DELETE` | `/v3/reports-b2c/webhooks/:id` | 删除 Webhook |
| `POST` | `/v3/reports-b2c/webhooks/:id/rotate-secret` | 轮换签名密钥并提供 24 小时双密钥宽限期 |
| `POST` | `/v3/reports-b2c/webhooks/:id/test` | 发送一条已签名的 `webhook.test` 投递以验证您的端点 |
| `GET` | `/v3/reports-b2c/webhooks/:id/deliveries` | 查看最近的投递尝试与 HTTP 响应 |

---

## 可订阅事件

传入 `"events": ["*"]`（默认）可接收全部生命周期事件，也可仅订阅指定子集。点击任意一行查看精确的规范化 JSON 信封、请求头、字段及校验代码示例：

| 事件类型 | 触发时机 | 参考 (.md) |
| --- | --- | --- |
| `order.created` | Fired when a new Reports B2C report order is created via storefront checkout or reseller API. | [order.created](https://docs.verifik.co/verifik-zh/resources/webhooks/events/reports-b2c-order-created.md) |
| `order.paid` | Fired when payment (or prepaid pack credit redemption) succeeds for a Reports B2C order. | [order.paid](https://docs.verifik.co/verifik-zh/resources/webhooks/events/reports-b2c-order-paid.md) |
| `order.running` | Fired when Verifik begins querying official sources for the modules included in a paid Reports B2C order. | [order.running](https://docs.verifik.co/verifik-zh/resources/webhooks/events/reports-b2c-order-running.md) |
| `order.completed` | Terminal success event emitted when all report modules in a Reports B2C order finish cleanly. | [order.completed](https://docs.verifik.co/verifik-zh/resources/webhooks/events/reports-b2c-order-completed.md) |
| `order.partial` | Fired when a report finishes with most modules succeeded but one or more secondary official sources were temporarily unavailable. | [order.partial](https://docs.verifik.co/verifik-zh/resources/webhooks/events/reports-b2c-order-partial.md) |
| `order.updated` | Fired when an existing Reports B2C order's metadata, refreshed module data, or delivery state is updated. | [order.updated](https://docs.verifik.co/verifik-zh/resources/webhooks/events/reports-b2c-order-updated.md) |
| `order.failed` | Terminal failure event emitted when report generation fails across required official sources. | [order.failed](https://docs.verifik.co/verifik-zh/resources/webhooks/events/reports-b2c-order-failed.md) |
| `order.refunded` | Terminal event emitted when a Reports B2C order payment is refunded or its redeemed pack credit is reversed. | [order.refunded](https://docs.verifik.co/verifik-zh/resources/webhooks/events/reports-b2c-order-refunded.md) |
| `order.expired` | Terminal event emitted when an unpaid or abandoned Reports B2C order expires before completion. | [order.expired](https://docs.verifik.co/verifik-zh/resources/webhooks/events/reports-b2c-order-expired.md) |
| `order.pdf_exported` | Fired when the downloadable PDF file for a completed Reports B2C order finishes generating. | [order.pdf_exported](https://docs.verifik.co/verifik-zh/resources/webhooks/events/reports-b2c-order-pdf-exported.md) |
| `order.share_link_created` | Fired when a tokenized public/shareable link is created for a Reports B2C order. | [order.share_link_created](https://docs.verifik.co/verifik-zh/resources/webhooks/events/reports-b2c-order-share-link-created.md) |
| `order.share_link_revoked` | Fired when a previously issued tokenized share link for a Reports B2C order is revoked. | [order.share_link_revoked](https://docs.verifik.co/verifik-zh/resources/webhooks/events/reports-b2c-order-share-link-revoked.md) |
| `pack_order.paid` | Fired when a prepaid report pack purchase succeeds and report credits are granted to the customer. | [pack_order.paid](https://docs.verifik.co/verifik-zh/resources/webhooks/events/reports-b2c-pack-order-paid.md) |
| `pack_order.expired` | Fired when an unpaid prepaid report pack checkout expires before payment settlement. | [pack_order.expired](https://docs.verifik.co/verifik-zh/resources/webhooks/events/reports-b2c-pack-order-expired.md) |
| `webhook.test` | Synthetic signed test delivery emitted by `POST /v3/reports-b2c/webhooks/:id/test` to verify connectivity and canonical JSON HMAC-SHA256 verification. | [webhook.test](https://docs.verifik.co/verifik-zh/resources/webhooks/events/reports-b2c-webhook-test.md) |

---

## 签名校验（规范化 JSON HMAC-SHA256）

每次 Reports B2C Webhook 投递均包含以下请求头：

| 请求头 | 说明 |
| --- | --- |
| `User-Agent` | `Verifik-Reports-Webhooks/3.0` |
| `X-Timestamp` | Unix 时间戳（秒）— 请校验 **300 秒**防重放窗口 |
| `X-Signature-V2` | **推荐：** `HMAC-SHA256(secret, canonicalJson(payload))` — 键按字母递归排序的紧凑 UTF-8 JSON |
| `X-Signature-V2-Previous` | 24 小时密钥轮换期间提供；`HMAC-SHA256(previousSecret, canonicalJson(payload))` |
| `X-Signature-Simple` | `HMAC-SHA256(secret, "${timestamp}:${entityId}:${status}:${webhookType}")` |
| `X-Signature` | `HMAC-SHA256(secret, rawBodyUtf8)` |

### 投递与重试策略
- **超时**：每次尝试 `5000` ms。
- **尝试次数**：总计最多 **3 次**（首次投递 + `15s`、`60s` 后重试）。
- **安全**：生产环境端点必须使用 HTTPS 并通过 SSRF 校验。

#### Node.js (Canonical JSON)

```javascript
const crypto = require('crypto');

function canonicalJson(value) {
  if (Array.isArray(value)) {
    return `[${value.map((v) => (v === undefined ? 'null' : canonicalJson(v))).join(',')}]`;
  }
  if (value && typeof value === 'object') {
    const keys = Object.keys(value)
      .filter((k) => value[k] !== undefined)
      .sort();
    return `{${keys.map((k) => `${JSON.stringify(k)}:${canonicalJson(value[k])}`).join(',')}}`;
  }
  return JSON.stringify(value ?? null);
}

function verifyReportsB2cWebhook(payload, headers, secret) {
  const ts = Number(headers['x-timestamp']);
  if (!Number.isFinite(ts) || Math.abs(Math.floor(Date.now() / 1000) - ts) > 300) {
    return false;
  }
  const expected = crypto
    .createHmac('sha256', secret)
    .update(canonicalJson(payload), 'utf8')
    .digest('hex');

  const candidates = [headers['x-signature-v2'], headers['x-signature-v2-previous']].filter(Boolean);
  return candidates.some((sig) => {
    const a = Buffer.from(expected, 'utf8');
    const b = Buffer.from(String(sig).trim().toLowerCase(), 'utf8');
    return a.length === b.length && crypto.timingSafeEqual(a, b);
  });
}
```

#### Python (Canonical JSON)

```python
import hashlib
import hmac
import json
import time

def verify_reports_b2c_webhook(payload: dict, headers: dict, secret: str) -> bool:
    ts = int(headers.get("x-timestamp", "0"))
    if abs(int(time.time()) - ts) > 300:
        return False

    canonical = json.dumps(payload, sort_keys=True, separators=(",", ":"), ensure_ascii=False)
    expected = hmac.new(secret.encode("utf-8"), canonical.encode("utf-8"), hashlib.sha256).hexdigest()

    for header_name in ("x-signature-v2", "x-signature-v2-previous"):
        candidate = headers.get(header_name)
        if candidate and hmac.compare_digest(expected, candidate.strip().lower()):
            return True
    return False
```

---

## 相关资源

- [Webhooks 概览](/verifik-zh/resources/webhooks) — 三大通道完整对比
- [SmartReports Webhooks](/verifik-zh/resources/smart-reports-webhooks) — 核心 `/v2/webhooks` SmartBatch 与 SmartReports 回调
- [SmartAccess 认证 Webhooks](/verifik-zh/access/users-sessions-webhooks) — `/v3/auth/webhooks`
