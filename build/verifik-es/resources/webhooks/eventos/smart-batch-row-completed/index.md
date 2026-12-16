# smart_batch_row_completed — Fila de SmartBatch Completada

> Canonical docs: https://docs.verifik.co/verifik-es/resources/webhooks/eventos/smart-batch-row-completed/
Se dispara en modo fila por fila cuando una fila individual de un lote alcanza estado terminal (`completed`, `failed` o `partial`).

## Por qué y cuándo se dispara

- Se dispara conforme cada fila completa sus pasos de verificación para procesar resultados de manera incremental antes del cierre total del lote.

### Casos borde y notas operativas

- En lotes grandes, responde `200 OK` rápido (&lt;5s) y escribe en base de datos de forma asíncrona.

## Ciclo de vida del evento

**Posibles eventos siguientes:**

- [`smart_batch_batch_completed`](/verifik-es/resources/webhooks/eventos/smart-batch-batch-completed) — SmartBatch Completado
- [`smart_batch_report_generated`](/verifik-es/resources/webhooks/eventos/smart-batch-report-generated) — PDF de SmartReport Generado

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
| Evento terminal | No |
| Purga efímera de retención | No |
| Campos redactados | `encryptedOcr`, `prompt` |
| Patrones de suscripción (`events`) | `smart_batch_row_completed`, `smart_batch_*`, `*` |

## Encabezados HTTP de ejemplo

```http
Content-Type: application/json
User-Agent: Verifik-Webhooks/2.0
X-Verifik-Event: smart_batch_row_completed
X-Verifik-Event-Id: evt_6b21d698eccfdc6b1f54cb7f
X-Verifik-Timestamp: 1797445800
X-Verifik-Attempt: 1
```

## Payload JSON de ejemplo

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

## Referencia de campos

| Ruta del campo | Tipo | Obligatorio | Descripción |
| --- | --- | --- | --- |
| `type` | `string` | Sí | Cadena exacta del tipo de evento (`smart_batch_row_completed`). |
| `object.event` | `string` | Sí | Siempre `"row.completed"`. |
| `object.batchId` | `string` | Sí | ObjectId del SmartBatch padre. |
| `object.rowIndex` | `number` | Sí | Índice base cero de la fila completada. |
| `object.status` | `string` | Sí | Resultado de la fila (`completed`, `failed` o `partial`). |
| `object.results` | `object` | Sí | Salidas por paso indexadas por secuencia. |
| `object.errors` | `array` | Sí | Lista de errores `{ step, message, code }` de pasos fallidos. |

## Acciones recomendadas en tu backend

1. Deduplica con `${object.batchId}:${object.rowIndex}:${object.status}` e ingesta cada fila verificada en tu sistema.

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
    // Valida contra GET /v2/smart-reports/{id} con tu JWT antes de acciones irreversibles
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

> **Agentes IA / MCP**: Puedes inspeccionar este contrato sin costo con `verifik_describe_webhook_event(eventType="smart_batch_row_completed")` y disparar una prueba en vivo con `verifik_test_webhook`.

## Recursos relacionados

- [Eventos soportados (explorador interactivo)](/verifik-es/resources/eventos-soportados)
- [Plataforma Core (/v2/webhooks)](/verifik-es/resources/webhooks)
- [Catálogo JSON legible por máquina](/webhooks-events-catalog.json)
