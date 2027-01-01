# SmartFleet Webhook

> SmartFleet 車両モニタリングアラート向けの Webhook イベント種別とペイロード形式。

> Canonical docs: https://docs.verifik.co/verifik-ja/resources/smart-fleet-webhooks/
### 概要

SmartFleet は他の Verifik 製品と共通の **Webhook** レジストリ経由でアラート通知を配信します。監視ルールに **webhook** チャネルが含まれると、`fleet_alert_*` 型イベントの HTTP コールバックが送信されます。

> **INFO: 配信先 URL の決定ルール**

1. 監視ルールに **`webhookUrl`** が指定されている場合、その URL と完全に一致する **有効な** クライアント Webhook だけを使用します。見つからない場合は `webhook_url_not_registered` として **`failed`** が記録され、アラートは他の Webhook には送信されません。
2. ルールに `webhookUrl` がない場合、クライアントの最初の有効な Webhook エンドポイントを使用します。
3. クライアントに有効な Webhook がない場合、`no_webhook_configured` として **`skipped`** が記録されます。

ダッシュボードの **Webhooks** でエンドポイントを登録し、SmartFleet 監視ルールで webhook チャネルを選択してください。

### イベント種別

```text
fleet_alert_{alertType}
```

以下の `fleet_alert_*` イベントをクリックして、正確な JSON ペイロード、ヘッダー、フィールドリファレンス、ハンドラー例を確認できます:

| イベント種別 | 発火タイミング | リファレンス (.md) |
| --- | --- | --- |
| `fleet_alert_soat_expiring` | Fired when a monitored vehicle's mandatory SOAT insurance enters the configured expiration warning window. | [fleet_alert_soat_expiring](https://docs.verifik.co/verifik-ja/resources/webhooks/events/fleet-alert-soat-expiring.md) |
| `fleet_alert_soat_expired` | Fired when a monitored vehicle's SOAT policy is past its expiration date. | [fleet_alert_soat_expired](https://docs.verifik.co/verifik-ja/resources/webhooks/events/fleet-alert-soat-expired.md) |
| `fleet_alert_rtm_expiring` | Fired when a vehicle's technical-mechanical inspection (RTM) enters the configured warning window. | [fleet_alert_rtm_expiring](https://docs.verifik.co/verifik-ja/resources/webhooks/events/fleet-alert-rtm-expiring.md) |
| `fleet_alert_rtm_expired` | Fired when a monitored vehicle's technical-mechanical inspection (RTM) is past expiry. | [fleet_alert_rtm_expired](https://docs.verifik.co/verifik-ja/resources/webhooks/events/fleet-alert-rtm-expired.md) |
| `fleet_alert_new_comparendo` | Fired when a new traffic fine / comparendo is detected for a monitored plate or driver. | [fleet_alert_new_comparendo](https://docs.verifik.co/verifik-ja/resources/webhooks/events/fleet-alert-new-comparendo.md) |
| `fleet_alert_fine_amount_changed` | Fired when the balance or penalty amount on an existing traffic ticket changes (e.g. accrued interest or partial settlement). | [fleet_alert_fine_amount_changed](https://docs.verifik.co/verifik-ja/resources/webhooks/events/fleet-alert-fine-amount-changed.md) |
| `fleet_alert_ownership_changed` | Fired when the official vehicle registry reports a change in registered ownership for a monitored asset. | [fleet_alert_ownership_changed](https://docs.verifik.co/verifik-ja/resources/webhooks/events/fleet-alert-ownership-changed.md) |
| `fleet_alert_new_claim` | Fired when a new vehicle accident or insurance claim record appears for a monitored plate. | [fleet_alert_new_claim](https://docs.verifik.co/verifik-ja/resources/webhooks/events/fleet-alert-new-claim.md) |
| `fleet_alert_license_expiring` | 監視対象ドライバーの運転免許が、設定した期限警告期間に入ったときに発生します。 | [fleet_alert_license_expiring](https://docs.verifik.co/verifik-ja/resources/webhooks/events/fleet-alert-license-expiring.md) |
| `fleet_alert_license_expired` | 監視対象ドライバーの運転免許が期限切れになったとき、またはステータスが無効になったときに発生します。 | [fleet_alert_license_expired](https://docs.verifik.co/verifik-ja/resources/webhooks/events/fleet-alert-license-expired.md) |
| `fleet_alert_new_driver_fine` | 監視対象ドライバーの書類番号に新しい交通違反が見つかったときに発生します。初回照会で見つかった違反では発生しません。 | [fleet_alert_new_driver_fine](https://docs.verifik.co/verifik-ja/resources/webhooks/events/fleet-alert-new-driver-fine.md) |
| `fleet_alert_driver_fine_amount_changed` | 監視対象ドライバーの既知の反則金の金額が増減したときに発生します。 | [fleet_alert_driver_fine_amount_changed](https://docs.verifik.co/verifik-ja/resources/webhooks/events/fleet-alert-driver-fine-amount-changed.md) |
| `fleet_alert_check_failed` | Fired when a scheduled SmartFleet official-source check could not complete after automated retries. | [fleet_alert_check_failed](https://docs.verifik.co/verifik-ja/resources/webhooks/events/fleet-alert-check-failed.md) |
| `fleet_alert_custom` | Fired when a custom or unclassified SmartFleet watch rule condition evaluates to true. | [fleet_alert_custom](https://docs.verifik.co/verifik-ja/resources/webhooks/events/fleet-alert-custom.md) |

### ペイロード形式

配信には製品 Webhook エンベロープを使用します。イベント本体には以下が含まれます:

```json
{
  "type": "fleet_alert_soat_expiring",
  "object": {
    "alertId": "66f0…",
    "type": "soat_expiring",
    "severity": "warning",
    "title": "SOAT expiring soon",
    "detectedAt": "2026-12-16T18:30:00.000Z",
    "payload": {
      "checkType": "soat",
      "documentId": "SOAT-0001",
      "expiresAt": "2026-12-29T00:00:00.000Z",
      "issuer": "Example Insurer",
      "status": "VIGENTE",
      "daysRemaining": 12,
      "thresholdDays": 30,
      "statusInvalid": false
    },
    "asset": {
      "id": "66f1…",
      "plate": "ABC123",
      "vin": null,
      "nickname": "Truck 1",
      "group": "north",
      "country": "co"
    }
  }
}
```

トップレベル構造は他の Verifik 製品と共通の Webhook Events 形式（`type` + `object`）に従います。新しい任意フィールドは追加互換として扱ってください。

### チャネルと配信ステータス

各アラートはチャネル別（`email`、`webhook`、`inApp`、`sms`、`whatsapp`）に `pending` | `sent` | `failed` | `skipped` の結果を保存します。フリートの **Alerts** 一覧および各車両詳細の **Alerts** タブから確認できます。

### 関連ページ

- [Webhook 連携](/verifik-ja/resources/webhook-integration)
- [Webhook 作成](/verifik-ja/resources/create-a-webhook)
- [対応イベント一覧](/verifik-ja/resources/supported-events)
