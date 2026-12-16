# order.completed — Reports B2C: Order Completed

> Canonical docs: https://docs.verifik.co/verifik-pt/resources/webhooks/events/reports-b2c-order-completed/
Terminal success event emitted when all report modules in a Reports B2C order finish cleanly.

## Por que e quando dispara

- Triggered when every verification module succeeds and the final report payload is ready for viewing or PDF export.

### Casos de borda e notas operacionais

- Check `is_sandbox` / `environment` to ensure test orders do not trigger production fulfillment emails.

## Ciclo de vida do evento

**Eventos anteriores típicos:**

- [`order.running`](/verifik-pt/resources/webhooks/events/reports-b2c-order-running) — Reports B2C: Order Running

**Possíveis próximos eventos:**

- [`order.pdf_exported`](/verifik-pt/resources/webhooks/events/reports-b2c-order-pdf-exported) — Reports B2C: PDF Exported
- [`order.share_link_created`](/verifik-pt/resources/webhooks/events/reports-b2c-order-share-link-created) — Reports B2C: Share Link Created

## Contrato de entrega, assinatura e tentativas

| Propriedade | Especificação |
| --- | --- |
| Pipeline | [Reports B2C (/v3/reports-b2c/webhooks)](/verifik-pt/resources/reports-b2c-webhooks) |
| Domínio | Pedidos e Pacotes Reports B2C |
| Método HTTP e envelope | `POST` · `{ event_id, webhook_type, status, order_id, pack_order_id, product_code, plate, environment, is_sandbox, external_ref_id, created_at, timestamp, data }` |
| Prefixado por fluxo | Não (nome exato do evento de produto) |
| Verificação de assinatura | Recommended: X-Signature-V2 = HMAC-SHA256(secret, canonicalJson(payload)) with 300s X-Timestamp replay check (X-Signature-V2-Previous emitted during 24h rotation). Also includes X-Signature-Simple and X-Signature. |
| Chave de idempotência | `event_id (in JSON body)` |
| Política de tentativas | Up to 3 attempts total: initial delivery + retries after 15s and 60s. HTTPS + SSRF validation enforced in production. |
| Timeout padrão | `5000 ms` |
| Evento terminal | Sim |
| Expurgo efêmero de retenção | Não |
| Campos ocultados | Nenhum |
| Padrões `events` compatíveis | `order.completed`, `*` |

## Cabeçalhos HTTP de exemplo

```http
Content-Type: application/json; charset=utf-8
User-Agent: Verifik-Reports-Webhooks/3.0
X-Timestamp: 1797445800
X-Signature-V2: e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855
X-Signature-Simple: a591a6d40bf420404a011733cfb7b190d62c65bf0bcda32b57b277d9ad9f146e
X-Signature: 7d865e959b2466918c9863afca942d0fb89d7c9ac0c99bafc3749504ded97730
```

## Payload JSON de exemplo

```json
{
  "event_id": "9b1deb4d-3b7d-4bad-9bdd-2b0d7b3dcb6d",
  "webhook_type": "order.completed",
  "status": "completed",
  "order_id": "6b21d698eccfdc6b1f54cb94",
  "pack_order_id": null,
  "product_code": "co_vehicle_full",
  "plate": "KLM482",
  "environment": "live",
  "is_sandbox": false,
  "external_ref_id": "storefront-ord-2026-0842",
  "created_at": 1797445800,
  "timestamp": 1797445800,
  "data": {
    "orderId": "6b21d698eccfdc6b1f54cb94",
    "status": "completed",
    "modulesSucceeded": 6,
    "modulesTotal": 6,
    "completedAt": "2026-12-16T18:30:00.000Z"
  }
}
```

## Referência de campos

| Caminho do campo | Tipo | Obrigatório | Descrição |
| --- | --- | --- | --- |
| `event_id` | `string (UUID)` | Sim | Unique event UUID shared across retries for idempotent deduplication. |
| `webhook_type` | `string` | Sim | Always `"order.completed"` for this event. |
| `status` | `string` | Sim | Current order or pack status (`"completed"`). |
| `order_id` | `string | null` | Sim | Reports B2C order ObjectId (null for pack orders and test pings). |
| `pack_order_id` | `string | null` | Não | Prepaid pack order ObjectId (populated for `pack_order.*` events). |
| `environment` | `string` | Sim | `live` or `sandbox` execution environment. |
| `timestamp` | `number` | Sim | Unix timestamp (seconds) matching `X-Timestamp`. |
| `data.modulesSucceeded` | `number` | Não | Count of modules that completed cleanly. |
| `data.completedAt` | `string (ISO 8601)` | Não | Completion timestamp. |

## Ações recomendadas no backend

1. Deliver the report link or notify the buyer that their full report is ready.

## Exemplos de implementação do receptor

#### Node.js (Express)

