# smart_batch_report_delivery_failed — SmartReport Email Delivery Failed

> Canonical docs: https://docs.verifik.co/verifik-zh/resources/webhooks/events/smart-batch-report-delivery-failed/
Fired when email delivery of a SmartReport PDF fails or bounces (`status: "failed"`).

## 触发原因与时机

- Triggered when the outbound email service rejects or fails to send the SmartReport PDF attachment.
- Distinguishes a failed delivery attempt from a report that was never queued for email.

### 边界情况与运维说明

- The rendered PDF remains valid and downloadable via `object.downloadUrl`.

## 事件生命周期

**典型前置事件：**

- [`smart_batch_report_generated`](/verifik-zh/resources/webhooks/events/smart-batch-report-generated) — SmartReport PDF Generated

## 投递、签名与重试契约

| 属性 | 规范 |
| --- | --- |
| 通道 | [核心平台 (/v2/webhooks)](/verifik-zh/resources/webhooks) |
| 业务域 | SmartReports 与 SmartBatch |
| HTTP 方法与信封结构 | `POST` · `{ type, object }` |
| 流程前缀 | 否（产品级精确事件名） |
| 签名校验 | No X-Verifik-Signature header on smart_batch_* product deliveries yet — enforce HTTPS, use a secret path/query token, and verify state via GET /v2/smart-reports/\{reportId\} or GET /v2/smart-batches/\{batchId\}. |
| 幂等键 | `X-Verifik-Event-Id` |
| 重试策略 | Up to 6 retries: 1h → 1h → 2h → 2h → 6h → 12h (rounded to nearest 10-minute boundary). Acknowledge with HTTP 2xx within 5000 ms. |
| 默认超时 | `5000 ms` |
| 终态事件 | 是 |
| 临时数据清理 | 否 |
| 脱敏字段 | `encryptedOcr`, `prompt` |
| 匹配的 `events` 订阅模式 | `smart_batch_report_delivery_failed`, `smart_batch_*`, `*` |

## 示例 HTTP 请求头

```http
Content-Type: application/json
User-Agent: Verifik-Webhooks/2.0
X-Verifik-Event: smart_batch_report_delivery_failed
X-Verifik-Event-Id: evt_6b21d698eccfdc6b1f54cb7f
X-Verifik-Timestamp: 1797445800
X-Verifik-Attempt: 1
```

## 示例 JSON 载荷

```json
{
  "type": "smart_batch_report_delivery_failed",
  "object": {
    "event": "report.delivery_failed",
    "reportId": "6b21d698eccfdc6b1f54cb90",
    "batchId": "6b21d698eccfdc6b1f54cb91",
    "templateId": "6b21d698eccfdc6b1f54cb92",
    "status": "failed",
    "recipients": [
      "invalid@nonexistent-domain.test"
    ],
    "subject": "SmartReport: Citizen Verification Dossier — 2026-12-16",
    "messageId": null,
    "error": "Invalid recipient domain",
    "downloadUrl": "/v2/smart-reports/6b21d698eccfdc6b1f54cb90/download",
    "htmlUrl": "/v2/smart-reports/6b21d698eccfdc6b1f54cb90/html",
    "externalRefId": "case-12345",
    "sentAt": "2026-12-16T18:30:00.000Z"
  }
}
```

## 字段参考

| 字段路径 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| `type` | `string` | 是 | Exact event type string (`smart_batch_report_delivery_failed`). |
| `object.event` | `string` | 是 | Always `"report.delivery_failed"`. |
| `object.recipients` | `string[]` | 是 | Attempted recipient email addresses. |
| `object.error` | `string` | 是 | Email delivery error description. |
| `object.downloadUrl` | `string` | 是 | Direct API path to retrieve the PDF even though email failed. |

## 推荐后端处理动作

1. Correct the recipient address and call `POST /v2/smart-reports/{reportId}/send-email`, or pull the PDF directly via `object.downloadUrl`.

## 接收端实现示例

#### Node.js (Express)

```javascript
import express from 'express';

const app = express();
app.use(express.json({ limit: '2mb' }));
const seen = new Set(); // 生产环境请使用 Redis 或数据库

app.post('/webhooks/verifik-reports', (req, res) => {
  const { type, object } = req.body ?? {};
  const key = `${type}:${object?.reportId || object?.batchId}:${object?.status || ''}`;
  if (seen.has(key)) return res.status(200).json({ received: true, duplicate: true });
  seen.add(key);

  // 请在 5 秒内返回 200 OK 并异步处理
  res.status(200).json({ received: true });

  if (type === 'smart_batch_report_delivery_failed') {
    setImmediate(() => {
      console.log('Handled smart_batch_report_delivery_failed:', object?.reportId || object?.batchId, object?.status);
    });
  }
});
```

#### Next.js (App Router)

```typescript
import { NextRequest, NextResponse } from 'next/server';

export async function POST(req: NextRequest) {
  const { type, object } = await req.json();
  if (type === 'smart_batch_report_delivery_failed') {
    // 执行不可逆操作前，请先使用 JWT 调用 GET /v2/smart-reports/{id} 校验
    console.log('smart_batch_report_delivery_failed', object?.reportId || object?.batchId, object?.status);
  }
  return NextResponse.json({ received: true });
}
```

#### Python (FastAPI)

```python
from fastapi import BackgroundTasks, FastAPI, Request

app = FastAPI()

def process_event(obj: dict):
    print("Handled smart_batch_report_delivery_failed:", obj.get("reportId") or obj.get("batchId"), obj.get("status"))

@app.post("/webhooks/verifik-reports")
async def handle_reports(request: Request, background_tasks: BackgroundTasks):
    payload = await request.json()
    if payload.get("type") == "smart_batch_report_delivery_failed":
        background_tasks.add_task(process_event, payload.get("object", {}))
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
    "type": "smart_batch_batch_completed"
  }'
```

> **AI 智能体 / MCP**：可通过 `verifik_describe_webhook_event(eventType="smart_batch_report_delivery_failed")` 免费查看此事件契约，并通过 `verifik_test_webhook` 发送实时签名测试探测。

## 相关资源

- [支持的事件（交互式浏览器）](/verifik-zh/resources/supported-events)
- [核心平台 (/v2/webhooks)](/verifik-zh/resources/webhooks)
- [机器可读 JSON 目录](/webhooks-events-catalog.json)
