# Webhooks Reports B2C (`/v3/reports-b2c/webhooks`)

> Référence de /v3/reports-b2c/webhooks — événements de commandes et packs, vérification HMAC-SHA256 sur JSON canonique, rotation double secret et journaux de livraison.
> Canonical docs: https://docs.verifik.co/verifik-fr/resources/reports-b2c-webhooks/

Reports B2C dispose d'un pipeline webhook dédié aux revendeurs et boutiques couvrant les commandes de rapports, les achats de packs prépayés, les exports PDF et les liens de partage.

---

## Endpoints de gestion

Tous les endpoints requièrent un en-tête Verifik valide `Authorization: Bearer <token>`.

| Méthode | Endpoint | Description |
| --- | --- | --- |
| `GET` | `/v3/reports-b2c/webhooks` | Lister les webhooks Reports B2C configurés |
| `POST` | `/v3/reports-b2c/webhooks` | Créer un webhook (renvoie une seule fois un `secret` commençant par `whsec_`) |
| `PATCH` | `/v3/reports-b2c/webhooks/:id` | Mettre à jour `url`, `events`, `isActive` ou `description` |
| `DELETE` | `/v3/reports-b2c/webhooks/:id` | Supprimer un webhook |
| `POST` | `/v3/reports-b2c/webhooks/:id/rotate-secret` | Faire tourner le secret de signature avec une période de grâce double secret de 24 h |
| `POST` | `/v3/reports-b2c/webhooks/:id/test` | Envoyer une livraison signée `webhook.test` pour vérifier votre endpoint |
| `GET` | `/v3/reports-b2c/webhooks/:id/deliveries` | Lister les tentatives de livraison récentes et les réponses HTTP |

---

## Événements disponibles à l'abonnement

Passez `"events": ["*"]` (par défaut) pour recevoir tous les événements du cycle de vie, ou abonnez-vous à un sous-ensemble précis. Cliquez sur une ligne pour inspecter l'enveloppe JSON canonique exacte, les en-têtes, les champs et le code de vérification :

| Type d'événement | Déclenchement | Référence (.md) |
| --- | --- | --- |
| `order.created` | Fired when a new Reports B2C report order is created via storefront checkout or reseller API. | [order.created](https://docs.verifik.co/verifik-fr/resources/webhooks/events/reports-b2c-order-created.md) |
| `order.paid` | Fired when payment (or prepaid pack credit redemption) succeeds for a Reports B2C order. | [order.paid](https://docs.verifik.co/verifik-fr/resources/webhooks/events/reports-b2c-order-paid.md) |
| `order.running` | Fired when Verifik begins querying official sources for the modules included in a paid Reports B2C order. | [order.running](https://docs.verifik.co/verifik-fr/resources/webhooks/events/reports-b2c-order-running.md) |
| `order.completed` | Terminal success event emitted when all report modules in a Reports B2C order finish cleanly. | [order.completed](https://docs.verifik.co/verifik-fr/resources/webhooks/events/reports-b2c-order-completed.md) |
| `order.partial` | Fired when a report finishes with most modules succeeded but one or more secondary official sources were temporarily unavailable. | [order.partial](https://docs.verifik.co/verifik-fr/resources/webhooks/events/reports-b2c-order-partial.md) |
| `order.updated` | Fired when an existing Reports B2C order's metadata, refreshed module data, or delivery state is updated. | [order.updated](https://docs.verifik.co/verifik-fr/resources/webhooks/events/reports-b2c-order-updated.md) |
| `order.failed` | Terminal failure event emitted when report generation fails across required official sources. | [order.failed](https://docs.verifik.co/verifik-fr/resources/webhooks/events/reports-b2c-order-failed.md) |
| `order.refunded` | Terminal event emitted when a Reports B2C order payment is refunded or its redeemed pack credit is reversed. | [order.refunded](https://docs.verifik.co/verifik-fr/resources/webhooks/events/reports-b2c-order-refunded.md) |
| `order.expired` | Terminal event emitted when an unpaid or abandoned Reports B2C order expires before completion. | [order.expired](https://docs.verifik.co/verifik-fr/resources/webhooks/events/reports-b2c-order-expired.md) |
| `order.pdf_exported` | Fired when the downloadable PDF file for a completed Reports B2C order finishes generating. | [order.pdf_exported](https://docs.verifik.co/verifik-fr/resources/webhooks/events/reports-b2c-order-pdf-exported.md) |
| `order.share_link_created` | Fired when a tokenized public/shareable link is created for a Reports B2C order. | [order.share_link_created](https://docs.verifik.co/verifik-fr/resources/webhooks/events/reports-b2c-order-share-link-created.md) |
| `order.share_link_revoked` | Fired when a previously issued tokenized share link for a Reports B2C order is revoked. | [order.share_link_revoked](https://docs.verifik.co/verifik-fr/resources/webhooks/events/reports-b2c-order-share-link-revoked.md) |
| `pack_order.paid` | Fired when a prepaid report pack purchase succeeds and report credits are granted to the customer. | [pack_order.paid](https://docs.verifik.co/verifik-fr/resources/webhooks/events/reports-b2c-pack-order-paid.md) |
| `pack_order.expired` | Fired when an unpaid prepaid report pack checkout expires before payment settlement. | [pack_order.expired](https://docs.verifik.co/verifik-fr/resources/webhooks/events/reports-b2c-pack-order-expired.md) |
| `webhook.test` | Synthetic signed test delivery emitted by `POST /v3/reports-b2c/webhooks/:id/test` to verify connectivity and canonical JSON HMAC-SHA256 verification. | [webhook.test](https://docs.verifik.co/verifik-fr/resources/webhooks/events/reports-b2c-webhook-test.md) |

---

## Vérification de signature (JSON canonique HMAC-SHA256)

Chaque livraison webhook Reports B2C inclut ces en-têtes :

| En-tête | Description |
| --- | --- |
| `User-Agent` | `Verifik-Reports-Webhooks/3.0` |
| `X-Timestamp` | Horodatage Unix (secondes) — appliquez une fenêtre de tolérance anti-rejeu de **300 secondes** |
| `X-Signature-V2` | **Recommandé :** `HMAC-SHA256(secret, canonicalJson(payload))` — JSON UTF-8 compact avec clés triées récursivement |
| `X-Signature-V2-Previous` | Présent pendant la fenêtre de rotation de 24 h ; `HMAC-SHA256(previousSecret, canonicalJson(payload))` |
| `X-Signature-Simple` | `HMAC-SHA256(secret, "${timestamp}:${entityId}:${status}:${webhookType}")` |
| `X-Signature` | `HMAC-SHA256(secret, rawBodyUtf8)` |

### Politique de livraison et de tentatives
- **Timeout** : `5000` ms par tentative.
- **Tentatives** : jusqu'à **3 tentatives** au total (livraison initiale + réessais après `15s` et `60s`).
- **Sécurité** : les endpoints en production doivent utiliser HTTPS et passer la validation SSRF.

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

## Ressources associées

- [Vue d'ensemble des Webhooks](/verifik-fr/resources/webhooks) — Comparatif complet des 3 pipelines
- [Webhooks SmartReports](/verifik-fr/resources/smart-reports-webhooks) — Callbacks SmartBatch et SmartReports sur `/v2/webhooks`
- [Webhooks SmartAccess Auth](/verifik-fr/access/users-sessions-webhooks) — `/v3/auth/webhooks`