```javascript
import crypto from 'node:crypto';
import express from 'express';

const app = express();
app.use(express.json({ limit: '1mb' }));

const WEBHOOK_SECRET = process.env.VERIFIK_REPORTS_B2C_WEBHOOK_SECRET;
const seenEventIds = new Set(); // Use Redis ou banco de dados em produção

function canonicalJson(value) {
  if (Array.isArray(value)) return `[${value.map((v) => (v === undefined ? 'null' : canonicalJson(v))).join(',')}]`;
  if (value && typeof value === 'object') {
    const keys = Object.keys(value).filter((k) => value[k] !== undefined).sort();
    return `{${keys.map((k) => `${JSON.stringify(k)}:${canonicalJson(value[k])}`).join(',')}}`;
  }
  return JSON.stringify(value ?? null);
}

function verifySignature(payload, headers, secret) {
  const ts = Number(headers['x-timestamp']);
  if (!Number.isFinite(ts) || Math.abs(Math.floor(Date.now() / 1000) - ts) > 300) return false;
  const expected = crypto.createHmac('sha256', secret).update(canonicalJson(payload), 'utf8').digest('hex');
  return [headers['x-signature-v2'], headers['x-signature-v2-previous']].filter(Boolean).some((sig) => {
    const a = Buffer.from(expected, 'utf8');
    const b = Buffer.from(String(sig).trim().toLowerCase(), 'utf8');
    return a.length === b.length && crypto.timingSafeEqual(a, b);
  });
}

app.post('/webhooks/verifik-reports-b2c', (req, res) => {
  if (!verifySignature(req.body, req.headers, WEBHOOK_SECRET)) {
    return res.status(401).json({ error: 'Invalid signature' });
  }
  if (seenEventIds.has(req.body.event_id)) {
    return res.status(200).json({ received: true, duplicate: true });
  }
  seenEventIds.add(req.body.event_id);

  if (req.body.webhook_type === 'order.completed') {
    console.log('Handled order.completed:', req.body.order_id || req.body.pack_order_id, req.body.status);
  }
  return res.status(200).json({ received: true });
});
```

#### Next.js (App Router)

```typescript
import crypto from 'node:crypto';
import { NextRequest, NextResponse } from 'next/server';

const SECRET = process.env.VERIFIK_REPORTS_B2C_WEBHOOK_SECRET ?? '';

function canonicalJson(v: unknown): string {
  if (Array.isArray(v)) return `[${v.map((x) => (x === undefined ? 'null' : canonicalJson(x))).join(',')}]`;
  if (v && typeof v === 'object') {
    const rec = v as Record<string, unknown>;
    const keys = Object.keys(rec).filter((k) => rec[k] !== undefined).sort();
    return `{${keys.map((k) => `${JSON.stringify(k)}:${canonicalJson(rec[k])}`).join(',')}}`;
  }
  return JSON.stringify(v ?? null);
}

export async function POST(req: NextRequest) {
  const payload = await req.json();
  const ts = Number(req.headers.get('x-timestamp'));
  if (!Number.isFinite(ts) || Math.abs(Math.floor(Date.now() / 1000) - ts) > 300) {
    return NextResponse.json({ error: 'Expired timestamp' }, { status: 401 });
  }
  const expected = crypto.createHmac('sha256', SECRET).update(canonicalJson(payload), 'utf8').digest('hex');
  const sigs = [req.headers.get('x-signature-v2'), req.headers.get('x-signature-v2-previous')].filter(Boolean) as string[];
  const valid = sigs.some((sig) => {
    const a = Buffer.from(expected, 'utf8');
    const b = Buffer.from(sig.trim().toLowerCase(), 'utf8');
    return a.length === b.length && crypto.timingSafeEqual(a, b);
  });
  if (!valid) return NextResponse.json({ error: 'Invalid signature' }, { status: 401 });

  if (payload.webhook_type === 'order.completed') {
    console.log('order.completed', payload.event_id, payload.order_id || payload.pack_order_id);
  }
  return NextResponse.json({ received: true });
}
```

#### Python (FastAPI)

```python
import hashlib
import hmac
import json
import os
import time
from fastapi import FastAPI, HTTPException, Request

app = FastAPI()
SECRET = os.environ["VERIFIK_REPORTS_B2C_WEBHOOK_SECRET"]
PROCESSED: set[str] = set()

@app.post("/webhooks/verifik-reports-b2c")
async def handle_reports_b2c(request: Request):
    payload = await request.json()
    ts = int(request.headers.get("x-timestamp", "0"))
    if abs(int(time.time()) - ts) > 300:
        raise HTTPException(status_code=401, detail="Expired timestamp")

    canonical = json.dumps(payload, sort_keys=True, separators=(",", ":"), ensure_ascii=False)
    expected = hmac.new(SECRET.encode("utf-8"), canonical.encode("utf-8"), hashlib.sha256).hexdigest()
    candidates = [request.headers.get("x-signature-v2"), request.headers.get("x-signature-v2-previous")]
    if not any(c and hmac.compare_digest(expected, c.strip().lower()) for c in candidates):
        raise HTTPException(status_code=401, detail="Invalid signature")

    event_id = payload.get("event_id")
    if event_id in PROCESSED:
        return {"received": True, "duplicate": True}
    PROCESSED.add(event_id)

    if payload.get("webhook_type") == "order.completed":
        print("Handled order.completed:", payload.get("order_id") or payload.get("pack_order_id"))
    return {"received": True}
```

## Testar este evento

Envie uma entrega de teste assinada usando `POST https://api.verifik.co/v3/reports-b2c/webhooks/:id/test`:

```bash
curl -X POST "https://api.verifik.co/v3/reports-b2c/webhooks/<WEBHOOK_ID>/test" \
  -H "Authorization: Bearer $VERIFIK_API_TOKEN" \
  -H "Content-Type: application/json"
```

> **Agentes de IA / MCP**: Inspecione este contrato sem custo com `verifik_describe_webhook_event(eventType="order.completed")` e envie um teste assinado ao vivo com `verifik_test_webhook`.

## Recursos relacionados

- [Eventos suportados (explorador interativo)](/verifik-pt/resources/supported-events)
- [Reports B2C (/v3/reports-b2c/webhooks)](/verifik-pt/resources/reports-b2c-webhooks)
- [Catálogo JSON legível por máquina](/webhooks-events-catalog.json)
