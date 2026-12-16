# smart_batch_report_delivery_failed — SmartReport Email Delivery Failed

> Canonical docs: https://docs.verifik.co/verifik-ja/resources/webhooks/events/smart-batch-report-delivery-failed/
Fired when email delivery of a SmartReport PDF fails or bounces (`status: "failed"`).

## 発火理由とタイミング

- Triggered when the outbound email service rejects or fails to send the SmartReport PDF attachment.
- Distinguishes a failed delivery attempt from a report that was never queued for email.

### エッジケースと運用上の注意

- The rendered PDF remains valid and downloadable via `object.downloadUrl`.

## イベントライフサイクル

**一般的な先行イベント:**

- [`smart_batch_report_generated`](/verifik-ja/resources/webhooks/events/smart-batch-report-generated) — SmartReport PDF Generated

## 配信・署名・リトライ仕様

| 項目 | 仕様 |
| --- | --- |
| パイプライン | [コアプラットフォーム (/v2/webhooks)](/verifik-ja/resources/webhooks) |
| ドメイン | SmartReports & SmartBatch |
| HTTP メソッドとエンベロープ | `POST` · `{ type, object }` |
| フロー接頭辞 | いいえ（製品固有のイベント名） |
| 署名検証 | No X-Verifik-Signature header on smart_batch_* product deliveries yet — enforce HTTPS, use a secret path/query token, and verify state via GET /v2/smart-reports/\{reportId\} or GET /v2/smart-batches/\{batchId\}. |
| 冪等性キー | `X-Verifik-Event-Id` |
| リトライポリシー | Up to 6 retries: 1h → 1h → 2h → 2h → 6h → 12h (rounded to nearest 10-minute boundary). Acknowledge with HTTP 2xx within 5000 ms. |
| デフォルトタイムアウト | `5000 ms` |
| 終端イベント | はい |
| 一時保持パージ | いいえ |
| マスク対象フィールド | `encryptedOcr`, `prompt` |
| 一致する `events` サブスクリプションパターン | `smart_batch_report_delivery_failed`, `smart_batch_*`, `*` |

## サンプル HTTP ヘッダー

```http
Content-Type: application/json
User-Agent: Verifik-Webhooks/2.0
X-Verifik-Event: smart_batch_report_delivery_failed
X-Verifik-Event-Id: evt_6b21d698eccfdc6b1f54cb7f
X-Verifik-Timestamp: 1797445800
X-Verifik-Attempt: 1
```

## サンプル JSON ペイロード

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

## フィールドリファレンス

| フィールドパス | 型 | 必須 | 説明 |
| --- | --- | --- | --- |
| `type` | `string` | はい | Exact event type string (`smart_batch_report_delivery_failed`). |
| `object.event` | `string` | はい | Always `"report.delivery_failed"`. |
| `object.recipients` | `string[]` | はい | Attempted recipient email addresses. |
| `object.error` | `string` | はい | Email delivery error description. |
| `object.downloadUrl` | `string` | はい | Direct API path to retrieve the PDF even though email failed. |

## 推奨されるバックエンド処理

1. Correct the recipient address and call `POST /v2/smart-reports/{reportId}/send-email`, or pull the PDF directly via `object.downloadUrl`.

## 受信ハンドラー実装例

#### Node.js (Express)

```javascript
import express from 'express';

const app = express();
app.use(express.json({ limit: '2mb' }));
const seen = new Set(); // 本番環境では Redis または DB を使用してください

app.post('/webhooks/verifik-reports', (req, res) => {
  const { type, object } = req.body ?? {};
  const key = `${type}:${object?.reportId || object?.batchId}:${object?.status || ''}`;
  if (seen.has(key)) return res.status(200).json({ received: true, duplicate: true });
  seen.add(key);

  // 5 秒以内に 200 OK を返し、非同期で処理してください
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
    // 不可逆な処理の前に JWT で GET /v2/smart-reports/{id} を検証してください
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

## このイベントをテスト

`POST https://api.verifik.co/v2/webhooks/test` を使用して署名付きテスト配信を送信します:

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

> **AI エージェント / MCP**: `verifik_describe_webhook_event(eventType="smart_batch_report_delivery_failed")` でこの仕様を無料で確認し、`verifik_test_webhook` で署名付きライブテストを送信できます。

## 関連リソース

- [対応イベント一覧（インタラクティブエクスプローラー）](/verifik-ja/resources/supported-events)
- [コアプラットフォーム (/v2/webhooks)](/verifik-ja/resources/webhooks)
- [機械可読 JSON カタログ](/webhooks-events-catalog.json)
