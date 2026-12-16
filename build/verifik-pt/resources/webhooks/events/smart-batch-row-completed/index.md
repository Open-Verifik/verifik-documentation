# smart_batch_row_completed — SmartBatch Row Completed

> Canonical docs: https://docs.verifik.co/verifik-pt/resources/webhooks/events/smart-batch-row-completed/
Fired in row-by-row batch mode when an individual row reaches a terminal state (`completed`, `failed`, or `partial`).

## Por que e quando dispara

- Triggered as each row finishes its verification steps so your backend can stream results incrementally before the entire batch settles.

### Casos de borda e notas operacionais

- For high-volume batches, acknowledge quickly (&lt;5s) and queue row writes asynchronously.

## Ciclo de vida do evento

**Possíveis próximos eventos:**

- [`smart_batch_batch_completed`](/verifik-pt/resources/webhooks/events/smart-batch-batch-completed) — SmartBatch Completed
- [`smart_batch_report_generated`](/verifik-pt/resources/webhooks/events/smart-batch-report-generated) — SmartReport PDF Generated

## Contrato de entrega, assinatura e tentativas

| Propriedade | Especificação |
| --- | --- |
| Pipeline | [Plataforma Core (/v2/webhooks)](/verifik-pt/resources/webhooks) |
| Domínio | SmartReports e SmartBatch |
| Método HTTP e envelope | `POST` · `{ type, object }` |
| Prefixado por fluxo | Não (nome exato do evento de produto) |
| Verificação de assinatura | No X-Verifik-Signature header on smart_batch_* product deliveries yet — enforce HTTPS, use a secret path/query token, and verify state via GET /v2/smart-reports/\{reportId\} or GET /v2/smart-batches/\{batchId\}. |
| Chave de idempotência | `X-Verifik-Event-Id` |
| Política de tentativas | Up to 6 retries: 1h → 1h → 2h → 2h → 6h → 12h (rounded to nearest 10-minute boundary). Acknowledge with HTTP 2xx within 5000 ms. |
| Timeout padrão | `5000 ms` |
| Evento terminal | Não |
| Expurgo efêmero de retenção | Não |
| Campos ocultados | `encryptedOcr`, `prompt` |
| Padrões `events` compatíveis | `smart_batch_row_completed`, `smart_batch_*`, `*` |

## Cabeçalhos HTTP de exemplo

```http
Content-Type: application/json
User-Agent: Verifik-Webhooks/2.0
X-Verifik-Event: smart_batch_row_completed
X-Verifik-Event-Id: evt_6b21d698eccfdc6b1f54cb7f
X-Verifik-Timestamp: 1797445800
X-Verifik-Attempt: 1
```

## Payload JSON de exemplo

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

## Referência de campos

| Caminho do campo | Tipo | Obrigatório | Descrição |
| --- | --- | --- | --- |
| `type` | `string` | Sim | Exact event type string (`smart_batch_row_completed`). |
| `object.event` | `string` | Sim | Always `"row.completed"`. |
| `object.batchId` | `string` | Sim | Parent SmartBatch ObjectId. |
| `object.rowIndex` | `number` | Sim | Zero-based index of the settled row. |
| `object.status` | `string` | Sim | Row outcome (`completed`, `failed`, or `partial`). |
| `object.results` | `object` | Sim | Step outputs keyed by step sequence. |
| `object.errors` | `array` | Sim | List of `{ step, message, code }` errors for failed steps. |

## Ações recomendadas no backend

1. Deduplicate on `${object.batchId}:${object.rowIndex}:${object.status}` and stream verified row outputs into your warehouse.

## Exemplos de implementação do receptor

#### Node.js (Express)

```javascript
import express from 'express';

const app = express();
app.use(express.json({ limit: '2mb' }));
const seen = new Set(); // Use Redis ou banco de dados em produção

app.post('/webhooks/verifik-reports', (req, res) => {
  const { type, object } = req.body ?? {};
  const key = `${type}:${object?.reportId || object?.batchId}:${object?.status || ''}`;
  if (seen.has(key)) return res.status(200).json({ received: true, duplicate: true });
  seen.add(key);

  // Responda 200 OK em menos de 5s e processe de forma assíncrona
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
    // Valide via GET /v2/smart-reports/{id} com seu JWT antes de ações irreversíveis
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

## Testar este evento

Envie uma entrega de teste assinada usando `POST https://api.verifik.co/v2/webhooks/test`:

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

> **Agentes de IA / MCP**: Inspecione este contrato sem custo com `verifik_describe_webhook_event(eventType="smart_batch_row_completed")` e envie um teste assinado ao vivo com `verifik_test_webhook`.

## Recursos relacionados

- [Eventos suportados (explorador interativo)](/verifik-pt/resources/supported-events)
- [Plataforma Core (/v2/webhooks)](/verifik-pt/resources/webhooks)
- [Catálogo JSON legível por máquina](/webhooks-events-catalog.json)
