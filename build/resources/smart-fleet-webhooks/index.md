# SmartFleet webhooks

> Webhook event types and payload shape for SmartFleet vehicle monitoring alerts.

> Canonical docs: https://docs.verifik.co/resources/smart-fleet-webhooks/
### Overview

SmartFleet delivers alert notifications over the same **Webhook** registry used by other Verifik products. When a watch rule includes the **webhook** channel, Verifik sends an HTTP callback with a typed `fleet_alert_*` event.

**Also available:** [Versión en español](/verifik-es/resources/smart-fleet-webhooks).

> **INFO: How the target URL is chosen**

1. If the watch rule has a **`webhookUrl`**, only the client's **active** Webhook with exactly that URL is used. If there is none, delivery is recorded as **`failed`** with `webhook_url_not_registered`, and the alert is not sent to any other webhook.
2. If the rule has no `webhookUrl`, the client's first active Webhook endpoint is used.
3. If the client has no active webhook, delivery is recorded as **`skipped`** with `no_webhook_configured`.

Register endpoints under **Webhooks** in the dashboard, then select the webhook channel on a SmartFleet watch rule.

### Event type

```text
fleet_alert_{alertType}
```

Click any `fleet_alert_*` event below to inspect its exact JSON payload, headers, field reference, and handler snippets:

| Event Type | When It Fires | Reference (.md) |
| --- | --- | --- |
| `fleet_alert_soat_expiring` | Fired when a monitored vehicle's mandatory SOAT insurance enters the configured expiration warning window. | [fleet_alert_soat_expiring](https://docs.verifik.co/resources/webhooks/events/fleet-alert-soat-expiring.md) |
| `fleet_alert_soat_expired` | Fired when a monitored vehicle's SOAT policy is past its expiration date. | [fleet_alert_soat_expired](https://docs.verifik.co/resources/webhooks/events/fleet-alert-soat-expired.md) |
| `fleet_alert_rtm_expiring` | Fired when a vehicle's technical-mechanical inspection (RTM) enters the configured warning window. | [fleet_alert_rtm_expiring](https://docs.verifik.co/resources/webhooks/events/fleet-alert-rtm-expiring.md) |
| `fleet_alert_rtm_expired` | Fired when a monitored vehicle's technical-mechanical inspection (RTM) is past expiry. | [fleet_alert_rtm_expired](https://docs.verifik.co/resources/webhooks/events/fleet-alert-rtm-expired.md) |
| `fleet_alert_new_comparendo` | Fired when a new traffic fine / comparendo is detected for a monitored plate or driver. | [fleet_alert_new_comparendo](https://docs.verifik.co/resources/webhooks/events/fleet-alert-new-comparendo.md) |
| `fleet_alert_fine_amount_changed` | Fired when the balance or penalty amount on an existing traffic ticket changes (e.g. accrued interest or partial settlement). | [fleet_alert_fine_amount_changed](https://docs.verifik.co/resources/webhooks/events/fleet-alert-fine-amount-changed.md) |
| `fleet_alert_ownership_changed` | Fired when the official vehicle registry reports a change in registered ownership for a monitored asset. | [fleet_alert_ownership_changed](https://docs.verifik.co/resources/webhooks/events/fleet-alert-ownership-changed.md) |
| `fleet_alert_new_claim` | Fired when a new vehicle accident or insurance claim record appears for a monitored plate. | [fleet_alert_new_claim](https://docs.verifik.co/resources/webhooks/events/fleet-alert-new-claim.md) |
| `fleet_alert_license_expiring` | Fired when a monitored driver's license enters the configured expiration warning window. | [fleet_alert_license_expiring](https://docs.verifik.co/resources/webhooks/events/fleet-alert-license-expiring.md) |
| `fleet_alert_license_expired` | Fired when a monitored driver's license is past its expiration date or its status is no longer valid. | [fleet_alert_license_expired](https://docs.verifik.co/resources/webhooks/events/fleet-alert-license-expired.md) |
| `fleet_alert_new_driver_fine` | Fired when a new traffic fine appears for a monitored driver's document. Fines found on the first check do not trigger it. | [fleet_alert_new_driver_fine](https://docs.verifik.co/resources/webhooks/events/fleet-alert-new-driver-fine.md) |
| `fleet_alert_driver_fine_amount_changed` | Fired when the amount of a known fine of a monitored driver changes, up or down. | [fleet_alert_driver_fine_amount_changed](https://docs.verifik.co/resources/webhooks/events/fleet-alert-driver-fine-amount-changed.md) |
| `fleet_alert_check_failed` | Fired when a scheduled SmartFleet official-source check could not complete after automated retries. | [fleet_alert_check_failed](https://docs.verifik.co/resources/webhooks/events/fleet-alert-check-failed.md) |
| `fleet_alert_custom` | Fired when a custom or unclassified SmartFleet watch rule condition evaluates to true. | [fleet_alert_custom](https://docs.verifik.co/resources/webhooks/events/fleet-alert-custom.md) |

### Payload shape

Deliveries use the product webhook envelope. The event body includes:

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

Exact top-level wrapping follows the shared Webhook Events delivery format used by other Verifik products (`type` + entity body). Treat new optional fields as additive.

### Channels and delivery status

Each alert stores per-channel outcomes (`email`, `webhook`, `inApp`, `sms`, `whatsapp`) with status `pending` | `sent` | `failed` | `skipped`. In Smart-Agent you can see these on the fleet **Alerts** list and on each **vehicle detail → Alerts** tab.

### Related

- [Webhook integration](/resources/webhook-integration)
- [Create a webhook](/resources/create-a-webhook)
- [Supported events](/resources/supported-events)
