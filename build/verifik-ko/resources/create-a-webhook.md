# Webhook 생성

> Verifik 서명 알림을 수신할 새 웹훅을 생성합니다.
> Canonical docs: https://docs.verifik.co/verifik-ko/resources/create-a-webhook/

### Endpoint

**POST** `https://api.verifik.co/v2/webhooks`

계정에 새 웹훅을 생성하는 API입니다. 생성 단계 또는 이후 업데이트 시 ProjectFlow와 연결할 수 있습니다.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `url` | `string` | Yes | — | Verifik이 POST로 이벤트를 전송할 HTTPS URL입니다. Example: `https://your-app.example.com/webhooks/verifik`. |
| `name` | `string` | Yes | — | 웹훅을 쉽게 식별하기 위한 이름입니다. Example: `KYC Onboarding Events`. |
| `isActive` | `boolean` | Yes | — | 필요에 따라 웹훅을 활성화/비활성화하는 불리언 값입니다. Example: `true`. |
| `description` | `string` | No | — | 웹훅의 용도를 기록하는 선택 설명입니다. Example: `Receives signed KYC verification completion events`. |
| `link` | `array` | No | — | 즉시 연결할 ProjectFlow ID 배열입니다 (integrations.webhook과 레거시 webhook 모두 동기화). Example: `["66df24f4c80823e06a348019"]`. |
| `events` | `array` | No | — | 선택적 이벤트 구독 필터입니다. 빈 배열 []은 모든 이벤트를 구독합니다. 정확한 이름 또는 접두사 와일드카드(예: onboarding_*, document_liveness_*)를 지원합니다. Example: `["onboarding_*", "document_liveness_*"]`. |
| `notification` | `object` | No | — | 이메일 알림 설정 ({ email, success, fail }). 기본값은 { success: false, fail: true }입니다. Example: `{"email":"alerts@example.com","success":false,"fail":true}`. |
| `timeoutMs` | `number` | No | — | 전달 타임아웃(밀리초, 2000~15000 범위, 기본값 10000). |

### Example Request Body

```json
{
  "url": "https://your-app.example.com/webhooks/verifik",
  "name": "KYC Onboarding Events",
  "isActive": true,
  "description": "Receives signed KYC verification completion events",
  "link": [
    "66df24f4c80823e06a348019"
  ],
  "events": [
    "onboarding_*",
    "document_liveness_*"
  ],
  "notification": {
    "email": "alerts@example.com",
    "success": false,
    "fail": true
  },
  "timeoutMs": 10000
}
```

### Sample Responses

#### 200 OK

```json
{
  "data": {
    "client": "613375a1eab2fe08527f81e2",
    "projectFlow": [
      "66df24f4c80823e06a348019"
    ],
    "events": [
      "onboarding_*",
      "document_liveness_*"
    ],
    "isActive": true,
    "name": "KYC Onboarding Events",
    "url": "https://your-app.example.com/webhooks/verifik",
    "timeoutMs": 10000,
    "signingSecret": "whsec_4f8e2a1b9c3d7e6f0a1b2c3d4e5f6a7b8c9d0e1f2a3b4c5d",
    "signingSecretPreview": "whsec_••••4c5d",
    "notification": {
      "email": "alerts@example.com",
      "success": false,
      "fail": true,
      "_id": "66df272bf82f3bfab17dea9a"
    },
    "_id": "66df272bf82f3bfab17dea9b",
    "updatedAt": "2026-10-30T16:49:47.373Z",
    "createdAt": "2026-10-30T16:49:47.373Z",
    "__v": 0
  }
}
```

#### 400 Bad Request

```json
{
  "code": "MissingParameter",
  "message": "missing url\n"
}
```

:::important 일회성 `signingSecret`을 안전하게 보관하세요
평문 `signingSecret`(`whsec_...`)은 `POST /v2/webhooks` 응답에서 **단 한 번만** 반환됩니다. 즉시 시크릿 매니저나 환경 변수에 저장하세요. 이후 `GET` 요청에서는 `signingSecretPreview`만 반환됩니다. 시크릿을 분실한 경우 [Webhook 시크릿 순환](/verifik-ko/resources/rotate-webhook-secret)을 호출하세요.

일반 텍스트 Markdown 레퍼런스

### Endpoint

```
POST https://api.verifik.co/v2/webhooks
```

- 본문 파라미터: `url`, `name`, `isActive`, `description`, `link`, `events`, `notification`, `timeoutMs`
