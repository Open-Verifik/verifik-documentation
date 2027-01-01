# SmartFleet 웹훅

> SmartFleet 차량 모니터링 알림의 웹훅 이벤트 유형 및 페이로드 구조를 설명합니다.

> Canonical docs: https://docs.verifik.co/verifik-ko/resources/smart-fleet-webhooks/
### 개요

SmartFleet은 다른 Verifik 제품과 동일한 **Webhook** 레지스트리를 통해 알림을 전달합니다. 감시 규칙에 **webhook** 채널이 포함되면 Verifik은 `fleet_alert_*` 형식의 HTTP 콜백을 전송합니다.

> **INFO: 대상 URL 선택 방식**

1. 감시 규칙에 **`webhookUrl`**이 설정된 경우 해당 URL과 정확히 일치하는 **활성** 클라이언트 웹훅만 사용합니다. 일치하는 웹훅이 없으면 전달 상태가 `webhook_url_not_registered` 사유와 함께 **`failed`**로 기록되며, 알림은 다른 웹훅으로 전송되지 않습니다.
2. 규칙에 `webhookUrl`이 없으면 클라이언트의 첫 번째 활성 웹훅 엔드포인트를 사용합니다.
3. 클라이언트에 활성 웹훅이 없으면 전달 상태가 `no_webhook_configured` 사유와 함께 **`skipped`**로 기록됩니다.

대시보드의 **Webhooks**에서 엔드포인트를 등록한 뒤 SmartFleet 감시 규칙에서 webhook 채널을 선택하세요.

### 이벤트 유형

```text
fleet_alert_{alertType}
```

아래 `fleet_alert_*` 이벤트를 클릭하여 정확한 JSON 페이로드, 헤더, 필드 레퍼런스 및 핸들러 스니펫을 확인하세요:

| 이벤트 유형 | 발생 시점 | 레퍼런스 (.md) |
| --- | --- | --- |
| `fleet_alert_soat_expiring` | Fired when a monitored vehicle's mandatory SOAT insurance enters the configured expiration warning window. | [fleet_alert_soat_expiring](https://docs.verifik.co/verifik-ko/resources/webhooks/events/fleet-alert-soat-expiring.md) |
| `fleet_alert_soat_expired` | Fired when a monitored vehicle's SOAT policy is past its expiration date. | [fleet_alert_soat_expired](https://docs.verifik.co/verifik-ko/resources/webhooks/events/fleet-alert-soat-expired.md) |
| `fleet_alert_rtm_expiring` | Fired when a vehicle's technical-mechanical inspection (RTM) enters the configured warning window. | [fleet_alert_rtm_expiring](https://docs.verifik.co/verifik-ko/resources/webhooks/events/fleet-alert-rtm-expiring.md) |
| `fleet_alert_rtm_expired` | Fired when a monitored vehicle's technical-mechanical inspection (RTM) is past expiry. | [fleet_alert_rtm_expired](https://docs.verifik.co/verifik-ko/resources/webhooks/events/fleet-alert-rtm-expired.md) |
| `fleet_alert_new_comparendo` | Fired when a new traffic fine / comparendo is detected for a monitored plate or driver. | [fleet_alert_new_comparendo](https://docs.verifik.co/verifik-ko/resources/webhooks/events/fleet-alert-new-comparendo.md) |
| `fleet_alert_fine_amount_changed` | Fired when the balance or penalty amount on an existing traffic ticket changes (e.g. accrued interest or partial settlement). | [fleet_alert_fine_amount_changed](https://docs.verifik.co/verifik-ko/resources/webhooks/events/fleet-alert-fine-amount-changed.md) |
| `fleet_alert_ownership_changed` | Fired when the official vehicle registry reports a change in registered ownership for a monitored asset. | [fleet_alert_ownership_changed](https://docs.verifik.co/verifik-ko/resources/webhooks/events/fleet-alert-ownership-changed.md) |
| `fleet_alert_new_claim` | Fired when a new vehicle accident or insurance claim record appears for a monitored plate. | [fleet_alert_new_claim](https://docs.verifik.co/verifik-ko/resources/webhooks/events/fleet-alert-new-claim.md) |
| `fleet_alert_license_expiring` | 모니터링 중인 운전자의 면허가 설정된 만료 경고 기간에 들어가면 발생합니다. | [fleet_alert_license_expiring](https://docs.verifik.co/verifik-ko/resources/webhooks/events/fleet-alert-license-expiring.md) |
| `fleet_alert_license_expired` | 모니터링 중인 운전자의 면허가 만료되었거나 상태가 더 이상 유효하지 않으면 발생합니다. | [fleet_alert_license_expired](https://docs.verifik.co/verifik-ko/resources/webhooks/events/fleet-alert-license-expired.md) |
| `fleet_alert_new_driver_fine` | 모니터링 중인 운전자의 문서에 새 교통 과태료가 나타나면 발생합니다. 첫 조회에서 발견된 과태료는 해당되지 않습니다. | [fleet_alert_new_driver_fine](https://docs.verifik.co/verifik-ko/resources/webhooks/events/fleet-alert-new-driver-fine.md) |
| `fleet_alert_driver_fine_amount_changed` | 모니터링 중인 운전자의 기존 과태료 금액이 오르거나 내리면 발생합니다. | [fleet_alert_driver_fine_amount_changed](https://docs.verifik.co/verifik-ko/resources/webhooks/events/fleet-alert-driver-fine-amount-changed.md) |
| `fleet_alert_check_failed` | Fired when a scheduled SmartFleet official-source check could not complete after automated retries. | [fleet_alert_check_failed](https://docs.verifik.co/verifik-ko/resources/webhooks/events/fleet-alert-check-failed.md) |
| `fleet_alert_custom` | Fired when a custom or unclassified SmartFleet watch rule condition evaluates to true. | [fleet_alert_custom](https://docs.verifik.co/verifik-ko/resources/webhooks/events/fleet-alert-custom.md) |

### 페이로드 구조

전달 시 제품 웹훅 봉투 형식을 사용합니다. 이벤트 본문 구성은 다음과 같습니다:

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

최상위 구조는 다른 Verifik 제품과 동일한 공통 Webhook Events 형식(`type` + `object`)을 따릅니다. 새 선택 필드는 추가 속성으로 처리하세요.

### 채널 및 전달 상태

각 알림은 채널별 결과(`email`, `webhook`, `inApp`, `sms`, `whatsapp`)를 `pending` | `sent` | `failed` | `skipped` 상태로 저장하며, 대시보드의 차량군 **Alerts** 목록과 각 차량 상세의 **Alerts** 탭에서 확인할 수 있습니다.

### 관련 문서

- [웹훅 연동](/verifik-ko/resources/webhook-integration)
- [Webhook 생성](/verifik-ko/resources/create-a-webhook)
- [지원되는 이벤트](/verifik-ko/resources/supported-events)
