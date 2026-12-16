# smart_batch_report_generated — SmartReport PDF Generated

> Canonical docs: https://docs.verifik.co/verifik-fr/resources/webhooks/events/smart-batch-report-generated/
Fired when a SmartReport PDF finishes rendering (`status: "generated"`), providing download paths and optional `verificationScore`.

## Pourquoi et quand il se déclenche

- Triggered after `POST /v2/smart-reports/run`, `POST /v2/smart-reports/{id}/generate`, or async batch report finalization succeeds.
- Delivered to `report.webhookUrl` override if provided, otherwise `batchConfiguration.notification.webhookUrl`.

### Cas limites et notes opérationnelles

- 5-second HTTP timeout; retries follow `[60, 60, 120, 120, 360, 720]` minute intervals.

## Cycle de vie de l'événement

**Événements précédents habituels :**

- [`smart_batch_batch_completed`](/verifik-fr/resources/webhooks/events/smart-batch-batch-completed) — SmartBatch Completed

**Événements suivants possibles :**

- [`smart_batch_report_sent`](/verifik-fr/resources/webhooks/events/smart-batch-report-sent) — SmartReport Email Sent
- [`smart_batch_report_delivery_failed`](/verifik-fr/resources/webhooks/events/smart-batch-report-delivery-failed) — SmartReport Email Delivery Failed

## Contrat de livraison, signature et tentatives

| Propriété | Spécification |
| --- | --- |
| Pipeline | [Plateforme Core (/v2/webhooks)](/verifik-fr/resources/webhooks) |
| Domaine | SmartReports et SmartBatch |
| Méthode HTTP et enveloppe | `POST` · `{ type, object }` |
| Préfixé par flux | Non (nom d'événement produit exact) |
| Vérification de signature | No X-Verifik-Signature header on smart_batch_* product deliveries yet — enforce HTTPS, use a secret path/query token, and verify state via GET /v2/smart-reports/\{reportId\} or GET /v2/smart-batches/\{batchId\}. |
| Clé d'idempotence | `X-Verifik-Event-Id` |
| Politique de tentatives | Up to 6 retries: 1h → 1h → 2h → 2h → 6h → 12h (rounded to nearest 10-minute boundary). Acknowledge with HTTP 2xx within 5000 ms. |
| Délai par défaut | `5000 ms` |
| Événement terminal | Oui |
| Purge de rétention éphémère | Non |
| Champs masqués | `encryptedOcr`, `prompt` |
| Motifs `events` compatibles | `smart_batch_report_generated`, `smart_batch_*`, `*` |

## En-têtes HTTP d'exemple

```http
Content-Type: application/json
User-Agent: Verifik-Webhooks/2.0
X-Verifik-Event: smart_batch_report_generated
X-Verifik-Event-Id: evt_6b21d698eccfdc6b1f54cb7f
X-Verifik-Timestamp: 1797445800
X-Verifik-Attempt: 1
```

## Payload JSON d'exemple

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

## Référence des champs

| Chemin du champ | Type | Obligatoire | Description |
| --- | --- | --- | --- |
| `type` | `string` | Oui | Exact event type string (`smart_batch_report_generated`). |
| `object.event` | `string` | Oui | Always `"report.generated"`. |
| `object.reportId` | `string` | Oui | SmartReport ObjectId. |
| `object.batchId` | `string` | Oui | Associated SmartBatch ObjectId. |
| `object.downloadUrl` | `string` | Oui | Relative API path to download the rendered PDF binary with your Bearer JWT. |
| `object.htmlUrl` | `string` | Oui | Relative API path to fetch HTML + score JSON. |
| `object.verificationScore` | `object` | Non | Verification score summary (`score`, `verdict`, `coverage`, `profile`). |
| `object.externalRefId` | `string` | Non | Caller-supplied correlation ID. |

## Actions backend recommandées

1. Return HTTP `200 OK` within `5000 ms`, then download the PDF asynchronously using `GET https://api.verifik.co${object.downloadUrl}`.
2. Validate `object.reportId` and `object.externalRefId` against `GET /v2/smart-reports/{reportId}` because `smart_batch_*` does not currently send `X-Verifik-Signature`.

## Exemples d'implémentation du récepteur

#### Node.js (Express)

```javascript
import express from 'express';

const app = express();
app.use(express.json({ limit: '2mb' }));
const seen = new Set(); // Utilisez Redis ou une base de données en production

app.post('/webhooks/verifik-reports', (req, res) => {
  const { type, object } = req.body ?? {};
  const key = `${type}:${object?.reportId || object?.batchId}:${object?.status || ''}`;
  if (seen.has(key)) return res.status(200).json({ received: true, duplicate: true });
  seen.add(key);

  // Répondez 200 OK en moins de 5 s et traitez de manière asynchrone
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
    // Vérifiez via GET /v2/smart-reports/{id} avec votre JWT avant toute action irréversible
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

## Tester cet événement

Envoyez une livraison de test signée via `POST https://api.verifik.co/v2/webhooks/test` :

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

> **Agents IA / MCP** : Inspectez ce contrat sans coût avec `verifik_describe_webhook_event(eventType="smart_batch_report_generated")` et envoyez un test signé en direct avec `verifik_test_webhook`.

## Ressources associées

- [Événements pris en charge (explorateur interactif)](/verifik-fr/resources/supported-events)
- [Plateforme Core (/v2/webhooks)](/verifik-fr/resources/webhooks)
- [Catalogue JSON lisible par machine](/webhooks-events-catalog.json)
