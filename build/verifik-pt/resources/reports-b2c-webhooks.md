# Webhooks Reports B2C (`/v3/reports-b2c/webhooks`)

> Referência de /v3/reports-b2c/webhooks — eventos de pedidos e pacotes, verificação HMAC-SHA256 em JSON canônico, rotação com segredo duplo e logs de entrega.
> Canonical docs: https://docs.verifik.co/verifik-pt/resources/reports-b2c-webhooks/

O Reports B2C opera um pipeline de webhooks dedicado para revendedores e lojas, cobrindo pedidos de relatórios, compras de pacotes pré-pagos, exportações de PDF e eventos de link compartilhado.

---

## Endpoints de gerenciamento

Todos os endpoints exigem um cabeçalho válido `Authorization: Bearer <token>` da Verifik.

| Método | Endpoint | Descrição |
| --- | --- | --- |
| `GET` | `/v3/reports-b2c/webhooks` | Listar webhooks Reports B2C configurados |
| `POST` | `/v3/reports-b2c/webhooks` | Criar webhook (retorna uma única vez o `secret` iniciado por `whsec_`) |
| `PATCH` | `/v3/reports-b2c/webhooks/:id` | Atualizar `url`, `events`, `isActive` ou `description` |
| `DELETE` | `/v3/reports-b2c/webhooks/:id` | Excluir um webhook |
| `POST` | `/v3/reports-b2c/webhooks/:id/rotate-secret` | Rotacionar o segredo de assinatura com período de carência de 24 horas |
| `POST` | `/v3/reports-b2c/webhooks/:id/test` | Enviar uma entrega assinada `webhook.test` para validar seu endpoint |
| `GET` | `/v3/reports-b2c/webhooks/:id/deliveries` | Listar tentativas recentes de entrega e respostas HTTP |

---

## Eventos assináveis

Passe `"events": ["*"]` (padrão) para receber todos os eventos de ciclo de vida, ou assine um subconjunto específico. Clique em qualquer linha para inspecionar o envelope JSON canônico, cabeçalhos, campos e exemplo de verificação:

