# 생체 인증 검증 생성

> POST /v2/biometric-validations로 새 생체 인증 검증 요청을 생성합니다.
> Canonical docs: https://docs.verifik.co/verifik-ko/resources/create-a-biometric-validation/

### Endpoint

**POST** `https://api.verifik.co/v2/biometric-validations`

검증, 로그인, 온보딩, 일회용 링크 플로우에서 얼굴 인식과 패시브 라이브니스 감지로 사용자 신원을 확인하는 생체 인증 검증 세션을 생성합니다.

- SmartAccess 및 SmartEnroll 지원
- 이메일 링크 및 웹훅(선택 사항)

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `project` | `string` | Yes | — | 이 생체 인증 검증을 실행할 프로젝트의 고유 ObjectId입니다. Example: `project_123456789`. |
| `projectFlow` | `string` | Yes | — | 프로젝트 플로우 설정의 고유 ObjectId입니다. Example: `flow_123456789`. |
| `identifier` | `string` | Yes | — | 사용자 또는 세션의 고유 식별자입니다(이메일, 전화번호 또는 사용자 지정 ID). Example: `user@example.com`. |
| `type` | `string` | Yes | — | 검증 플로우 유형입니다(`validation`, `login`, `onboarding` 또는 `oneTimeLink`). Values: `validation`, `login`, `onboarding`, `oneTimeLink`. |
| `expiresAt` | `string` | No | — | 검증 세션의 ISO-8601 만료 시각입니다(선택 사항). Example: `2026-12-15T11:30:00Z`. |
| `redirectUrl` | `string` | No | — | 완료 후 리디렉션 URL(선택 사항). Example: `https://example.com/success`. |
| `webhookUrl` | `string` | No | — | 완료 알림을 받을 웹훅 URL입니다(선택 사항). Example: `https://example.com/webhook`. |
| `requires2FA` | `boolean` | No | `false` | 2단계 인증 필요 여부입니다. |
| `ipAddress` | `string` | No | — | 최종 사용자의 클라이언트 IP 주소입니다(선택 사항). Example: `192.168.1.1`. |
| `sendViaEmail` | `boolean` | No | `false` | 검증 링크를 이메일로 전송할지 지정하는 선택적 플래그입니다. |
| `email` | `string` | Conditional | — | 수신자 이메일 주소입니다(`sendViaEmail`이 `true`이면 필수). Example: `user@example.com`. |
| `language` | `string` | No | `en` | 이메일 템플릿 언어입니다(`en` 또는 `es`). Values: `en`, `es`. |

### Example Request Body

```json
{
  "project": "project_123456789",
  "projectFlow": "flow_123456789",
  "identifier": "user@example.com",
  "type": "validation",
  "expiresAt": "2026-12-15T11:30:00Z",
  "redirectUrl": "https://example.com/success",
  "webhookUrl": "https://example.com/webhook",
  "requires2FA": false,
  "ipAddress": "192.168.1.1",
  "sendViaEmail": true,
  "email": "user@example.com",
  "language": "en"
}
```

### Sample Responses

#### 200 OK

생체 인증 세션이 생성되었습니다.

```json
{
  "success": true,
  "data": {
    "_id": "biometric_validation_123456789",
    "client": "client_123456789",
    "project": "project_123456789",
    "projectFlow": "flow_123456789",
    "status": "new",
    "identifier": "user@example.com",
    "type": "validation",
    "expiresAt": "2026-12-15T11:30:00Z",
    "redirectUrl": "https://example.com/success",
    "webhookUrl": "https://example.com/webhook",
    "requires2FA": false,
    "ipAddress": "192.168.1.1",
    "sendViaEmail": true,
    "email": "user@example.com",
    "language": "en",
    "createdAt": "2026-12-09T10:30:00Z",
    "updatedAt": "2026-12-09T10:30:00Z"
  }
}
```

#### 409 MissingParameter

필수 매개변수가 없거나 유효하지 않습니다.

```json
{
  "code": "MissingParameter",
  "message": "\"project\" is required"
}
```

## `type` 값

- `validation` — 일반 생체 신원 검증.
- `login` — 사용자 인증 시 생체 인증.
- `onboarding` — 사용자 등록 시 생체 인증.
- `oneTimeLink` — 호스팅된 일회용 생체 인증 링크.

일반 텍스트 Markdown 레퍼런스

### 엔드포인트

```
POST https://api.verifik.co/v2/biometric-validations
```

- 헤더: `Content-Type: application/json`, `Authorization: Bearer <token>`
- 필수 본문: `project`, `projectFlow`, `identifier`, `type` (`validation` | `login` | `onboarding` | `oneTimeLink`).
