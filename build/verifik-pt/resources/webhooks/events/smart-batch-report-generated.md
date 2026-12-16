# smart_batch_report_generated — SmartReport PDF Generated

> Canonical docs: https://docs.verifik.co/verifik-pt/resources/webhooks/events/smart-batch-report-generated/
Fired when a SmartReport PDF finishes rendering (`status: "generated"`), providing download paths and optional `verificationScore`.

## Por que e quando dispara

- Triggered after `POST /v2/smart-reports/run`, `POST /v2/smart-reports/{id}/generate`, or async batch report finalization succeeds.
- Delivered to `report.webhookUrl` override if provided, otherwise `batchConfiguration.notification.webhookUrl`.

### Casos de borda e notas operacionais

- 5-second HTTP timeout; retries follow `[60, 60, 120, 120, 360, 720]` minute intervals.

## Ciclo de vida do evento

**Eventos anteriores típicos:**

- [`smart_batch_batch_completed`](/verifik-pt/resources/webhooks/events/smart-batch-batch-completed) — SmartBatch Completed

**Possíveis próximos eventos:**

- [`smart_batch_report_sent`](/verifik-pt/resources/webhooks/events/smart-batch-report-sent) — SmartReport Email Sent
- [`smart_batch_report_delivery_failed`](/verifik-pt/resources/webhooks/events/smart-batch-report-delivery-failed) — SmartReport Email Delivery Failed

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
| Evento terminal | Sim |
| Expurgo efêmero de retenção | Não |
| Campos ocultados | `encryptedOcr`, `prompt` |
| Padrões `events` compatíveis | `smart_batch_report_generated`, `smart_batch_*`, `*` |

## Cabeçalhos HTTP de exemplo

```http
Content-Type: application/json
User-Agent: Verifik-Webhooks/2.0
X-Verifik-Event: smart_batch_report_generated
X-Verifik-Event-Id: evt_6b21d698eccfdc6b1f54cb7f
X-Verifik-Timestamp: 1797445800
X-Verifik-Attempt: 1
```

## Payload JSON de exemplo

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

## Referência de campos

| Caminho do campo | Tipo | Obrigatório | Descrição |
| --- | --- | --- | --- |
| `type` | `string` | Sim | Exact event type string (`smart_batch_report_generated`). |
| `object.event` | `string` | Sim | Always `"report.generated"`. |
| `object.reportId` | `string` | Sim | SmartReport ObjectId. |
| `object.batchId` | `string` | Sim | Associated SmartBatch ObjectId. |
| `object.downloadUrl` | `string` | Sim | Relative API path to download the rendered PDF binary with your Bearer JWT. |
| `object.htmlUrl` | `string` | Sim | Relative API path to fetch HTML + score JSON. |
| `object.verificationScore` | `object` | Não | Verification score summary (`score`, `verdict`, `coverage`, `profile`). |
| `object.externalRefId` | `string` | Não | Caller-supplied correlation ID. |

## Ações recomendadas no backend

1. Return HTTP `200 OK` within `5000 ms`, then download the PDF asynchronously using `GET https://api.verifik.co${object.downloadUrl}`.
2. Validate `object.reportId` and `object.externalRefId` against `GET /v2/smart-reports/{reportId}` because `smart_batch_*` does not currently send `X-Verifik-Signature`.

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
    // Valide via GET /v2/smart-reports/{id} com seu JWT antes de ações irreversíveis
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

> **Agentes de IA / MCP**: Inspecione este contrato sem custo com `verifik_describe_webhook_event(eventType="smart_batch_report_generated")` e envie um teste assinado ao vivo com `verifik_test_webhook`.

## Recursos relacionados

- [Eventos suportados (explorador interativo)](/verifik-pt/resources/supported-events)
- [Plataforma Core (/v2/webhooks)](/verifik-pt/resources/webhooks)
- [Catálogo JSON legível por máquina](/webhooks-events-catalog.json)
