# Webhook 객체

> Webhook 객체는 Verifik 알림을 수신하기 위한 웹훅 구성을 나타냅니다.

> Canonical docs: https://docs.verifik.co/verifik-ko/resources/the-webhook-object/
### 개요

Webhook 객체는 Verifik이 백엔드로 이벤트 알림을 전송하기 위한 웹훅 구성을 정의합니다.

### 속성

#### `client`

**타입:** string (참조 ID)
**필수:** 예

웹훅과 연결된 클라이언트 참조입니다. 특정 클라이언트 계정에 웹훅을 연결하는 필수 필드입니다.

#### `projectFlow`

**타입:** string 배열 (참조 ID)
**필수:** 아니오

`ProjectFlow` 객체 참조 배열입니다. 지정하지 않으면 빈 배열이 기본값입니다. ProjectFlow를 연결하거나 해제하면 `projectFlow.integrations.webhook`과 레거시 `projectFlow.webhook`이 모두 동기화됩니다.

#### `batchConfigurations`

**타입:** string 배열 (참조 ID)
**필수:** 아니오

이 웹훅에 연결된 SmartBatch / SmartReports 배치 구성 참조 배열입니다.

#### `events`

**타입:** string 배열
**필수:** 아니오

구독할 이벤트 유형 목록(선택)입니다. 빈 배열 `[]` 또는 `["*"]`는 연결된 ProjectFlow 및 제품의 모든 이벤트를 구독합니다. 정확한 이벤트 이름(예: `onboarding_app_registration_completed`, `document_liveness_failed`) 및 접두사 와일드카드(예: `onboarding_*`, `document_liveness_*`, `fleet_*`, `smart_batch_*`)를 지원합니다.

#### `signingSecretPreview`

**타입:** String | null
**필수:** 아니오 (읽기 전용)

웹훅의 활성 HMAC-SHA256 서명 시크릿의 마스킹된 미리보기입니다(예: `whsec_••••7e6f`). 전체 `signingSecret`은 `POST /v2/webhooks` 생성 또는 `POST /v2/webhooks/:id/rotate-secret` 순환 시 **1회만** 반환되며 저장 시 암호화됩니다.

#### `timeoutMs`

**타입:** Number
**필수:** 아니오

요청당 HTTP 전달 타임아웃(밀리초)입니다. 기본값은 `10000`이며 허용 범위는 `2000`–`15000`입니다.

#### `statistics`

**타입:** Object
**필수:** 아니오

웹훅과 관련된 통계 데이터를 저장합니다. 기본값은 빈 객체 `{}`입니다.

#### `isActive`

**타입:** Boolean
**필수:** 예

웹훅 활성화 여부(`true` 또는 `false`)를 나타냅니다.

#### `name`

**타입:** String
**필수:** 예

웹훅을 쉽게 식별하기 위한 이름입니다.

#### `url`

**타입:** String
**필수:** 예

웹훅이 알림을 전송할 대상 HTTPS URL 엔드포인트입니다.

#### `description`

**타입:** String
**필수:** 아니오

웹훅의 용도나 세부 정보를 설명하는 선택 문자열입니다.

#### `notification`

**타입:** Object
**필수:** 아니오

웹훅의 이메일 알림 설정을 포함합니다. 선택적 하위 필드:

* **email** - `String` - 선택 - 알림을 수신할 이메일 주소입니다.
* **success** - `Boolean` - 선택 - 성공 이벤트 시 이메일 알림 발송 여부입니다. 기본값은 `false`입니다.
* **fail** - `Boolean` - 선택 - 실패 이벤트 시 이메일 알림 발송 여부입니다. 기본값은 `true`입니다.

### 객체 예시

```json
{
  "_id": "66df272bf82f3bfab17dea9b",
  "client": "613a4b978482f60fd31bd7b7",
  "projectFlow": ["613a4b978482f60fd31bd7b8", "613a4b978482f60fd31bd7b9"],
  "batchConfigurations": [],
  "events": ["onboarding_*", "document_liveness_*"],
  "signingSecretPreview": "whsec_••••7e6f",
  "timeoutMs": 10000,
  "statistics": {},
  "isActive": true,
  "name": "KYC & Document Liveness Webhook",
  "url": "https://api.example.com/webhooks/verifik",
  "description": "Receives signed SmartEnroll and Document Liveness callbacks.",
  "notification": {
    "email": "alerts@example.com",
    "success": false,
    "fail": true
  }
}
```

### 주요 기능

- **클라이언트 연결**: 웹훅을 특정 클라이언트 계정에 바인딩
- **ProjectFlow 연동**: 하나의 웹훅을 여러 프로젝트 플로우에 연결
- **HMAC 서명 및 필터링**: `whsec_` 시크릿, `events` 필터, 구성 가능한 `timeoutMs`
- **이메일 알림 설정**: 성공/실패 전달에 대한 이메일 알림 구성
- **통계 추적**: 웹훅 성능 및 사용 현황 모니터링
