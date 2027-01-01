# Webhooks SmartFleet

> Types d'événements webhook et format de payload pour les alertes de surveillance de véhicules SmartFleet.

> Canonical docs: https://docs.verifik.co/verifik-fr/resources/smart-fleet-webhooks/
### Vue d'ensemble

SmartFleet envoie les notifications d'alerte via le même registre **Webhook** que les autres produits Verifik. Lorsqu'une règle de surveillance active le canal **webhook**, Verifik transmet un callback HTTP avec un événement typé `fleet_alert_*`.

> **INFO: Sélection de l'URL cible**

1. Si la règle de surveillance définit une **`webhookUrl`**, seul le Webhook client **actif** ayant exactement cette URL est utilisé. S'il n'existe pas, la livraison est enregistrée comme **`failed`** avec la raison `webhook_url_not_registered` et l'alerte n'est envoyée à aucun autre webhook.
2. Si la règle n'a pas de `webhookUrl`, le premier endpoint Webhook actif du client est utilisé.
3. Si le client n'a aucun webhook actif, la livraison est enregistrée comme **`skipped`** avec la raison `no_webhook_configured`.

Enregistrez vos endpoints dans **Webhooks** sur le tableau de bord, puis sélectionnez le canal webhook dans une règle SmartFleet.

### Type d'événement

```text
fleet_alert_{alertType}
```

Cliquez sur n'importe quel événement `fleet_alert_*` ci-dessous pour inspecter son payload JSON exact, ses en-têtes, la référence des champs et des exemples de récepteur :

| Type d'événement | Déclenchement | Référence (.md) |
| --- | --- | --- |
| `fleet_alert_soat_expiring` | Fired when a monitored vehicle's mandatory SOAT insurance enters the configured expiration warning window. | [fleet_alert_soat_expiring](https://docs.verifik.co/verifik-fr/resources/webhooks/events/fleet-alert-soat-expiring.md) |
| `fleet_alert_soat_expired` | Fired when a monitored vehicle's SOAT policy is past its expiration date. | [fleet_alert_soat_expired](https://docs.verifik.co/verifik-fr/resources/webhooks/events/fleet-alert-soat-expired.md) |
| `fleet_alert_rtm_expiring` | Fired when a vehicle's technical-mechanical inspection (RTM) enters the configured warning window. | [fleet_alert_rtm_expiring](https://docs.verifik.co/verifik-fr/resources/webhooks/events/fleet-alert-rtm-expiring.md) |
| `fleet_alert_rtm_expired` | Fired when a monitored vehicle's technical-mechanical inspection (RTM) is past expiry. | [fleet_alert_rtm_expired](https://docs.verifik.co/verifik-fr/resources/webhooks/events/fleet-alert-rtm-expired.md) |
| `fleet_alert_new_comparendo` | Fired when a new traffic fine / comparendo is detected for a monitored plate or driver. | [fleet_alert_new_comparendo](https://docs.verifik.co/verifik-fr/resources/webhooks/events/fleet-alert-new-comparendo.md) |
| `fleet_alert_fine_amount_changed` | Fired when the balance or penalty amount on an existing traffic ticket changes (e.g. accrued interest or partial settlement). | [fleet_alert_fine_amount_changed](https://docs.verifik.co/verifik-fr/resources/webhooks/events/fleet-alert-fine-amount-changed.md) |
| `fleet_alert_ownership_changed` | Fired when the official vehicle registry reports a change in registered ownership for a monitored asset. | [fleet_alert_ownership_changed](https://docs.verifik.co/verifik-fr/resources/webhooks/events/fleet-alert-ownership-changed.md) |
| `fleet_alert_new_claim` | Fired when a new vehicle accident or insurance claim record appears for a monitored plate. | [fleet_alert_new_claim](https://docs.verifik.co/verifik-fr/resources/webhooks/events/fleet-alert-new-claim.md) |
| `fleet_alert_license_expiring` | Déclenché lorsque le permis d'un conducteur surveillé entre dans la période d'avertissement configurée. | [fleet_alert_license_expiring](https://docs.verifik.co/verifik-fr/resources/webhooks/events/fleet-alert-license-expiring.md) |
| `fleet_alert_license_expired` | Déclenché lorsque le permis d'un conducteur surveillé a expiré ou que son statut n'est plus valide. | [fleet_alert_license_expired](https://docs.verifik.co/verifik-fr/resources/webhooks/events/fleet-alert-license-expired.md) |
| `fleet_alert_new_driver_fine` | Déclenché lorsqu'une nouvelle amende apparaît pour le document d'un conducteur surveillé. Les amendes trouvées lors de la première vérification ne le déclenchent pas. | [fleet_alert_new_driver_fine](https://docs.verifik.co/verifik-fr/resources/webhooks/events/fleet-alert-new-driver-fine.md) |
| `fleet_alert_driver_fine_amount_changed` | Déclenché lorsque le montant d'une amende déjà connue d'un conducteur surveillé change, à la hausse ou à la baisse. | [fleet_alert_driver_fine_amount_changed](https://docs.verifik.co/verifik-fr/resources/webhooks/events/fleet-alert-driver-fine-amount-changed.md) |
| `fleet_alert_check_failed` | Fired when a scheduled SmartFleet official-source check could not complete after automated retries. | [fleet_alert_check_failed](https://docs.verifik.co/verifik-fr/resources/webhooks/events/fleet-alert-check-failed.md) |
| `fleet_alert_custom` | Fired when a custom or unclassified SmartFleet watch rule condition evaluates to true. | [fleet_alert_custom](https://docs.verifik.co/verifik-fr/resources/webhooks/events/fleet-alert-custom.md) |

### Format du payload

Les livraisons utilisent l'enveloppe webhook produit. Le corps de l'événement inclut :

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

L'enveloppe racine suit le format partagé Webhook Events de Verifik (`type` + `object`). Traitez tout nouveau champ facultatif comme additif.

### Canaux et statut de livraison

Chaque alerte enregistre le résultat par canal (`email`, `webhook`, `inApp`, `sms`, `whatsapp`) avec le statut `pending` | `sent` | `failed` | `skipped`. Vous pouvez consulter ces résultats dans la liste **Alertes** de la flotte et dans l'onglet **Alertes** de chaque véhicule.

### Ressources associées

- [Intégration Webhook](/verifik-fr/resources/webhook-integration)
- [Créer un Webhook](/verifik-fr/resources/create-a-webhook)
- [Événements pris en charge](/verifik-fr/resources/supported-events)
