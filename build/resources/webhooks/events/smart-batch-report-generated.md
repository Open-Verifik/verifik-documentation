# smart_batch_report_generated — SmartReport PDF Generated

> Canonical docs: https://docs.verifik.co/resources/webhooks/events/smart-batch-report-generated/
Fired when a SmartReport PDF finishes rendering (`status: "generated"`), providing download paths and optional `verificationScore`.

## Why & When It Fires

- Triggered after `POST /v2/smart-reports/run`, `POST /v2/smart-reports/{id}/generate`, or async batch report finalization succeeds.
- Delivered to `report.webhookUrl` override if provided, otherwise `batchConfiguration.notification.webhookUrl`.

### Edge Cases & Operational Notes

- 5-second HTTP timeout; retries follow `[60, 60, 120, 120, 360, 720]` minute intervals.

## Event Lifecycle

**Typical preceding events:**

- [`smart_batch_batch_completed`](/resources/webhooks/events/smart-batch-batch-completed) — SmartBatch Completed

**Possible next events:**

- [`smart_batch_report_sent`](/resources/webhooks/events/smart-batch-report-sent) — SmartReport Email Sent
- [`smart_batch_report_delivery_failed`](/resources/webhooks/events/smart-batch-report-delivery-failed) — SmartReport Email Delivery Failed

## Delivery, Signing & Retry Contract

| Property | Specification |
| --- | --- |
| Pipeline | [Core Platform (/v2/webhooks)](/resources/webhooks) |
| Domain | SmartReports & SmartBatch |
| HTTP Method & Envelope | `POST` · `{ type, object }` |
| Flow-Prefixed | No (exact product event name) |
| Signature Verification | No X-Verifik-Signature header on smart_batch_* product deliveries yet — enforce HTTPS, use a secret path/query token, and verify state via GET /v2/smart-reports/\{reportId\} or GET /v2/smart-batches/\{batchId\}. |
| Idempotency Key | `X-Verifik-Event-Id` |
| Retry Policy | Up to 6 retries: 1h → 1h → 2h → 2h → 6h → 12h (rounded to nearest 10-minute boundary). Acknowledge with HTTP 2xx within 5000 ms. |
| Default Timeout | `5000 ms` |
| Terminal Event | Yes |
| Ephemeral Retention Purge | No |
| Redacted Fields | `encryptedOcr`, `prompt` |
| Matching `events` Patterns | `smart_batch_report_generated`, `smart_batch_*`, `*` |

## Sample HTTP Headers

```http
Content-Type: application/json
User-Agent: Verifik-Webhooks/2.0
X-Verifik-Event: smart_batch_report_generated
X-Verifik-Event-Id: evt_6b21d698eccfdc6b1f54cb7f
X-Verifik-Timestamp: 1797445800
X-Verifik-Attempt: 1
```

## Sample JSON Payload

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

## Field Reference

| Field Path | Type | Required | Description |
| --- | --- | --- | --- |
| `type` | `string` | Yes | Exact event type string (`smart_batch_report_generated`). |
| `object.event` | `string` | Yes | Always `"report.generated"`. |
| `object.reportId` | `string` | Yes | SmartReport ObjectId. |
| `object.batchId` | `string` | Yes | Associated SmartBatch ObjectId. |
| `object.downloadUrl` | `string` | Yes | Relative API path to download the rendered PDF binary with your Bearer JWT. |
| `object.htmlUrl` | `string` | Yes | Relative API path to fetch HTML + score JSON. |
| `object.verificationScore` | `object` | No | Verification score summary (`score`, `verdict`, `coverage`, `profile`). |
| `object.externalRefId` | `string` | No | Caller-supplied correlation ID. |

## Recommended Backend Actions

1. Return HTTP `200 OK` within `5000 ms`, then download the PDF asynchronously using `GET https://api.verifik.co${object.downloadUrl}`.
2. Validate `object.reportId` and `object.externalRefId` against `GET /v2/smart-reports/{reportId}` because `smart_batch_*` does not currently send `X-Verifik-Signature`.

## Receiver Implementation Examples

#### Node.js (Express)

```javascript
import express from 'express';

const app = express();
app.use(express.json({ limit: '2mb' }));
const seen = new Set(); // Use Redis or DB in production

app.post('/webhooks/verifik-reports', (req, res) => {
  const { type, object } = req.body ?? {};
  const key = `${type}:${object?.reportId || object?.batchId}:${object?.status || ''}`;
  if (seen.has(key)) return res.status(200).json({ received: true, duplicate: true });
  seen.add(key);

  // Acknowledge within 5s and process asynchronously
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
    // Verify via GET /v2/smart-reports/{id} with your JWT before irreversible actions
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

## Test This Event

Dispatch a signed test delivery using `POST https://api.verifik.co/v2/webhooks/test`:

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

> **AI Agents / MCP**: Inspect this contract at zero cost with `verifik_describe_webhook_event(eventType="smart_batch_report_generated")` and send a live signed probe with `verifik_test_webhook`.

## Related Resources

- [Supported Events (Interactive Explorer)](/resources/supported-events)
- [Core Platform (/v2/webhooks)](/resources/webhooks)
- [Machine-Readable JSON Catalog](/webhooks-events-catalog.json)
