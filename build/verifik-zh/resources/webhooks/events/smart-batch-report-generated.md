# smart_batch_report_generated — SmartReport PDF Generated

> Canonical docs: https://docs.verifik.co/verifik-zh/resources/webhooks/events/smart-batch-report-generated/
Fired when a SmartReport PDF finishes rendering (`status: "generated"`), providing download paths and optional `verificationScore`.

## 触发原因与时机

- Triggered after `POST /v2/smart-reports/run`, `POST /v2/smart-reports/{id}/generate`, or async batch report finalization succeeds.
- Delivered to `report.webhookUrl` override if provided, otherwise `batchConfiguration.notification.webhookUrl`.

### 边界情况与运维说明

- 5-second HTTP timeout; retries follow `[60, 60, 120, 120, 360, 720]` minute intervals.

## 事件生命周期

**典型前置事件：**

- [`smart_batch_batch_completed`](/verifik-zh/resources/webhooks/events/smart-batch-batch-completed) — SmartBatch Completed

**可能的后续事件：**

- [`smart_batch_report_sent`](/verifik-zh/resources/webhooks/events/smart-batch-report-sent) — SmartReport Email Sent
- [`smart_batch_report_delivery_failed`](/verifik-zh/resources/webhooks/events/smart-batch-report-delivery-failed) — SmartReport Email Delivery Failed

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
| 匹配的 `events` 订阅模式 | `smart_batch_report_generated`, `smart_batch_*`, `*` |

## 示例 HTTP 请求头

```http
Content-Type: application/json
User-Agent: Verifik-Webhooks/2.0
X-Verifik-Event: smart_batch_report_generated
X-Verifik-Event-Id: evt_6b21d698eccfdc6b1f54cb7f
X-Verifik-Timestamp: 1797445800
X-Verifik-Attempt: 1
```

## 示例 JSON 载荷

```json
{
  "type": "smart_batch_report_generated",
  "object": {
    "event": "report.generated",
    "reportId": "6b21d698eccfdc6b1f54cb90",
    "batchId": "6b21d698eccfdc6b1f54cb91",
    "templateId": "6b21d698eccfdc6b1f54cb92",
    "status": "generated",
    "rowIndex": 0,
    "pdfSize": 184320,
    "pdfEngine": "chromium",
    "generationDurationMs": 1420,
    "downloadUrl": "/v2/smart-reports/6b21d698eccfdc6b1f54cb90/download",
    "htmlUrl": "/v2/smart-reports/6b21d698eccfdc6b1f54cb90/html",
    "verificationScore": {
      "score": 0.9625,
      "verdict": "approve",
      "coverage": 1,
      "profile": "driver_standard"
    },
    "externalRefId": "case-12345",
    "generatedAt": "2026-12-16T18:30:00.000Z"
  }
}
```

## 字段参考

| 字段路径 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| `type` | `string` | 是 | Exact event type string (`smart_batch_report_generated`). |
| `object.event` | `string` | 是 | Always `"report.generated"`. |
| `object.reportId` | `string` | 是 | SmartReport ObjectId. |
| `object.batchId` | `string` | 是 | Associated SmartBatch ObjectId. |
| `object.downloadUrl` | `string` | 是 | Relative API path to download the rendered PDF binary with your Bearer JWT. |
| `object.htmlUrl` | `string` | 是 | Relative API path to fetch HTML + score JSON. |
| `object.verificationScore` | `object` | 否 | Verification score summary (`score`, `verdict`, `coverage`, `profile`). |
| `object.externalRefId` | `string` | 否 | Caller-supplied correlation ID. |

## 推荐后端处理动作

1. Return HTTP `200 OK` within `5000 ms`, then download the PDF asynchronously using `GET https://api.verifik.co${object.downloadUrl}`.
2. Validate `object.reportId` and `object.externalRefId` against `GET /v2/smart-reports/{reportId}` because `smart_batch_*` does not currently send `X-Verifik-Signature`.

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

  if (type === 'smart_batch_report_generated') {
    setImmediate(() => {
      console.log('Handled smart_batch_report_generated:', object?.reportId || object?.batchId, object?.status);
    });
  }
});
```

#### Next.js (App Router)

```typescript
import { NextRequest, NextResponse } from 'next/server';

export async function POST(req: NextRequest) {
  const { type, object } = await req.json();
  if (type === 'smart_batch_report_generated') {
    // 执行不可逆操作前，请先使用 JWT 调用 GET /v2/smart-reports/{id} 校验
    console.log('smart_batch_report_generated', object?.reportId || object?.batchId, object?.status);
  }
  return NextResponse.json({ received: true });
}
```

#### Python (FastAPI)

```python
from fastapi import BackgroundTasks, FastAPI, Request

app = FastAPI()

def process_event(obj: dict):
    print("Handled smart_batch_report_generated:", obj.get("reportId") or obj.get("batchId"), obj.get("status"))

@app.post("/webhooks/verifik-reports")
async def handle_reports(request: Request, background_tasks: BackgroundTasks):
    payload = await request.json()
    if payload.get("type") == "smart_batch_report_generated":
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

> **AI 智能体 / MCP**：可通过 `verifik_describe_webhook_event(eventType="smart_batch_report_generated")` 免费查看此事件契约，并通过 `verifik_test_webhook` 发送实时签名测试探测。

## 相关资源

- [支持的事件（交互式浏览器）](/verifik-zh/resources/supported-events)
- [核心平台 (/v2/webhooks)](/verifik-zh/resources/webhooks)
- [机器可读 JSON 目录](/webhooks-events-catalog.json)
