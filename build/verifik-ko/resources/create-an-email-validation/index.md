# 이메일 검증 생성

> 새 이메일 검증 요청을 생성합니다
> Canonical docs: https://docs.verifik.co/verifik-ko/resources/create-an-email-validation/

### Endpoint

**POST** `https://api.verifik.co/v2/email-validations`

이메일 검증은 인증 및 등록 과정에서 이메일 주소를 처리하고 검증할 수 있게 해주는 Verifik 시스템 내 인스턴스입니다. 이 절차는 사용자 이메일 주소의 진위를 보장하고 이메일 전송을 통한 안전한 검증을 제공합니다.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `project` | `String` | Yes | — | 이 이메일 검증을 사용할 프로젝트의 고유 식별자입니다. Example: `project_123456789`. |
| `validationMethod` | `String` | Yes | — | 검증 방식이며 verificationCode 또는 oneTimeLink로 설정합니다. |
| `email` | `String` | Yes | — | 검증할 이메일 주소입니다(공백은 자동으로 제거되고 소문자로 변환됨). Example: `user@example.com`. |
| `type` | `String` | Yes | — | 검증 유형: validation, login, onboarding 또는 oneTimeLink. |
| `expiresAt` | `String` | No | — | 검증 코드의 만료일입니다(선택 사항). Example: `2024-01-15T11:30:00Z`. |
| `redirectUrl` | `String` | No | — | 검증 후 리디렉션할 선택적 URL. Example: `https://example.com/success`. |
| `webhookUrl` | `String` | No | — | 검증 알림용 선택적 웹훅 URL. Example: `https://example.com/webhook`. |
| `identityUrl` | `String` | No | — | 신원 확인 URL입니다(선택 사항). |
| `requires2FA` | `Boolean` | No | — | 2단계 인증 필요 여부를 나타내는 선택적 플래그. Example: `false`. |

### Example Request Body

```json
{
  "project": "project_123456789",
  "validationMethod": "verificationCode",
  "email": "user@example.com",
  "type": "validation",
  "expiresAt": "2024-01-15T11:30:00Z",
  "redirectUrl": "https://example.com/success",
  "webhookUrl": "https://example.com/webhook",
  "requires2FA": false,
  "ipAddress": "192.168.1.1"
}
```

### Sample Responses

#### 200

```json
{
  "success": true,
  "data": {
    "_id": "email_validation_123456789",
    "client": "client_123456789",
    "project": "project_123456789",
    "projectFlow": "flow_123456789",
    "status": "sent",
    "email": "user@example.com",
    "type": "validation",
    "validationMethod": "verificationCode",
    "verificationCode": "123456",
    "expiresAt": "2024-01-15T11:30:00Z",
    "redirectUrl": "https://example.com/success",
    "webhookUrl": "https://example.com/webhook",
    "requires2FA": false,
    "ipAddress": "192.168.1.1",
    "attempts": 0,
    "maxAttempts": 3,
    "createdAt": "2024-01-15T10:30:00Z",
    "updatedAt": "2024-01-15T10:30:00Z"
  },
  "signature": {
    "dateTime": "April 11, 2023 12:25 PM",
    "message": "Certified by Verifik.co"
  }
}
```

#### 400

```json
{
  "success": false,
  "error": "Invalid email address",
  "code": "INVALID_EMAIL"
}
```

#### `Content-Type`

**유형:** String
**필수:** 필수
**값:** `application/json`

#### `Authorization`

**유형:** String
**필수:** 필수
**값:** `Bearer {YOUR_ACCESS_TOKEN}`

### `validationMethod` 값

| 값              | 설명                                                            |
| ------------------ | ---------------------------------------------------------------------- |
| `verificationCode` | 이메일 주소로 6자리 OTP 코드를 전송합니다                        |
| `oneTimeLink`      | 이메일 주소로 일회용 링크를 전송합니다                          |

### 특징

- **검증 생성**: 전체 설정을 갖춘 새 이메일 검증을 생성합니다
- **다양한 방식**: 인증 코드와 일회용 링크를 지원합니다
- **검증 유형**: 표준 검증, 로그인, 온보딩, 고유 링크
- **고급 설정**: 리디렉션 URL, 웹훅, 2단계 인증
- **보안**: 시도 횟수 제어, 만료, 남용 방지
- **다양한 언어**: JavaScript, Python, PHP, Swift 지원
- **오류 처리**: 시나리오별 상세 오류 응답

일반 텍스트 Markdown 레퍼런스

### 엔드포인트

```
POST https://api.verifik.co/v2/email-validations
```

- 본문 매개변수: `project`, `validationMethod`, `email`, `type`, `expiresAt`, `redirectUrl`, `webhookUrl`, `identityUrl`, `requires2FA`
