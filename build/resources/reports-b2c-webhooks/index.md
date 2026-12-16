# Reports B2C Webhooks (`/v3/reports-b2c/webhooks`)

> Reference for /v3/reports-b2c/webhooks — order and pack lifecycle events, canonical JSON HMAC-SHA256 verification, dual-secret rotation, and delivery logs.
> Canonical docs: https://docs.verifik.co/resources/reports-b2c-webhooks/

Reports B2C operates a dedicated webhook pipeline for reseller and storefront integrations covering report orders, prepaid pack purchases, PDF exports, and share-link events.

---

## Management Endpoints

All endpoints require a valid Verifik `Authorization: Bearer <token>` header.

| Method | Endpoint | Description |
| --- | --- | --- |
| `GET` | `/v3/reports-b2c/webhooks` | List configured Reports B2C webhooks |
| `POST` | `/v3/reports-b2c/webhooks` | Create a webhook (returns one-time `secret` starting with `whsec_`) |
| `PATCH` | `/v3/reports-b2c/webhooks/:id` | Update `url`, `events`, `isActive`, or `description` |
| `DELETE` | `/v3/reports-b2c/webhooks/:id` | Delete a webhook |
| `POST` | `/v3/reports-b2c/webhooks/:id/rotate-secret` | Rotate signing secret with a 24-hour dual-secret grace period |
| `POST` | `/v3/reports-b2c/webhooks/:id/test` | Send a signed `webhook.test` delivery to verify your endpoint |
| `GET` | `/v3/reports-b2c/webhooks/:id/deliveries` | List recent delivery attempts and HTTP responses |

---

## Subscribable Events

Pass `"events": ["*"]` (default) to receive all lifecycle events, or subscribe to a specific subset. Click any row to inspect its exact canonical JSON envelope, headers, fields, and verification snippet:

| Event Type | When It Fires | Reference (.md) |
| --- | --- | --- |
| `order.created` | Fired when a new Reports B2C report order is created via storefront checkout or reseller API. | [order.created](https://docs.verifik.co/resources/webhooks/events/reports-b2c-order-created.md) |
| `order.paid` | Fired when payment (or prepaid pack credit redemption) succeeds for a Reports B2C order. | [order.paid](https://docs.verifik.co/resources/webhooks/events/reports-b2c-order-paid.md) |
| `order.running` | Fired when Verifik begins querying official sources for the modules included in a paid Reports B2C order. | [order.running](https://docs.verifik.co/resources/webhooks/events/reports-b2c-order-running.md) |
| `order.completed` | Terminal success event emitted when all report modules in a Reports B2C order finish cleanly. | [order.completed](https://docs.verifik.co/resources/webhooks/events/reports-b2c-order-completed.md) |
| `order.partial` | Fired when a report finishes with most modules succeeded but one or more secondary official sources were temporarily unavailable. | [order.partial](https://docs.verifik.co/resources/webhooks/events/reports-b2c-order-partial.md) |
| `order.updated` | Fired when an existing Reports B2C order's metadata, refreshed module data, or delivery state is updated. | [order.updated](https://docs.verifik.co/resources/webhooks/events/reports-b2c-order-updated.md) |
| `order.failed` | Terminal failure event emitted when report generation fails across required official sources. | [order.failed](https://docs.verifik.co/resources/webhooks/events/reports-b2c-order-failed.md) |
| `order.refunded` | Terminal event emitted when a Reports B2C order payment is refunded or its redeemed pack credit is reversed. | [order.refunded](https://docs.verifik.co/resources/webhooks/events/reports-b2c-order-refunded.md) |
| `order.expired` | Terminal event emitted when an unpaid or abandoned Reports B2C order expires before completion. | [order.expired](https://docs.verifik.co/resources/webhooks/events/reports-b2c-order-expired.md) |
| `order.pdf_exported` | Fired when the downloadable PDF file for a completed Reports B2C order finishes generating. | [order.pdf_exported](https://docs.verifik.co/resources/webhooks/events/reports-b2c-order-pdf-exported.md) |
| `order.share_link_created` | Fired when a tokenized public/shareable link is created for a Reports B2C order. | [order.share_link_created](https://docs.verifik.co/resources/webhooks/events/reports-b2c-order-share-link-created.md) |
| `order.share_link_revoked` | Fired when a previously issued tokenized share link for a Reports B2C order is revoked. | [order.share_link_revoked](https://docs.verifik.co/resources/webhooks/events/reports-b2c-order-share-link-revoked.md) |
| `pack_order.paid` | Fired when a prepaid report pack purchase succeeds and report credits are granted to the customer. | [pack_order.paid](https://docs.verifik.co/resources/webhooks/events/reports-b2c-pack-order-paid.md) |
| `pack_order.expired` | Fired when an unpaid prepaid report pack checkout expires before payment settlement. | [pack_order.expired](https://docs.verifik.co/resources/webhooks/events/reports-b2c-pack-order-expired.md) |
| `webhook.test` | Synthetic signed test delivery emitted by `POST /v3/reports-b2c/webhooks/:id/test` to verify connectivity and canonical JSON HMAC-SHA256 verification. | [webhook.test](https://docs.verifik.co/resources/webhooks/events/reports-b2c-webhook-test.md) |

---

## Signature Verification (Canonical JSON HMAC-SHA256)

Every Reports B2C webhook delivery includes these headers:

| Header | Description |
| --- | --- |
| `User-Agent` | `Verifik-Reports-Webhooks/3.0` |
| `X-Timestamp` | Unix timestamp (seconds) — enforce a **300-second** replay tolerance window |
| `X-Signature-V2` | **Recommended:** `HMAC-SHA256(secret, canonicalJson(payload))` — recursively key-sorted compact UTF-8 JSON |
| `X-Signature-V2-Previous` | Present during a 24-hour secret rotation window; `HMAC-SHA256(previousSecret, canonicalJson(payload))` |
| `X-Signature-Simple` | `HMAC-SHA256(secret, "${timestamp}:${entityId}:${status}:${webhookType}")` |
| `X-Signature` | `HMAC-SHA256(secret, rawBodyUtf8)` |

### Delivery & Retry Policy
- **Timeout**: `5000` ms per attempt.
- **Attempts**: Up to **3 attempts** total (initial delivery + retries after `15s` and `60s`).
- **Security**: Production endpoints must use HTTPS and pass SSRF validation.

#### Node.js (Canonical JSON Verification)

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

#### Python (Canonical JSON Verification)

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

## Related Resources

- [Webhooks Overview](/resources/webhooks) — Full 3-pipeline comparison
- [SmartReports Webhooks](/resources/smart-reports-webhooks) — Core `/v2/webhooks` SmartBatch & SmartReports callbacks
- [SmartAccess Auth Webhooks](/access/users-sessions-webhooks) — `/v3/auth/webhooks`