| Tipo de evento | Quando dispara | Referência (.md) |
| --- | --- | --- |
| `order.created` | Fired when a new Reports B2C report order is created via storefront checkout or reseller API. | [order.created](https://docs.verifik.co/verifik-pt/resources/webhooks/events/reports-b2c-order-created.md) |
| `order.paid` | Fired when payment (or prepaid pack credit redemption) succeeds for a Reports B2C order. | [order.paid](https://docs.verifik.co/verifik-pt/resources/webhooks/events/reports-b2c-order-paid.md) |
| `order.running` | Fired when Verifik begins querying official sources for the modules included in a paid Reports B2C order. | [order.running](https://docs.verifik.co/verifik-pt/resources/webhooks/events/reports-b2c-order-running.md) |
| `order.completed` | Terminal success event emitted when all report modules in a Reports B2C order finish cleanly. | [order.completed](https://docs.verifik.co/verifik-pt/resources/webhooks/events/reports-b2c-order-completed.md) |
| `order.partial` | Fired when a report finishes with most modules succeeded but one or more secondary official sources were temporarily unavailable. | [order.partial](https://docs.verifik.co/verifik-pt/resources/webhooks/events/reports-b2c-order-partial.md) |
| `order.updated` | Fired when an existing Reports B2C order's metadata, refreshed module data, or delivery state is updated. | [order.updated](https://docs.verifik.co/verifik-pt/resources/webhooks/events/reports-b2c-order-updated.md) |
| `order.failed` | Terminal failure event emitted when report generation fails across required official sources. | [order.failed](https://docs.verifik.co/verifik-pt/resources/webhooks/events/reports-b2c-order-failed.md) |
| `order.refunded` | Terminal event emitted when a Reports B2C order payment is refunded or its redeemed pack credit is reversed. | [order.refunded](https://docs.verifik.co/verifik-pt/resources/webhooks/events/reports-b2c-order-refunded.md) |
| `order.expired` | Terminal event emitted when an unpaid or abandoned Reports B2C order expires before completion. | [order.expired](https://docs.verifik.co/verifik-pt/resources/webhooks/events/reports-b2c-order-expired.md) |
| `order.pdf_exported` | Fired when the downloadable PDF file for a completed Reports B2C order finishes generating. | [order.pdf_exported](https://docs.verifik.co/verifik-pt/resources/webhooks/events/reports-b2c-order-pdf-exported.md) |
| `order.share_link_created` | Fired when a tokenized public/shareable link is created for a Reports B2C order. | [order.share_link_created](https://docs.verifik.co/verifik-pt/resources/webhooks/events/reports-b2c-order-share-link-created.md) |
| `order.share_link_revoked` | Fired when a previously issued tokenized share link for a Reports B2C order is revoked. | [order.share_link_revoked](https://docs.verifik.co/verifik-pt/resources/webhooks/events/reports-b2c-order-share-link-revoked.md) |
| `pack_order.paid` | Fired when a prepaid report pack purchase succeeds and report credits are granted to the customer. | [pack_order.paid](https://docs.verifik.co/verifik-pt/resources/webhooks/events/reports-b2c-pack-order-paid.md) |
| `pack_order.expired` | Fired when an unpaid prepaid report pack checkout expires before payment settlement. | [pack_order.expired](https://docs.verifik.co/verifik-pt/resources/webhooks/events/reports-b2c-pack-order-expired.md) |
| `webhook.test` | Synthetic signed test delivery emitted by `POST /v3/reports-b2c/webhooks/:id/test` to verify connectivity and canonical JSON HMAC-SHA256 verification. | [webhook.test](https://docs.verifik.co/verifik-pt/resources/webhooks/events/reports-b2c-webhook-test.md) |

---

## Verificação de assinatura (JSON canônico HMAC-SHA256)

Toda entrega de webhook do Reports B2C inclui os seguintes cabeçalhos:

| Cabeçalho | Descrição |
| --- | --- |
| `User-Agent` | `Verifik-Reports-Webhooks/3.0` |
| `X-Timestamp` | Timestamp Unix (segundos) — aplique janela anti-replay de **300 segundos** |
| `X-Signature-V2` | **Recomendado:** `HMAC-SHA256(secret, canonicalJson(payload))` — JSON UTF-8 compacto com chaves ordenadas recursivamente |
| `X-Signature-V2-Previous` | Presente durante a janela de rotação de 24h; `HMAC-SHA256(previousSecret, canonicalJson(payload))` |
| `X-Signature-Simple` | `HMAC-SHA256(secret, "${timestamp}:${entityId}:${status}:${webhookType}")` |
| `X-Signature` | `HMAC-SHA256(secret, rawBodyUtf8)` |

### Política de entrega e tentativas
- **Timeout**: `5000` ms por tentativa.
- **Tentativas**: até **3 tentativas** no total (entrega inicial + retentativas após `15s` e `60s`).
- **Segurança**: endpoints de produção devem usar HTTPS e passar pela validação SSRF.

#### Node.js (Canonical JSON)

```javascript
const crypto = require('crypto');

function canonicalJson(value) {
  if (Array.isArray(value)) {
    return `[${value.map((v) => (v === undefined ? 'null' : canonicalJson(v))).join(',')}]`;
  }
  if (value && typeof value === 'object') {
    const keys = Object.keys(value)
      .filter((k) => value[k] !== undefined)
      .sort();
    return `{${keys.map((k) => `${JSON.stringify(k)}:${canonicalJson(value[k])}`).join(',')}}`;
  }
  return JSON.stringify(value ?? null);
}

function verifyReportsB2cWebhook(payload, headers, secret) {
  const ts = Number(headers['x-timestamp']);
  if (!Number.isFinite(ts) || Math.abs(Math.floor(Date.now() / 1000) - ts) > 300) {
    return false;
  }
  const expected = crypto
    .createHmac('sha256', secret)
    .update(canonicalJson(payload), 'utf8')
    .digest('hex');

  const candidates = [headers['x-signature-v2'], headers['x-signature-v2-previous']].filter(Boolean);
  return candidates.some((sig) => {
    const a = Buffer.from(expected, 'utf8');
    const b = Buffer.from(String(sig).trim().toLowerCase(), 'utf8');
    return a.length === b.length && crypto.timingSafeEqual(a, b);
  });
}
```

#### Python (Canonical JSON)

```python
import hashlib
import hmac
import json
import time

def verify_reports_b2c_webhook(payload: dict, headers: dict, secret: str) -> bool:
    ts = int(headers.get("x-timestamp", "0"))
    if abs(int(time.time()) - ts) > 300:
        return False

    canonical = json.dumps(payload, sort_keys=True, separators=(",", ":"), ensure_ascii=False)
    expected = hmac.new(secret.encode("utf-8"), canonical.encode("utf-8"), hashlib.sha256).hexdigest()

    for header_name in ("x-signature-v2", "x-signature-v2-previous"):
        candidate = headers.get(header_name)
        if candidate and hmac.compare_digest(expected, candidate.strip().lower()):
            return True
    return False
```

---

## Recursos relacionados

- [Visão geral dos Webhooks](/verifik-pt/resources/webhooks) — Comparação completa dos 3 pipelines
- [Webhooks do SmartReports](/verifik-pt/resources/smart-reports-webhooks) — Callbacks SmartBatch e SmartReports em `/v2/webhooks`
- [Webhooks SmartAccess Auth](/verifik-pt/access/users-sessions-webhooks) — `/v3/auth/webhooks`
