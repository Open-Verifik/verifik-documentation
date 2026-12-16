# Webhook 이벤트 및 재전송

> /v2/webhook-events를 통해 코어 플랫폼 웹훅 전달 로그를 조회·필터링하고 재시도 이력을 확인하며 수동 재전송을 실행합니다.
> Canonical docs: https://docs.verifik.co/verifik-ko/resources/webhook-events/

모든 코어 플랫폼 웹훅 전송은 전달 상태, HTTP 상태 코드, 지연 시간(`latencyMs`), 시도 횟수, 오류 진단 및 전송 페이로드가 포함된 영구 `WebhookEvent` 레코드를 생성합니다. `/v2/webhook-events`로 전달 이력을 감사하고 재시도 체인을 확인하며 수동 재전송을 실행할 수 있습니다.

---

## 엔드포인트 요약

| 메서드 | 엔드포인트 | 용도 |
| --- | --- | --- |
| `GET` | `/v2/webhook-events` | 계정의 웹훅 전달 로그 목록 조회 및 필터링 |
| `GET` | `/v2/webhook-events/:id` | 단일 전달 로그 조회 (`?allSameEvents=true` 전달 시 모든 재시도 포함) |
| `PUT` | `/v2/webhook-events/:id/resend` | 과거 웹훅 이벤트를 즉시 동기 재전송 (ProjectFlow 및 제품 이벤트 모두 지원) |
| `POST` | `/v2/webhook-events/sync` | 대기 중인 웹훅 이벤트 전달 상태 동기화 |

---

## 1. Webhook 이벤트 목록 조회 (`GET /v2/webhook-events`)

웹훅, ProjectFlow, AppRegistration, 이벤트 유형 또는 전달 결과별로 로그를 필터링하여 조회합니다.

### 쿼리 파라미터

| 파라미터 | 타입 | 설명 |
| --- | --- | --- |
| `page` | `number` | 페이지 인덱스 (기본값 `1`) |
| `perPage` | `number` | 페이지당 레코드 수 (기본값 `20`) |
| `where_webhook` | `string` | Webhook `_id`로 필터링 |
| `where_projectFlow` | `string` | ProjectFlow `_id`로 필터링 |
| `where_appRegistration` | `string` | AppRegistration `_id`로 필터링 |
| `where_type` | `string` | 정확한 이벤트 `type` (예: `onboarding_app_registration_completed`, `onboarding_document_liveness_failed`) |
| `where_status` | `string` | 큐 상태 (`sent`, `queue`, `processing`, `received`, `failed`) |
| `where_response.status` | `string` | 결과 (`success` 또는 `fail`) |

```bash
curl -X GET "https://api.verifik.co/v2/webhook-events?where_webhook=66df272bf82f3bfab17dea9b&page=1&perPage=20" \
  -H "Authorization: Bearer <your_jwt_token>"
```

### 전달 레코드 예시

```json
{
  "_id": "674fa0129c114e0019b10021",
  "eventId": "evt_674fa0129c114e0019b10021",
  "webhook": "66df272bf82f3bfab17dea9b",
  "projectFlow": "66df24f4c80823e06a348019",
  "appRegistration": "674f9e2b1d8c3a001f4b9012",
  "type": "onboarding_document_liveness_failed",
  "status": "sent",
  "attempt": 1,
  "signed": true,
  "sentAt": "2026-10-30T22:25:01.104Z",
  "response": {
    "status": "success",
    "httpStatus": 200,
    "latencyMs": 118,
    "errorCode": null
  }
}
```

---

## 2. 이벤트 및 재시도 체인 검사 (`GET /v2/webhook-events/:id`)

특정 이벤트의 전체 페이로드 세부 정보를 조회합니다. `allSameEvents=true`를 전달하면 동일한 최초 전달(`firstEvent`)에 속한 모든 재시도 내역을 반환합니다.

```bash
curl -X GET "https://api.verifik.co/v2/webhook-events/674fa0129c114e0019b10021?allSameEvents=true" \
  -H "Authorization: Bearer <your_jwt_token>"
```

---

## 3. Webhook 이벤트 재전송 (`PUT /v2/webhook-events/:id/resend`)

웹훅의 현재 URL과 활성 서명 시크릿을 사용해 기록된 이벤트를 즉시 동기 재전송합니다. ProjectFlow 범위 이벤트(SmartEnroll)와 제품 단위 이벤트(Document Liveness, SmartFleet, SmartBatch, SmartSign) 모두에서 동작합니다.

```bash
curl -X PUT "https://api.verifik.co/v2/webhook-events/674fa0129c114e0019b10021/resend" \
  -H "Authorization: Bearer <your_jwt_token>"
```

재전송 요청은 동일한 `X-Verifik-Event-Id`를 유지하며 `X-Verifik-Attempt`를 증가시키고 새로운 `X-Verifik-Timestamp`와 `X-Verifik-Signature`를 생성합니다.

---

## 4. Webhook 이벤트 동기화 (`POST /v2/webhook-events/sync`)

워크스페이스의 대기 중인 웹훅 이벤트 전달 상태 동기화를 트리거합니다.

```bash
curl -X POST "https://api.verifik.co/v2/webhook-events/sync" \
  -H "Authorization: Bearer <your_jwt_token>" \
  -H "Content-Type: application/json"
```

---

## 관련 리소스

- [웹훅 개요](/verifik-ko/resources/webhooks)
- [Webhook 테스트](/verifik-ko/resources/test-a-webhook)
- [Webhook 시크릿 순환](/verifik-ko/resources/rotate-webhook-secret)
- [지원되는 이벤트](/verifik-ko/resources/supported-events)
