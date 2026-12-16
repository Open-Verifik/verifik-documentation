# Reports B2C Webhook (`/v3/reports-b2c/webhooks`)

> /v3/reports-b2c/webhooks リファレンス — 注文・パックライフサイクルイベント、正規化 JSON HMAC-SHA256 署名検証、デュアルシークレットローテーション、配信ログ。
> Canonical docs: https://docs.verifik.co/verifik-ja/resources/reports-b2c-webhooks/

Reports B2C はリセラーおよびストアフロント連携向けに、レポート注文、プリペイドパック購入、PDF エクスポート、共有リンクイベントを扱う専用 Webhook パイプラインを提供しています。

---

## 管理エンドポイント

すべてのエンドポイントに有効な Verifik `Authorization: Bearer <token>` ヘッダーが必要です。

| メソッド | エンドポイント | 説明 |
| --- | --- | --- |
| `GET` | `/v3/reports-b2c/webhooks` | 設定済みの Reports B2C Webhook 一覧を取得 |
| `POST` | `/v3/reports-b2c/webhooks` | Webhook を作成（`whsec_` で始まる一度限りの `secret` を返却） |
| `PATCH` | `/v3/reports-b2c/webhooks/:id` | `url`、`events`、`isActive`、`description` を更新 |
| `DELETE` | `/v3/reports-b2c/webhooks/:id` | Webhook を削除 |
| `POST` | `/v3/reports-b2c/webhooks/:id/rotate-secret` | 24 時間のデュアルシークレット猶予期間付きで署名シークレットをローテーション |
| `POST` | `/v3/reports-b2c/webhooks/:id/test` | 署名付き `webhook.test` 配信を送信してエンドポイントを検証 |
| `GET` | `/v3/reports-b2c/webhooks/:id/deliveries` | 最近の配信試行と HTTP レスポンスを取得 |

---

## 購読可能なイベント

デフォルトの `"events": ["*"]` で全ライフサイクルイベントを受信するか、特定のサブセットを購読できます。行をクリックして正確な正規化 JSON エンベロープ、ヘッダー、フィールド、検証コードを確認できます:

| イベント種別 | 発火タイミング | リファレンス (.md) |
| --- | --- | --- |
| `order.created` | Fired when a new Reports B2C report order is created via storefront checkout or reseller API. | [order.created](https://docs.verifik.co/verifik-ja/resources/webhooks/events/reports-b2c-order-created.md) |
| `order.paid` | Fired when payment (or prepaid pack credit redemption) succeeds for a Reports B2C order. | [order.paid](https://docs.verifik.co/verifik-ja/resources/webhooks/events/reports-b2c-order-paid.md) |
| `order.running` | Fired when Verifik begins querying official sources for the modules included in a paid Reports B2C order. | [order.running](https://docs.verifik.co/verifik-ja/resources/webhooks/events/reports-b2c-order-running.md) |
| `order.completed` | Terminal success event emitted when all report modules in a Reports B2C order finish cleanly. | [order.completed](https://docs.verifik.co/verifik-ja/resources/webhooks/events/reports-b2c-order-completed.md) |
| `order.partial` | Fired when a report finishes with most modules succeeded but one or more secondary official sources were temporarily unavailable. | [order.partial](https://docs.verifik.co/verifik-ja/resources/webhooks/events/reports-b2c-order-partial.md) |
| `order.updated` | Fired when an existing Reports B2C order's metadata, refreshed module data, or delivery state is updated. | [order.updated](https://docs.verifik.co/verifik-ja/resources/webhooks/events/reports-b2c-order-updated.md) |
| `order.failed` | Terminal failure event emitted when report generation fails across required official sources. | [order.failed](https://docs.verifik.co/verifik-ja/resources/webhooks/events/reports-b2c-order-failed.md) |
| `order.refunded` | Terminal event emitted when a Reports B2C order payment is refunded or its redeemed pack credit is reversed. | [order.refunded](https://docs.verifik.co/verifik-ja/resources/webhooks/events/reports-b2c-order-refunded.md) |
| `order.expired` | Terminal event emitted when an unpaid or abandoned Reports B2C order expires before completion. | [order.expired](https://docs.verifik.co/verifik-ja/resources/webhooks/events/reports-b2c-order-expired.md) |
| `order.pdf_exported` | Fired when the downloadable PDF file for a completed Reports B2C order finishes generating. | [order.pdf_exported](https://docs.verifik.co/verifik-ja/resources/webhooks/events/reports-b2c-order-pdf-exported.md) |
| `order.share_link_created` | Fired when a tokenized public/shareable link is created for a Reports B2C order. | [order.share_link_created](https://docs.verifik.co/verifik-ja/resources/webhooks/events/reports-b2c-order-share-link-created.md) |
| `order.share_link_revoked` | Fired when a previously issued tokenized share link for a Reports B2C order is revoked. | [order.share_link_revoked](https://docs.verifik.co/verifik-ja/resources/webhooks/events/reports-b2c-order-share-link-revoked.md) |
| `pack_order.paid` | Fired when a prepaid report pack purchase succeeds and report credits are granted to the customer. | [pack_order.paid](https://docs.verifik.co/verifik-ja/resources/webhooks/events/reports-b2c-pack-order-paid.md) |
| `pack_order.expired` | Fired when an unpaid prepaid report pack checkout expires before payment settlement. | [pack_order.expired](https://docs.verifik.co/verifik-ja/resources/webhooks/events/reports-b2c-pack-order-expired.md) |
| `webhook.test` | Synthetic signed test delivery emitted by `POST /v3/reports-b2c/webhooks/:id/test` to verify connectivity and canonical JSON HMAC-SHA256 verification. | [webhook.test](https://docs.verifik.co/verifik-ja/resources/webhooks/events/reports-b2c-webhook-test.md) |

---

## 署名検証（正規化 JSON HMAC-SHA256）

すべての Reports B2C Webhook 配信には以下のヘッダーが含まれます:

| ヘッダー | 説明 |
| --- | --- |
| `User-Agent` | `Verifik-Reports-Webhooks/3.0` |
| `X-Timestamp` | Unix タイムスタンプ（秒）— **300 秒**のリプレイ許容ウィンドウを適用してください |
| `X-Signature-V2` | **推奨:** `HMAC-SHA256(secret, canonicalJson(payload))` — キーを再帰的にソートしたコンパクトな UTF-8 JSON |
| `X-Signature-V2-Previous` | 24 時間シークレットローテーション中に付与。`HMAC-SHA256(previousSecret, canonicalJson(payload))` |
| `X-Signature-Simple` | `HMAC-SHA256(secret, "${timestamp}:${entityId}:${status}:${webhookType}")` |
| `X-Signature` | `HMAC-SHA256(secret, rawBodyUtf8)` |

### 配信・リトライポリシー
- **タイムアウト**: 1 試行あたり `5000` ms。
- **試行回数**: 合計最大 **3 回**（初回配信 + `15s`、`60s` 後のリトライ）。
- **セキュリティ**: 本番エンドポイントは HTTPS を使用し、SSRF 検証を通過する必要があります。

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

## 関連リソース

- [Webhook 概要](/verifik-ja/resources/webhooks) — 3 パイプラインの全体比較
- [SmartReports Webhook](/verifik-ja/resources/smart-reports-webhooks) — コア `/v2/webhooks` SmartBatch & SmartReports コールバック
- [SmartAccess 認証 Webhook](/verifik-ja/access/users-sessions-webhooks) — `/v3/auth/webhooks`
