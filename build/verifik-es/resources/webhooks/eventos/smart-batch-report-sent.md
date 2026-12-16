# smart_batch_report_sent — SmartReport Enviado por Correo

> Canonical docs: https://docs.verifik.co/verifik-es/resources/webhooks/eventos/smart-batch-report-sent/
Se dispara cuando el envío por correo electrónico del PDF de un SmartReport finaliza con éxito (`status: "sent"`).

## Por qué y cuándo se dispara

- Se dispara cuando se pasó `emailTo` en `POST /v2/smart-reports/run` o al completarse `POST /v2/smart-reports/{id}/send-email`.

### Casos borde y notas operativas

- Solo se dispara cuando se solicitó envío por correo mediante `emailTo` o `/send-email`.

## Ciclo de vida del evento

**Eventos previos habituales:**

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
| Evento terminal | Sí |
| Purga efímera de retención | No |
| Campos redactados | `encryptedOcr`, `prompt` |
| Patrones de suscripción (`events`) | `smart_batch_report_sent`, `smart_batch_*`, `*` |

## Encabezados HTTP de ejemplo

```http
Content-Type: application/json
User-Agent: Verifik-Webhooks/2.0
X-Verifik-Event: smart_batch_report_sent
X-Verifik-Event-Id: evt_6b21d698eccfdc6b1f54cb7f
X-Verifik-Timestamp: 1797445800
X-Verifik-Attempt: 1
```

## Payload JSON de ejemplo

```json
{
  "type": "smart_batch_report_sent",
  "object": {
    "event": "report.sent",
    "reportId": "6b21d698eccfdc6b1f54cb90",
    "batchId": "6b21d698eccfdc6b1f54cb91",
    "templateId": "6b21d698eccfdc6b1f54cb92",
    "status": "sent",
    "recipients": [
      "compliance@yourcompany.com"
    ],
    "subject": "SmartReport: Citizen Verification Dossier — 2026-12-16",
    "messageId": "<20261216183000.1.abc123@mail.verifik.co>",
    "downloadUrl": "/v2/smart-reports/6b21d698eccfdc6b1f54cb90/download",
    "htmlUrl": "/v2/smart-reports/6b21d698eccfdc6b1f54cb90/html",
    "externalRefId": "case-12345",
    "sentAt": "2026-12-16T18:30:00.000Z"
  }
}
```

## Referencia de campos

| Ruta del campo | Tipo | Obligatorio | Descripción |
| --- | --- | --- | --- |
| `type` | `string` | Sí | Cadena exacta del tipo de evento (`smart_batch_report_sent`). |
| `object.event` | `string` | Sí | Siempre `"report.sent"`. |
| `object.reportId` | `string` | Sí | ObjectId del SmartReport. |
| `object.recipients` | `string[]` | Sí | Lista de correos destinatarios. |
| `object.messageId` | `string` | Sí | ID del mensaje de correo para trazabilidad. |
| `object.sentAt` | `string (ISO 8601)` | Sí | Marca de tiempo de envío exitoso. |

## Acciones recomendadas en tu backend

1. Registra `object.messageId` y `object.recipients` en el historial de tu caso.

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

  if (type === 'smart_batch_report_sent') {
    setImmediate(() => {
      console.log('Handled smart_batch_report_sent:', object?.reportId || object?.batchId, object?.status);
    });
  }
});
```

#### Next.js (App Router)

```typescript
import { NextRequest, NextResponse } from 'next/server';

export async function POST(req: NextRequest) {
  const { type, object } = await req.json();
  if (type === 'smart_batch_report_sent') {
    // Valida contra GET /v2/smart-reports/{id} con tu JWT antes de acciones irreversibles
    console.log('smart_batch_report_sent', object?.reportId || object?.batchId, object?.status);
  }
  return NextResponse.json({ received: true });
}
```

#### Python (FastAPI)

```python
from fastapi import BackgroundTasks, FastAPI, Request

app = FastAPI()

def process_event(obj: dict):
    print("Handled smart_batch_report_sent:", obj.get("reportId") or obj.get("batchId"), obj.get("status"))

@app.post("/webhooks/verifik-reports")
async def handle_reports(request: Request, background_tasks: BackgroundTasks):
    payload = await request.json()
    if payload.get("type") == "smart_batch_report_sent":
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

> **Agentes IA / MCP**: Puedes inspeccionar este contrato sin costo con `verifik_describe_webhook_event(eventType="smart_batch_report_sent")` y disparar una prueba en vivo con `verifik_test_webhook`.

## Recursos relacionados

- [Eventos soportados (explorador interactivo)](/verifik-es/resources/eventos-soportados)
- [Plataforma Core (/v2/webhooks)](/verifik-es/resources/webhooks)
- [Catálogo JSON legible por máquina](/webhooks-events-catalog.json)
