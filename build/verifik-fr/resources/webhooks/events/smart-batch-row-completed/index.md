# smart_batch_row_completed — SmartBatch Row Completed

> Canonical docs: https://docs.verifik.co/verifik-fr/resources/webhooks/events/smart-batch-row-completed/
Fired in row-by-row batch mode when an individual row reaches a terminal state (`completed`, `failed`, or `partial`).

## Pourquoi et quand il se déclenche

- Triggered as each row finishes its verification steps so your backend can stream results incrementally before the entire batch settles.

### Cas limites et notes opérationnelles

- For high-volume batches, acknowledge quickly (&lt;5s) and queue row writes asynchronously.

## Cycle de vie de l'événement

**Événements suivants possibles :**

- [`smart_batch_batch_completed`](/verifik-fr/resources/webhooks/events/smart-batch-batch-completed) — SmartBatch Completed
- [`smart_batch_report_generated`](/verifik-fr/resources/webhooks/events/smart-batch-report-generated) — SmartReport PDF Generated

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
| Événement terminal | Non |
| Purge de rétention éphémère | Non |
| Champs masqués | `encryptedOcr`, `prompt` |
| Motifs `events` compatibles | `smart_batch_row_completed`, `smart_batch_*`, `*` |

## En-têtes HTTP d'exemple

```http
Content-Type: application/json
User-Agent: Verifik-Webhooks/2.0
X-Verifik-Event: smart_batch_row_completed
X-Verifik-Event-Id: evt_6b21d698eccfdc6b1f54cb7f
X-Verifik-Timestamp: 1797445800
X-Verifik-Attempt: 1
```

## Payload JSON d'exemple

```json
{
  "type": "smart_batch_row_completed",
  "object": {
    "event": "row.completed",
    "batchId": "6b21d698eccfdc6b1f54cb91",
    "rowIndex": 0,
    "status": "completed",
    "results": {
      "1": {
        "fullName": "JUAN CARLOS PEREZ GOMEZ",
        "documentNumber": "1020304050"
      }
    },
    "errors": []
  }
}
```

## Référence des champs

| Chemin du champ | Type | Obligatoire | Description |
| --- | --- | --- | --- |
| `type` | `string` | Oui | Exact event type string (`smart_batch_row_completed`). |
| `object.event` | `string` | Oui | Always `"row.completed"`. |
| `object.batchId` | `string` | Oui | Parent SmartBatch ObjectId. |
| `object.rowIndex` | `number` | Oui | Zero-based index of the settled row. |
| `object.status` | `string` | Oui | Row outcome (`completed`, `failed`, or `partial`). |
| `object.results` | `object` | Oui | Step outputs keyed by step sequence. |
| `object.errors` | `array` | Oui | List of `{ step, message, code }` errors for failed steps. |

## Actions backend recommandées

1. Deduplicate on `${object.batchId}:${object.rowIndex}:${object.status}` and stream verified row outputs into your warehouse.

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

  if (type === 'smart_batch_row_completed') {
    setImmediate(() => {
      console.log('Handled smart_batch_row_completed:', object?.reportId || object?.batchId, object?.status);
    });
  }
});
```

#### Next.js (App Router)

```typescript
import { NextRequest, NextResponse } from 'next/server';

export async function POST(req: NextRequest) {
  const { type, object } = await req.json();
  if (type === 'smart_batch_row_completed') {
    // Vérifiez via GET /v2/smart-reports/{id} avec votre JWT avant toute action irréversible
    console.log('smart_batch_row_completed', object?.reportId || object?.batchId, object?.status);
  }
  return NextResponse.json({ received: true });
}
```

#### Python (FastAPI)

```python
from fastapi import BackgroundTasks, FastAPI, Request

app = FastAPI()

def process_event(obj: dict):
    print("Handled smart_batch_row_completed:", obj.get("reportId") or obj.get("batchId"), obj.get("status"))

@app.post("/webhooks/verifik-reports")
async def handle_reports(request: Request, background_tasks: BackgroundTasks):
    payload = await request.json()
    if payload.get("type") == "smart_batch_row_completed":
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

> **Agents IA / MCP** : Inspectez ce contrat sans coût avec `verifik_describe_webhook_event(eventType="smart_batch_row_completed")` et envoyez un test signé en direct avec `verifik_test_webhook`.

## Ressources associées

- [Événements pris en charge (explorateur interactif)](/verifik-fr/resources/supported-events)
- [Plateforme Core (/v2/webhooks)](/verifik-fr/resources/webhooks)
- [Catalogue JSON lisible par machine](/webhooks-events-catalog.json)
