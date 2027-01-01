# Webhooks do SmartFleet

> Tipos de eventos de webhook e formato de payload para alertas de monitoramento de veículos do SmartFleet.

> Canonical docs: https://docs.verifik.co/verifik-pt/resources/smart-fleet-webhooks/
### Visão geral

O SmartFleet entrega notificações de alerta pelo mesmo registro **Webhook** usado pelos demais produtos Verifik. Quando uma regra de monitoramento inclui o canal **webhook**, a Verifik envia um callback HTTP com um evento tipado `fleet_alert_*`.

> **INFO: Como a URL de destino é escolhida**

1. Se a regra de monitoramento definir uma **`webhookUrl`**, só é usado o Webhook **ativo** do cliente com exatamente essa URL. Se ele não existir, a entrega é registrada como **`failed`** com `webhook_url_not_registered` e o alerta não é enviado a nenhum outro webhook.
2. Se a regra não tiver `webhookUrl`, usa-se o primeiro endpoint Webhook ativo do cliente.
3. Se o cliente não tiver nenhum webhook ativo, a entrega é registrada como **`skipped`** com `no_webhook_configured`.

Cadastre endpoints em **Webhooks** no painel e selecione o canal webhook na regra de monitoramento do SmartFleet.

### Tipo de evento

```text
fleet_alert_{alertType}
```

Clique em qualquer evento `fleet_alert_*` abaixo para inspecionar o payload JSON exato, cabeçalhos, referência de campos e exemplos de receptor:

| Tipo de evento | Quando dispara | Referência (.md) |
| --- | --- | --- |
| `fleet_alert_soat_expiring` | Fired when a monitored vehicle's mandatory SOAT insurance enters the configured expiration warning window. | [fleet_alert_soat_expiring](https://docs.verifik.co/verifik-pt/resources/webhooks/events/fleet-alert-soat-expiring.md) |
| `fleet_alert_soat_expired` | Fired when a monitored vehicle's SOAT policy is past its expiration date. | [fleet_alert_soat_expired](https://docs.verifik.co/verifik-pt/resources/webhooks/events/fleet-alert-soat-expired.md) |
| `fleet_alert_rtm_expiring` | Fired when a vehicle's technical-mechanical inspection (RTM) enters the configured warning window. | [fleet_alert_rtm_expiring](https://docs.verifik.co/verifik-pt/resources/webhooks/events/fleet-alert-rtm-expiring.md) |
| `fleet_alert_rtm_expired` | Fired when a monitored vehicle's technical-mechanical inspection (RTM) is past expiry. | [fleet_alert_rtm_expired](https://docs.verifik.co/verifik-pt/resources/webhooks/events/fleet-alert-rtm-expired.md) |
| `fleet_alert_new_comparendo` | Fired when a new traffic fine / comparendo is detected for a monitored plate or driver. | [fleet_alert_new_comparendo](https://docs.verifik.co/verifik-pt/resources/webhooks/events/fleet-alert-new-comparendo.md) |
| `fleet_alert_fine_amount_changed` | Fired when the balance or penalty amount on an existing traffic ticket changes (e.g. accrued interest or partial settlement). | [fleet_alert_fine_amount_changed](https://docs.verifik.co/verifik-pt/resources/webhooks/events/fleet-alert-fine-amount-changed.md) |
| `fleet_alert_ownership_changed` | Fired when the official vehicle registry reports a change in registered ownership for a monitored asset. | [fleet_alert_ownership_changed](https://docs.verifik.co/verifik-pt/resources/webhooks/events/fleet-alert-ownership-changed.md) |
| `fleet_alert_new_claim` | Fired when a new vehicle accident or insurance claim record appears for a monitored plate. | [fleet_alert_new_claim](https://docs.verifik.co/verifik-pt/resources/webhooks/events/fleet-alert-new-claim.md) |
| `fleet_alert_license_expiring` | Disparado quando a carteira de um motorista monitorado entra na janela de aviso de vencimento configurada. | [fleet_alert_license_expiring](https://docs.verifik.co/verifik-pt/resources/webhooks/events/fleet-alert-license-expiring.md) |
| `fleet_alert_license_expired` | Disparado quando a carteira de um motorista monitorado já venceu ou seu status deixou de ser válido. | [fleet_alert_license_expired](https://docs.verifik.co/verifik-pt/resources/webhooks/events/fleet-alert-license-expired.md) |
| `fleet_alert_new_driver_fine` | Disparado quando surge uma nova multa de trânsito para o documento de um motorista monitorado. As multas encontradas na primeira consulta não o disparam. | [fleet_alert_new_driver_fine](https://docs.verifik.co/verifik-pt/resources/webhooks/events/fleet-alert-new-driver-fine.md) |
| `fleet_alert_driver_fine_amount_changed` | Disparado quando o valor de uma multa já conhecida de um motorista monitorado muda, para mais ou para menos. | [fleet_alert_driver_fine_amount_changed](https://docs.verifik.co/verifik-pt/resources/webhooks/events/fleet-alert-driver-fine-amount-changed.md) |
| `fleet_alert_check_failed` | Fired when a scheduled SmartFleet official-source check could not complete after automated retries. | [fleet_alert_check_failed](https://docs.verifik.co/verifik-pt/resources/webhooks/events/fleet-alert-check-failed.md) |
| `fleet_alert_custom` | Fired when a custom or unclassified SmartFleet watch rule condition evaluates to true. | [fleet_alert_custom](https://docs.verifik.co/verifik-pt/resources/webhooks/events/fleet-alert-custom.md) |

### Formato do payload

As entregas usam o envelope de webhook de produto. O corpo do evento inclui:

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

O envelope superior segue o formato compartilhado Webhook Events da Verifik (`type` + `object`). Trate novos campos opcionais como aditivos.

### Canais e status de entrega

Cada alerta armazena resultados por canal (`email`, `webhook`, `inApp`, `sms`, `whatsapp`) com status `pending` | `sent` | `failed` | `skipped`. No painel, você acompanha esses resultados na lista **Alertas** da frota e na aba **Alertas** de cada veículo.

### Relacionados

- [Integração de Webhook](/verifik-pt/resources/webhook-integration)
- [Criar um Webhook](/verifik-pt/resources/create-a-webhook)
- [Eventos suportados](/verifik-pt/resources/supported-events)
