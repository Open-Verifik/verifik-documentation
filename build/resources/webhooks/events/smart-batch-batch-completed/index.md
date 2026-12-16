# smart_batch_batch_completed — SmartBatch Completed

> Canonical docs: https://docs.verifik.co/resources/webhooks/events/smart-batch-batch-completed/
Fired once when all rows in a `SmartBatch` reach a terminal state (`completed` or `failed`), including aggregate row stats and credits spent.

## Why & When It Fires

- Triggered when a `SmartBatch` execution finishes processing every row across all chained verification steps.
- Async `FeatureRunner` executions also include `runId` and `creditsSpent`.

### Edge Cases & Operational Notes

- Fires once per batch completion; individual PDF events (`smart_batch_report_generated`) follow if report templates are attached.

## Event Lifecycle

**Typical preceding events:**

- [`smart_batch_row_completed`](/resources/webhooks/events/smart-batch-row-completed) — SmartBatch Row Completed

**Possible next events:**

- [`smart_batch_report_generated`](/resources/webhooks/events/smart-batch-report-generated) — SmartReport PDF Generated
- [`smart_batch_report_generation_failed`](/resources/webhooks/events/smart-batch-report-generation-failed) — SmartReport PDF Generation Failed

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
| Matching `events` Patterns | `smart_batch_batch_completed`, `smart_batch_*`, `*` |

## Sample HTTP Headers

```http
Content-Type: application/json
User-Agent: Verifik-Webhooks/2.0
X-Verifik-Event: smart_batch_batch_completed
X-Verifik-Event-Id: evt_6b21d698eccfdc6b1f54cb7f
X-Verifik-Timestamp: 1797445800
X-Verifik-Attempt: 1
```

## Sample JSON Payload

```json
{
  "type": "smart_batch_batch_completed",
  "object": {
    "event": "batch.completed",
    "batchId": "6b21d698eccfdc6b1f54cb91",
    "runId": "6b21d698eccfdc6b1f54cb93",
    "status": "completed",
    "creditsSpent": 12,
    "stats": {
      "totalRows": 25,
      "completedRows": 24,
      "failedRows": 0,
      "partialRows": 1
    }
  }
}
```

## Field Reference

| Field Path | Type | Required | Description |
| --- | --- | --- | --- |
| `type` | `string` | Yes | Exact event type string (`smart_batch_batch_completed`). |
| `object.event` | `string` | Yes | Always `"batch.completed"`. |
| `object.batchId` | `string` | Yes | SmartBatch ObjectId. |
| `object.status` | `string` | Yes | Terminal batch status (`completed` or `failed`). |
| `object.stats` | `object` | Yes | Aggregate row counters (`totalRows`, `completedRows`, `failedRows`, `partialRows`). |
| `object.creditsSpent` | `number` | No | Total Verifik credits spent on the run. |

## Recommended Backend Actions

1. Check `object.stats.failedRows` and `object.stats.partialRows`; trigger `POST /v2/smart-batches/{batchId}/retry-failed` if needed.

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

  if (type === 'smart_batch_batch_completed') {
    setImmediate(() => {
      console.log('Handled smart_batch_batch_completed:', object?.reportId || object?.batchId, object?.status);
    });
  }
});
```

#### Next.js (App Router)

```typescript
import { NextRequest, NextResponse } from 'next/server';

export async function POST(req: NextRequest) {
  const { type, object } = await req.json();
  if (type === 'smart_batch_batch_completed') {
    // Verify via GET /v2/smart-reports/{id} with your JWT before irreversible actions
    console.log('smart_batch_batch_completed', object?.reportId || object?.batchId, object?.status);
  }
  return NextResponse.json({ received: true });
}
```

#### Python (FastAPI)

```python
from fastapi import BackgroundTasks, FastAPI, Request

app = FastAPI()

def process_event(obj: dict):
    print("Handled smart_batch_batch_completed:", obj.get("reportId") or obj.get("batchId"), obj.get("status"))

@app.post("/webhooks/verifik-reports")
async def handle_reports(request: Request, background_tasks: BackgroundTasks):
    payload = await request.json()
    if payload.get("type") == "smart_batch_batch_completed":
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

> **AI Agents / MCP**: Inspect this contract at zero cost with `verifik_describe_webhook_event(eventType="smart_batch_batch_completed")` and send a live signed probe with `verifik_test_webhook`.

## Related Resources

- [Supported Events (Interactive Explorer)](/resources/supported-events)
- [Core Platform (/v2/webhooks)](/resources/webhooks)
- [Machine-Readable JSON Catalog](/webhooks-events-catalog.json)
