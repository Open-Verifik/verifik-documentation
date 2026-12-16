# smart_batch_report_generation_failed — SmartReport PDF Generation Failed

> Canonical docs: https://docs.verifik.co/verifik-fr/resources/webhooks/events/smart-batch-report-generation-failed/
Fired when SmartReport PDF rendering aborts (`status: "failed"`), including the failure reason in `object.error`.

## Pourquoi et quand il se déclenche

- Triggered when HTML/PDF rendering encounters a template error, broken external asset, or rendering timeout.

### Cas limites et notes opérationnelles

- The underlying batch verification data remains preserved — only PDF rendering failed.

## Cycle de vie de l'événement

**Événements précédents habituels :**

- [`smart_batch_batch_completed`](/verifik-fr/resources/webhooks/events/smart-batch-batch-completed) — SmartBatch Completed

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
| Motifs `events` compatibles | `smart_batch_report_generation_failed`, `smart_batch_*`, `*` |

## En-têtes HTTP d'exemple

```http
Content-Type: application/json
User-Agent: Verifik-Webhooks/2.0
X-Verifik-Event: smart_batch_report_generation_failed
X-Verifik-Event-Id: evt_6b21d698eccfdc6b1f54cb7f
X-Verifik-Timestamp: 1797445800
X-Verifik-Attempt: 1
```

## Payload JSON d'exemple

```json
{
  "type": "smart_batch_report_generation_failed",
  "object": {
    "event": "report.generation_failed",
    "reportId": "6b21d698eccfdc6b1f54cb90",
    "batchId": "6b21d698eccfdc6b1f54cb91",
    "templateId": "6b21d698eccfdc6b1f54cb92",
    "status": "failed",
    "error": "Page timeout while rendering custom font asset",
    "externalRefId": "case-12345",
    "failedAt": "2026-12-16T18:30:00.000Z"
  }
}
```

## Référence des champs

| Chemin du champ | Type | Obligatoire | Description |
| --- | --- | --- | --- |
| `type` | `string` | Oui | Exact event type string (`smart_batch_report_generation_failed`). |
| `object.event` | `string` | Oui | Always `"report.generation_failed"`. |
| `object.reportId` | `string` | Oui | SmartReport ObjectId. |
| `object.error` | `string` | Oui | Human-readable rendering error description. |
| `object.failedAt` | `string (ISO 8601)` | Oui | Failure timestamp. |

## Actions backend recommandées

1. Log `object.error` and retry PDF rendering via `POST /v2/smart-reports/{reportId}/generate` without re-running paid data lookups.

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

  if (type === 'smart_batch_report_generation_failed') {
    setImmediate(() => {
      console.log('Handled smart_batch_report_generation_failed:', object?.reportId || object?.batchId, object?.status);
    });
  }
});
```

#### Next.js (App Router)

```typescript
import { NextRequest, NextResponse } from 'next/server';

export async function POST(req: NextRequest) {
  const { type, object } = await req.json();
  if (type === 'smart_batch_report_generation_failed') {
    // Vérifiez via GET /v2/smart-reports/{id} avec votre JWT avant toute action irréversible
    console.log('smart_batch_report_generation_failed', object?.reportId || object?.batchId, object?.status);
  }
  return NextResponse.json({ received: true });
}
```

#### Python (FastAPI)

```python
from fastapi import BackgroundTasks, FastAPI, Request

app = FastAPI()

def process_event(obj: dict):
    print("Handled smart_batch_report_generation_failed:", obj.get("reportId") or obj.get("batchId"), obj.get("status"))

@app.post("/webhooks/verifik-reports")
async def handle_reports(request: Request, background_tasks: BackgroundTasks):
    payload = await request.json()
    if payload.get("type") == "smart_batch_report_generation_failed":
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

> **Agents IA / MCP** : Inspectez ce contrat sans coût avec `verifik_describe_webhook_event(eventType="smart_batch_report_generation_failed")` et envoyez un test signé en direct avec `verifik_test_webhook`.

## Ressources associées

- [Événements pris en charge (explorateur interactif)](/verifik-fr/resources/supported-events)
- [Plateforme Core (/v2/webhooks)](/verifik-fr/resources/webhooks)
- [Catalogue JSON lisible par machine](/webhooks-events-catalog.json)
