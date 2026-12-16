# smart_batch_report_generated — SmartReport PDF Generated

> Canonical docs: https://docs.verifik.co/verifik-ko/resources/webhooks/events/smart-batch-report-generated/
Fired when a SmartReport PDF finishes rendering (`status: "generated"`), providing download paths and optional `verificationScore`.

## 발생 원인 및 시점

- Triggered after `POST /v2/smart-reports/run`, `POST /v2/smart-reports/{id}/generate`, or async batch report finalization succeeds.
- Delivered to `report.webhookUrl` override if provided, otherwise `batchConfiguration.notification.webhookUrl`.

### 예외 사례 및 운영 참고사항

- 5-second HTTP timeout; retries follow `[60, 60, 120, 120, 360, 720]` minute intervals.

## 이벤트 수명 주기

**일반적인 선행 이벤트:**

- [`smart_batch_batch_completed`](/verifik-ko/resources/webhooks/events/smart-batch-batch-completed) — SmartBatch Completed

**가능한 후속 이벤트:**

- [`smart_batch_report_sent`](/verifik-ko/resources/webhooks/events/smart-batch-report-sent) — SmartReport Email Sent
- [`smart_batch_report_delivery_failed`](/verifik-ko/resources/webhooks/events/smart-batch-report-delivery-failed) — SmartReport Email Delivery Failed

## 전달, 서명 및 재시도 계약

| 속성 | 사양 |
| --- | --- |
| 파이프라인 | [코어 플랫폼 (/v2/webhooks)](/verifik-ko/resources/webhooks) |
| 도메인 | SmartReports 및 SmartBatch |
| HTTP 메서드 및 봉투 구조 | `POST` · `{ type, object }` |
| 플로우 접두사 | 아니오 (정확한 제품 이벤트 이름) |
| 서명 검증 | No X-Verifik-Signature header on smart_batch_* product deliveries yet — enforce HTTPS, use a secret path/query token, and verify state via GET /v2/smart-reports/\{reportId\} or GET /v2/smart-batches/\{batchId\}. |
| 멱등성 키 | `X-Verifik-Event-Id` |
| 재시도 정책 | Up to 6 retries: 1h → 1h → 2h → 2h → 6h → 12h (rounded to nearest 10-minute boundary). Acknowledge with HTTP 2xx within 5000 ms. |
| 기본 타임아웃 | `5000 ms` |
| 종료 이벤트 | 예 |
| 임시 보관 삭제 | 아니오 |
| 마스킹 필드 | `encryptedOcr`, `prompt` |
| 일치하는 `events` 구독 패턴 | `smart_batch_report_generated`, `smart_batch_*`, `*` |

## 샘플 HTTP 헤더

```http
Content-Type: application/json
User-Agent: Verifik-Webhooks/2.0
X-Verifik-Event: smart_batch_report_generated
X-Verifik-Event-Id: evt_6b21d698eccfdc6b1f54cb7f
X-Verifik-Timestamp: 1797445800
X-Verifik-Attempt: 1
```

## 샘플 JSON 페이로드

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

## 필드 레퍼런스

| 필드 경로 | 타입 | 필수 | 설명 |
| --- | --- | --- | --- |
| `type` | `string` | 예 | Exact event type string (`smart_batch_report_generated`). |
| `object.event` | `string` | 예 | Always `"report.generated"`. |
| `object.reportId` | `string` | 예 | SmartReport ObjectId. |
| `object.batchId` | `string` | 예 | Associated SmartBatch ObjectId. |
| `object.downloadUrl` | `string` | 예 | Relative API path to download the rendered PDF binary with your Bearer JWT. |
| `object.htmlUrl` | `string` | 예 | Relative API path to fetch HTML + score JSON. |
| `object.verificationScore` | `object` | 아니오 | Verification score summary (`score`, `verdict`, `coverage`, `profile`). |
| `object.externalRefId` | `string` | 아니오 | Caller-supplied correlation ID. |

## 권장 백엔드 처리 작업

1. Return HTTP `200 OK` within `5000 ms`, then download the PDF asynchronously using `GET https://api.verifik.co${object.downloadUrl}`.
2. Validate `object.reportId` and `object.externalRefId` against `GET /v2/smart-reports/{reportId}` because `smart_batch_*` does not currently send `X-Verifik-Signature`.

## 수신 핸들러 구현 예제

#### Node.js (Express)

```javascript
import express from 'express';

const app = express();
app.use(express.json({ limit: '2mb' }));
const seen = new Set(); // 프로덕션에서는 Redis 또는 DB를 사용하세요

app.post('/webhooks/verifik-reports', (req, res) => {
  const { type, object } = req.body ?? {};
  const key = `${type}:${object?.reportId || object?.batchId}:${object?.status || ''}`;
  if (seen.has(key)) return res.status(200).json({ received: true, duplicate: true });
  seen.add(key);

  // 5초 이내에 200 OK로 응답하고 비동기 처리하세요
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
    // 되돌릴 수 없는 작업 전에 JWT로 GET /v2/smart-reports/{id}를 검증하세요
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

## 이 이벤트 테스트

`POST https://api.verifik.co/v2/webhooks/test` 엔드포인트로 서명된 테스트 이벤트를 전송하세요:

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

> **AI 에이전트 / MCP**: `verifik_describe_webhook_event(eventType="smart_batch_report_generated")`로 비용 없이 이 계약을 확인하고, `verifik_test_webhook`으로 실시간 서명 테스트를 전송할 수 있습니다.

## 관련 리소스

- [지원되는 이벤트 (대화형 탐색기)](/verifik-ko/resources/supported-events)
- [코어 플랫폼 (/v2/webhooks)](/verifik-ko/resources/webhooks)
- [기계 판독 가능 JSON 카탈로그](/webhooks-events-catalog.json)
