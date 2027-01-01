# SmartFleet Webhooks

> SmartFleet 车辆监控告警的 Webhook 事件类型与载荷结构说明。

> Canonical docs: https://docs.verifik.co/verifik-zh/resources/smart-fleet-webhooks/
### 概览

SmartFleet 通过与其他 Verifik 产品共用的 **Webhook** 注册表发送告警通知。当监控规则启用了 **webhook** 通道时，Verifik 会发送带 `fleet_alert_*` 类型的 HTTP 回调。

> **INFO: 目标 URL 选择规则**

1. 若监控规则配置了 **`webhookUrl`**，则仅使用 URL 与其完全一致的**启用状态**客户 Webhook。若不存在，投递记录状态为 **`failed`**，原因为 `webhook_url_not_registered`，且告警不会发送至任何其他 Webhook。
2. 若规则未配置 `webhookUrl`，则使用客户首个启用的 Webhook 端点。
3. 若客户没有启用的 Webhook，投递记录状态为 **`skipped`**，原因为 `no_webhook_configured`。

请先在控制台 **Webhooks** 中注册端点，再在 SmartFleet 监控规则中勾选 webhook 通道。

### 事件类型

```text
fleet_alert_{alertType}
```

点击下方任意 `fleet_alert_*` 事件，查看精确的 JSON 载荷、请求头、字段参考和接收端代码示例：

| 事件类型 | 触发时机 | 参考 (.md) |
| --- | --- | --- |
| `fleet_alert_soat_expiring` | Fired when a monitored vehicle's mandatory SOAT insurance enters the configured expiration warning window. | [fleet_alert_soat_expiring](https://docs.verifik.co/verifik-zh/resources/webhooks/events/fleet-alert-soat-expiring.md) |
| `fleet_alert_soat_expired` | Fired when a monitored vehicle's SOAT policy is past its expiration date. | [fleet_alert_soat_expired](https://docs.verifik.co/verifik-zh/resources/webhooks/events/fleet-alert-soat-expired.md) |
| `fleet_alert_rtm_expiring` | Fired when a vehicle's technical-mechanical inspection (RTM) enters the configured warning window. | [fleet_alert_rtm_expiring](https://docs.verifik.co/verifik-zh/resources/webhooks/events/fleet-alert-rtm-expiring.md) |
| `fleet_alert_rtm_expired` | Fired when a monitored vehicle's technical-mechanical inspection (RTM) is past expiry. | [fleet_alert_rtm_expired](https://docs.verifik.co/verifik-zh/resources/webhooks/events/fleet-alert-rtm-expired.md) |
| `fleet_alert_new_comparendo` | Fired when a new traffic fine / comparendo is detected for a monitored plate or driver. | [fleet_alert_new_comparendo](https://docs.verifik.co/verifik-zh/resources/webhooks/events/fleet-alert-new-comparendo.md) |
| `fleet_alert_fine_amount_changed` | Fired when the balance or penalty amount on an existing traffic ticket changes (e.g. accrued interest or partial settlement). | [fleet_alert_fine_amount_changed](https://docs.verifik.co/verifik-zh/resources/webhooks/events/fleet-alert-fine-amount-changed.md) |
| `fleet_alert_ownership_changed` | Fired when the official vehicle registry reports a change in registered ownership for a monitored asset. | [fleet_alert_ownership_changed](https://docs.verifik.co/verifik-zh/resources/webhooks/events/fleet-alert-ownership-changed.md) |
| `fleet_alert_new_claim` | Fired when a new vehicle accident or insurance claim record appears for a monitored plate. | [fleet_alert_new_claim](https://docs.verifik.co/verifik-zh/resources/webhooks/events/fleet-alert-new-claim.md) |
| `fleet_alert_license_expiring` | 当受监控驾驶员的驾驶证进入所配置的到期提醒期时触发。 | [fleet_alert_license_expiring](https://docs.verifik.co/verifik-zh/resources/webhooks/events/fleet-alert-license-expiring.md) |
| `fleet_alert_license_expired` | 当受监控驾驶员的驾驶证已过期或状态不再有效时触发。 | [fleet_alert_license_expired](https://docs.verifik.co/verifik-zh/resources/webhooks/events/fleet-alert-license-expired.md) |
| `fleet_alert_new_driver_fine` | 当受监控驾驶员的证件出现新的交通罚款时触发。首次查询时发现的罚款不会触发。 | [fleet_alert_new_driver_fine](https://docs.verifik.co/verifik-zh/resources/webhooks/events/fleet-alert-new-driver-fine.md) |
| `fleet_alert_driver_fine_amount_changed` | 当受监控驾驶员的已知罚款金额发生增减时触发。 | [fleet_alert_driver_fine_amount_changed](https://docs.verifik.co/verifik-zh/resources/webhooks/events/fleet-alert-driver-fine-amount-changed.md) |
| `fleet_alert_check_failed` | Fired when a scheduled SmartFleet official-source check could not complete after automated retries. | [fleet_alert_check_failed](https://docs.verifik.co/verifik-zh/resources/webhooks/events/fleet-alert-check-failed.md) |
| `fleet_alert_custom` | Fired when a custom or unclassified SmartFleet watch rule condition evaluates to true. | [fleet_alert_custom](https://docs.verifik.co/verifik-zh/resources/webhooks/events/fleet-alert-custom.md) |

### 载荷结构

投递采用产品级 Webhook 信封，事件主体包含：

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

顶层结构遵循 Verifik 通用的 Webhook Events 投递格式（`type` + `object`）。请将新增的可选字段视为向后兼容的增量字段。

### 通知通道与投递状态

每条告警按通道（`email`、`webhook`、`inApp`、`sms`、`whatsapp`）记录状态：`pending` | `sent` | `failed` | `skipped`。您可以在车队 **Alerts** 列表及各车辆详情的 **Alerts** 选项卡中查看。

### 相关文档

- [Webhook 集成](/verifik-zh/resources/webhook-integration)
- [创建 Webhook](/verifik-zh/resources/create-a-webhook)
- [支持的事件](/verifik-zh/resources/supported-events)
