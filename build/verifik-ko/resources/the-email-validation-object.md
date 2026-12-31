# Email Validation 객체

> Canonical docs: https://docs.verifik.co/verifik-ko/resources/the-email-validation-object/
### 개요

Email Validation 객체는 Verifik 프로젝트 내 이메일 주소 검증 절차를 나타냅니다. 이메일 검증 요청을 추적하고 관리하는 데 필요한 모든 정보를 담고 있습니다.

### 속성

#### `client`

**유형:** string (참조 ID)
**필수:** 선택 사항

이 이메일 검증을 소유한 클라이언트 계정입니다. 인증 토큰을 기준으로 자동 설정됩니다.

#### `project`

**유형:** string (참조 ID)
**필수:** 선택 사항

이 이메일 검증이 수행되는 프로젝트입니다. 프로젝트를 생성할 때 만들어진 `_id`입니다.

#### `projectFlow`

**유형:** string (참조 ID)
**필수:** 필수

이 이메일 검증이 수행되는 프로젝트 플로우입니다. 프로젝트 플로우를 생성할 때 만들어진 `_id`입니다.

#### `status`

**유형:** String
**필수:** 필수

이메일 검증 절차의 현재 상태입니다. 가능한 값:

* `"new"` - 검증 요청이 생성되었으나 아직 처리되지 않음 (기본값)
* `"sent"` - 사용자에게 인증 이메일이 전송됨
* `"validated"` - 이메일 검증이 성공적으로 완료됨
* `"expired"` - 검증 코드 만료
* `"failed"` - 검증이 실패했거나 거부됨

#### `email`

**유형:** String
**필수:** 필수

검증 중인 이메일 주소입니다. 공백은 자동으로 제거되고 소문자로 변환됩니다.

#### `type`

**유형:** String
**필수:** 필수

수행 중인 이메일 검증의 유형:

* `"validation"` - 표준 이메일 검증
* `"login"` - 로그인용 이메일 검증
* `"onboarding"` - 신규 사용자 등록용 이메일 검증
* `"oneTimeLink"` - 일회용 접근 링크 검증

#### `validationMethod`

**유형:** String
**필수:** 필수

이메일 검증에 사용된 방식:

* `"verificationCode"` - 이메일로 전송되는 OTP 코드
* `"oneTimeLink"` - 이메일로 전송되는 일회용 링크

#### `verificationCode`

**유형:** String
**필수:** 선택 사항

이메일 검증용으로 생성된 OTP 코드입니다(`validationMethod`가 `"verificationCode"`인 경우에만 포함됨).

#### `expiresAt`

**유형:** Date
**필수:** 선택 사항

검증 코드의 만료 날짜와 시각입니다.

#### `redirectUrl`

**유형:** String
**필수:** 선택 사항

검증 성공 후 리디렉션할 URL.

#### `webhookUrl`

**유형:** String
**필수:** 선택 사항

검증 상태 알림용 웹훅 URL.

#### `identityUrl`

**유형:** String
**필수:** 선택 사항

추가 검증 단계를 위한 신원 확인 URL입니다.

#### `requires2FA`

**유형:** Boolean
**필수:** 선택 사항

2단계 인증 필요 여부를 나타내는 플래그.

#### `ipAddress`

**유형:** String
**필수:** 선택 사항

검증을 수행하는 사용자의 IP 주소.

#### `attempts`

**유형:** Number
**필수:** 선택 사항

수행된 검증 시도 횟수입니다.

#### `maxAttempts`

**유형:** Number
**필수:** 선택 사항

허용되는 최대 검증 시도 횟수입니다.

#### `createdAt`

**유형:** Date
**필수:** 필수

이메일 검증이 생성된 시각입니다.

#### `updatedAt`

**유형:** Date
**필수:** 필수

이메일 검증이 마지막으로 업데이트된 시각입니다.

#### `validatedAt`

**유형:** Date
**필수:** 선택 사항

이메일 검증이 성공적으로 완료된 시각입니다.

### 객체 예시

```json
{
  "_id": "email_validation_123456789",
  "client": "client_123456789",
  "project": "project_123456789",
  "projectFlow": "flow_123456789",
  "status": "validated",
  "email": "user@example.com",
  "type": "validation",
  "validationMethod": "verificationCode",
  "verificationCode": "123456",
  "expiresAt": "2024-01-15T11:30:00Z",
  "redirectUrl": "https://example.com/success",
  "webhookUrl": "https://example.com/webhook",
  "requires2FA": false,
  "ipAddress": "192.168.1.1",
  "attempts": 1,
  "maxAttempts": 3,
  "createdAt": "2024-01-15T10:30:00Z",
  "updatedAt": "2024-01-15T10:32:00Z",
  "validatedAt": "2024-01-15T10:32:00Z"
}
```
