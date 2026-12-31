# Biometric Validation 객체

> Biometric Validation 객체는 생체 데이터로 사용자 신원을 확인하는 절차를 나타냅니다

> Canonical docs: https://docs.verifik.co/verifik-ko/resources/the-biometric-validation-object/
### 개요

Biometric Validation 객체는 Verifik 프로젝트에서 생체 데이터로 사용자 신원을 확인하는 절차를 나타냅니다. 얼굴 인식과 라이브니스 감지를 포함한 생체 인증 요청을 추적하고 관리하는 데 필요한 모든 정보를 담고 있습니다.

### 속성

#### `client`
유형: string (참조 ID)
Required: Read-Only

이 생체 인증 검증을 소유한 클라이언트 계정입니다. 인증 토큰을 기준으로 자동 설정됩니다.

#### `project`
유형: string (참조 ID)
필수: 아니요

이 생체 인증 검증이 수행되는 프로젝트입니다. 프로젝트를 생성할 때 만들어진 `_id`입니다.

#### `projectFlow`
유형: string (참조 ID)
필수: 예

이 생체 인증 검증이 수행되는 프로젝트 플로우입니다. 프로젝트 플로우를 생성할 때 만들어진 `_id`입니다.

#### `livenessSession`
유형: string (참조 ID)
필수: 아니요

이 생체 인증 검증과 연결된 라이브니스 감지 세션입니다. 사용자의 라이브니스 검증 과정을 추적합니다.

#### `appRegistration`
유형: string (참조 ID)
필수: 아니요

이 생체 인증 검증과 연결된 앱 등록 레코드입니다. 검증을 특정 사용자 등록 절차와 연결합니다.

#### `status`
유형: String
필수: 예

생체 인증 검증 절차의 현재 상태입니다. 가능한 값:

* `"new"` - 검증 요청이 생성되었으나 아직 처리되지 않음 (기본값)
* `"pending"` - 검증 진행 중
* `"completed"` - 생체 인증이 성공적으로 완료됨
* `"failed"` - 생체 인증 실패
* `"expired"` - 검증 세션 만료

#### `identifier`
유형: String
필수: 예

사용자 또는 세션의 고유 식별자(예: 이메일, 전화번호, 사용자 지정 ID).

#### `type`
유형: String
필수: 예

수행 중인 생체 인증 검증의 유형:

* `"validation"` - 일반 생체 신원 검증
* `"login"` - 사용자 인증 시 생체 인증
* `"onboarding"` - 사용자 등록 시 생체 인증

#### `expiresAt`
유형: Date
필수: 아니요

검증 세션의 만료 날짜와 시각입니다.

#### `redirectUrl`
유형: String
필수: 아니요

검증 성공 후 리디렉션할 URL.

#### `webhookUrl`
유형: String
필수: 아니요

검증 상태 알림용 웹훅 URL.

#### `requires2FA`
Type: Boolean
필수: 아니요

2단계 인증 필요 여부를 나타내는 플래그.

#### `ipAddress`
유형: String
필수: 아니요

검증을 수행하는 사용자의 IP 주소.

#### `sendViaEmail`
Type: Boolean
필수: 아니요

검증 링크를 이메일로 전송할지 지정하는 플래그입니다.

#### `email`
유형: String
필수: 아니요

검증 링크를 보낼 이메일 주소(sendViaEmail이 true이면 필수).

#### `language`
유형: String
필수: 아니요

이메일 템플릿 언어(en/es). 기본값은 "en"입니다.

#### `biometricData`
Type: Object
필수: 아니요

생체 데이터와 검증 결과를 포함합니다:

* `faceImage` - Base64로 인코딩된 얼굴 이미지
* `template` - 생체 템플릿 데이터
* `quality` - 이미지 품질 점수
* `livenessScore` - 라이브니스 감지 점수

#### `verificationResults`
Type: Object
필수: 아니요

검증 결과를 포함합니다:

* `livenessDetection` - 라이브니스 감지 결과
* `identityMatch` - 신원 매칭 결과
* `qualityScore` - 전체 품질 점수
* `antiSpoofing` - 위조 방지 탐지 결과

#### `riskScore`
유형: Number
필수: 아니요

검증의 위험 평가 점수입니다.

#### `createdAt`
유형: Date
필수: 예

생체 인증 검증이 생성된 시각입니다.

#### `updatedAt`
유형: Date
필수: 예

생체 인증 검증이 마지막으로 업데이트된 시각입니다.

#### `completedAt`
유형: Date
필수: 아니요

생체 인증 검증이 성공적으로 완료된 시각입니다.

### 객체 예시

```json
{
  "_id": "biometric_validation_123456789",
  "client": "client_123456789",
  "project": "project_123456789",
  "projectFlow": "flow_123456789",
  "livenessSession": "liveness_123456789",
  "appRegistration": "reg_123456789",
  "status": "completed",
  "identifier": "user@example.com",
  "type": "validation",
  "expiresAt": "2024-01-15T11:30:00Z",
  "redirectUrl": "https://example.com/success",
  "webhookUrl": "https://example.com/webhook",
  "requires2FA": false,
  "ipAddress": "192.168.1.1",
  "sendViaEmail": true,
  "email": "user@example.com",
  "language": "en",
  "biometricData": {
    "faceImage": "base64_encoded_image",
    "template": "biometric_template_data",
    "quality": "good",
    "livenessScore": 0.95
  },
  "verificationResults": {
    "livenessDetection": "passed",
    "identityMatch": "passed",
    "qualityScore": 0.95,
    "antiSpoofing": "passed"
  },
  "riskScore": 0.05,
  "createdAt": "2024-01-15T10:30:00Z",
  "updatedAt": "2024-01-15T10:32:00Z",
  "completedAt": "2024-01-15T10:32:00Z"
}
```
