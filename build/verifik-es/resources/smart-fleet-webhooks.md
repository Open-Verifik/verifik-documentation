# Webhooks de SmartFleet

> Tipos de evento y forma del payload para alertas de monitoreo de vehículos SmartFleet.

> Canonical docs: https://docs.verifik.co/verifik-es/resources/smart-fleet-webhooks/
### Resumen

SmartFleet entrega notificaciones de alerta usando el mismo registro de **Webhook** que otros productos Verifik. Cuando una regla de monitoreo incluye el canal **webhook**, Verifik envía un callback HTTP con un evento tipado `fleet_alert_*`.

**Also available:** [English version](/resources/smart-fleet-webhooks).

> **INFO: Cómo se elige la URL destino**

1. Si la regla tiene **`webhookUrl`**, solo se usa el Webhook **activo** del cliente con exactamente esa URL. Si no existe, la entrega queda como **`failed`** con `webhook_url_not_registered` y la alerta no se envía a ningún otro webhook.
2. Si la regla no tiene `webhookUrl`, se usa el primer Webhook activo del cliente.
3. Si el cliente no tiene ningún webhook activo, la entrega queda como **`skipped`** con `no_webhook_configured`.

Registra endpoints en **Webhooks** del panel y selecciona el canal webhook en la regla de SmartFleet.

### Tipo de evento

```text
fleet_alert_{alertType}
```

Haz clic en cualquier evento `fleet_alert_*` para inspeccionar su payload JSON, encabezados, campos y ejemplos de receptor:

| Tipo de evento | Cuándo se dispara | Referencia (.md) |
| --- | --- | --- |
| `fleet_alert_soat_expiring` | Se dispara cuando el seguro obligatorio SOAT de un vehículo monitoreado entra en la ventana de aviso de vencimiento. | [fleet_alert_soat_expiring](https://docs.verifik.co/verifik-es/resources/webhooks/eventos/fleet-alert-soat-expiring.md) |
| `fleet_alert_soat_expired` | Se dispara cuando la póliza SOAT de un vehículo monitoreado ya se encuentra vencida. | [fleet_alert_soat_expired](https://docs.verifik.co/verifik-es/resources/webhooks/eventos/fleet-alert-soat-expired.md) |
| `fleet_alert_rtm_expiring` | Se dispara cuando la revisión técnico-mecánica (RTM) de un vehículo entra en la ventana de aviso. | [fleet_alert_rtm_expiring](https://docs.verifik.co/verifik-es/resources/webhooks/eventos/fleet-alert-rtm-expiring.md) |
| `fleet_alert_rtm_expired` | Se dispara cuando la revisión técnico-mecánica (RTM) de un vehículo monitoreado ya venció. | [fleet_alert_rtm_expired](https://docs.verifik.co/verifik-es/resources/webhooks/eventos/fleet-alert-rtm-expired.md) |
| `fleet_alert_new_comparendo` | Se dispara cuando se detecta una nueva multa o comparendo de tránsito para una placa o conductor monitoreado. | [fleet_alert_new_comparendo](https://docs.verifik.co/verifik-es/resources/webhooks/eventos/fleet-alert-new-comparendo.md) |
| `fleet_alert_fine_amount_changed` | Se dispara cuando cambia el saldo o monto de un comparendo existente (p. ej. intereses moratorios o abonos). | [fleet_alert_fine_amount_changed](https://docs.verifik.co/verifik-es/resources/webhooks/eventos/fleet-alert-fine-amount-changed.md) |
| `fleet_alert_ownership_changed` | Se dispara cuando la fuente oficial reporta un cambio en el propietario registrado de un vehículo monitoreado. | [fleet_alert_ownership_changed](https://docs.verifik.co/verifik-es/resources/webhooks/eventos/fleet-alert-ownership-changed.md) |
| `fleet_alert_new_claim` | Se dispara cuando aparece un nuevo registro de siniestro o reclamación de seguro para una placa monitoreada. | [fleet_alert_new_claim](https://docs.verifik.co/verifik-es/resources/webhooks/eventos/fleet-alert-new-claim.md) |
| `fleet_alert_license_expiring` | Se dispara cuando la licencia de un conductor monitoreado entra en la ventana de aviso de vencimiento. | [fleet_alert_license_expiring](https://docs.verifik.co/verifik-es/resources/webhooks/eventos/fleet-alert-license-expiring.md) |
| `fleet_alert_license_expired` | Se dispara cuando la licencia de un conductor monitoreado ya venció o su estado dejó de ser válido. | [fleet_alert_license_expired](https://docs.verifik.co/verifik-es/resources/webhooks/eventos/fleet-alert-license-expired.md) |
| `fleet_alert_new_driver_fine` | Se dispara cuando aparece una nueva multa de tránsito para el documento de un conductor monitoreado. Las multas encontradas en la primera consulta no lo disparan. | [fleet_alert_new_driver_fine](https://docs.verifik.co/verifik-es/resources/webhooks/eventos/fleet-alert-new-driver-fine.md) |
| `fleet_alert_driver_fine_amount_changed` | Se dispara cuando cambia el valor de una multa ya conocida de un conductor monitoreado, hacia arriba o hacia abajo. | [fleet_alert_driver_fine_amount_changed](https://docs.verifik.co/verifik-es/resources/webhooks/eventos/fleet-alert-driver-fine-amount-changed.md) |
| `fleet_alert_check_failed` | Se dispara cuando una consulta programada de SmartFleet a la fuente oficial no pudo completarse tras los reintentos. | [fleet_alert_check_failed](https://docs.verifik.co/verifik-es/resources/webhooks/eventos/fleet-alert-check-failed.md) |
| `fleet_alert_custom` | Se dispara cuando una regla de monitoreo personalizada o sin clasificar de SmartFleet se cumple. | [fleet_alert_custom](https://docs.verifik.co/verifik-es/resources/webhooks/eventos/fleet-alert-custom.md) |

### Forma del payload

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
      "nickname": "Camión 1",
      "group": "norte",
      "country": "co"
    }
  }
}
```

Trata los campos opcionales nuevos como aditivos.

### Canales y estado de entrega

Cada alerta guarda el resultado por canal (`email`, `webhook`, `inApp`, `sms`, `whatsapp`) con estado `pending` | `sent` | `failed` | `skipped`. En Smart-Agent puedes verlo en **Alertas** y en **detalle del vehículo → Alertas**.

### Relacionado

- [Integración webhook](/verifik-es/resources/integracion-webhook)
- [Crear un webhook](/verifik-es/resources/webhooks/crear-un-webhook)
- [Eventos soportados](/verifik-es/resources/eventos-soportados)
