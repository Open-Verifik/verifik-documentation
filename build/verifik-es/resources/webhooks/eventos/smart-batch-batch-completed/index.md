# smart_batch_batch_completed — SmartBatch Completado

> Canonical docs: https://docs.verifik.co/verifik-es/resources/webhooks/eventos/smart-batch-batch-completed/
Se dispara una vez cuando todas las filas de un `SmartBatch` alcanzan estado terminal (`completed` o `failed`), incluyendo estadísticas y créditos consumidos.

## Por qué y cuándo se dispara

- Se dispara cuando una ejecución `SmartBatch` termina de procesar todas las filas en sus pasos encadenados.
- Las ejecuciones asíncronas de `FeatureRunner` también incluyen `runId` y `creditsSpent`.

### Casos borde y notas operativas

- Se emite una sola vez al finalizar el lote; si hay plantillas de reporte adjuntas, después llegan los eventos `smart_batch_report_generated`.

## Ciclo de vida del evento

**Eventos previos habituales:**

- [`smart_batch_row_completed`](/verifik-es/resources/webhooks/eventos/smart-batch-row-completed) — Fila de SmartBatch Completada

**Posibles eventos siguientes:**

- [`smart_batch_report_generated`](/verifik-es/resources/webhooks/eventos/smart-batch-report-generated) — PDF de SmartReport Generado
- [`smart_batch_report_generation_failed`](/verifik-es/resources/webhooks/eventos/smart-batch-report-generation-failed) — Fallo al Generar PDF de SmartReport

## Contrato de entrega, firma y reintentos

| Propiedad | Especificación |
| --- | --- |
| Pipeline | [Plataforma Core (/v2/webhooks)](/verifik-es/resources/webhooks) |
| Dominio | SmartReports y SmartBatch |
| Método HTTP y sobre | `POST` · `{ type, object }` |
| Prefijo por flujo | No (nombre exacto de producto) |
| Firma de seguridad | Las entregas smart_batch_* aún no incluyen X-Verifik-Signature — usa HTTPS, protege tu URL con un token secreto y valida el estado mediante GET /v2/smart-reports/\{reportId\} o GET /v2/smart-batches/\{batchId\}. |
| Clave de idempotencia | `X-Verifik-Event-Id` |
| Política de reintentos | Hasta 6 reintentos: 1h → 1h → 2h → 2h → 6h → 12h (redondeado al múltiplo de 10 minutos más cercano). Responde HTTP 2xx en menos de 5000 ms. |
| Timeout predeterminado | `5000 ms` |
| Evento terminal | Sí |
| Purga efímera de retención | No |
| Campos redactados | `encryptedOcr`, `prompt` |
| Patrones de suscripción (`events`) | `smart_batch_batch_completed`, `smart_batch_*`, `*` |

## Encabezados HTTP de ejemplo

```http
Content-Type: application/json
User-Agent: Verifik-Webhooks/2.0
X-Verifik-Event: smart_batch_batch_completed
X-Verifik-Event-Id: evt_6b21d698eccfdc6b1f54cb7f
X-Verifik-Timestamp: 1797445800
X-Verifik-Attempt: 1
```

## Payload JSON de ejemplo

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

## Referencia de campos

| Ruta del campo | Tipo | Obligatorio | Descripción |
| --- | --- | --- | --- |
| `type` | `string` | Sí | Cadena exacta del tipo de evento (`smart_batch_batch_completed`). |
| `object.event` | `string` | Sí | Siempre `"batch.completed"`. |
| `object.batchId` | `string` | Sí | ObjectId del SmartBatch. |
| `object.status` | `string` | Sí | Estado terminal del lote (`completed` o `failed`). |
| `object.stats` | `object` | Sí | Contadores agregados (`totalRows`, `completedRows`, `failedRows`, `partialRows`). |
| `object.creditsSpent` | `number` | No | Total de créditos Verifik consumidos. |

## Acciones recomendadas en tu backend

1. Revisa `object.stats.failedRows` y `object.stats.partialRows`; ejecuta `POST /v2/smart-batches/{batchId}/retry-failed` si es necesario.

## Ejemplos de receptor

#### Node.js (Express)

```javascript
import express from 'express';

const app = express();
app.use(express.json({ limit: '2mb' }));
const seen = new Set(); // Usa Redis o BD en producción

app.post('/webhooks/verifik-reports', (req, res) => {
  const { type, object } = req.body ?? {};
  const key = `${type}:${object?.reportId || object?.batchId}:${object?.status || ''}`;
  if (seen.has(key)) return res.status(200).json({ received: true, duplicate: true });
  seen.add(key);

  // Responde 200 OK en menos de 5s y procesa en segundo plano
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
    // Valida contra GET /v2/smart-reports/{id} con tu JWT antes de acciones irreversibles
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

## Probar este evento

Envía una entrega de prueba firmada usando `POST https://api.verifik.co/v2/webhooks/test`:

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

> **Agentes IA / MCP**: Puedes inspeccionar este contrato sin costo con `verifik_describe_webhook_event(eventType="smart_batch_batch_completed")` y disparar una prueba en vivo con `verifik_test_webhook`.

## Recursos relacionados

- [Eventos soportados (explorador interactivo)](/verifik-es/resources/eventos-soportados)
- [Plataforma Core (/v2/webhooks)](/verifik-es/resources/webhooks)
- [Catálogo JSON legible por máquina](/webhooks-events-catalog.json)
