# App Registration 객체

> Canonical docs: https://docs.verifik.co/verifik-ko/resources/the-app-registration-object/
### 개요

App Registration 객체는 Verifik 프로젝트 내 사용자 등록 절차를 나타냅니다. 사용자 등록 요청과 관련 검증 절차를 추적하고 관리하는 데 필요한 모든 정보를 담고 있습니다.

### 속성

#### `client`
**유형:** string (참조 ID)
**필수:** 예

이 등록과 연결된 클라이언트입니다.

#### `project`
**유형:** string (참조 ID)
**필수:** 예

이 등록이 속한 프로젝트입니다.

#### `projectFlow`
**유형:** string (참조 ID)
**필수:** 예

이 등록에 사용되는 플로우 설정입니다.

#### `smartLink`
**유형:** String
**필수:** 아니요

해당 제품으로 등록이 생성된 경우의 **OneTimeLink**(`link.verifik.co`) 참조입니다. 호스팅된 SmartEnroll을 이어서 진행하는 URL이 **아닙니다**. 완료되지 않은 `/verify/{projectId}` 세션을 재개하려면 [앱 등록 링크 재전송](/verifik-ko/resources/app-registrations/resend-an-app-registration-link)을 호출하세요.

#### `status`
**유형:** String
**필수:** 예

등록 절차의 현재 상태입니다. 가능한 값:
* `STARTED` - 등록 요청이 생성되었으나 아직 처리되지 않음
* `ONGOING` - 등록 진행 중
* `COMPLETED` - 등록이 성공적으로 완료됨
* `COMPLETED_WITHOUT_KYC` - KYC 검증 없이 등록 완료
* `FAILED` - 등록 실패
* `NEEDS_MANUAL_VERIFICATION` - 등록에 수동 검토 필요
* `EXPIRED` - 등록 세션 만료

#### `email`
**유형:** String
**필수:** 아니요

등록할 사용자의 이메일 주소. `email` 또는 `phone` 중 하나는 필수입니다.

#### `phone`
**유형:** String
**필수:** 아니요

등록할 사용자의 전화번호입니다. `email` 또는 `phone` 중 하나는 필수입니다.

#### `countryCode`
**유형:** String
**필수:** 아니요

전화번호의 국가 코드입니다. `phone`을 제공하면 필수입니다. 형식: `+123`

#### `fullName`
**유형:** String
**필수:** 아니요

등록하는 사람의 전체 이름입니다. 대신 `firstName`과 `lastName`을 사용할 수도 있습니다.

#### `firstName`
**유형:** String
**필수:** 아니요

등록할 사람의 이름.

#### `lastName`
**유형:** String
**필수:** 아니요

등록할 사람의 성.

#### `language`
**유형:** String
**필수:** 아니요

이 등록의 OTP 및 관련 이메일에 사용되는 언어입니다(일반적인 값: `en`, `es`. 백엔드는 `fr`, `br`, `ja` 등도 지원). 호스팅된 SmartEnroll SDK는 등록자가 사용 중인 UI 언어를 기준으로 이 값을 설정합니다. 프로젝트 플로우 이메일 템플릿 편집기에서 언어 탭을 수정하면 해당 언어의 문구만 저장되며, 발송 언어는 바뀌지 않습니다. 기본값: `"en"`.

#### `currentStep`
**유형:** String
**필수:** 예

등록 절차의 현재 단계입니다.

#### `informationValidation`
**유형:** string (참조 ID)
**필수:** 아니요

기본 정보를 수집한 경우 Information Validation 객체에 대한 참조입니다.

#### `emailValidation`
**유형:** string (참조 ID)
**필수:** 아니요

이메일 검증을 수행한 경우 Email Validation 객체에 대한 참조입니다.

#### `phoneValidation`
**유형:** string (참조 ID)
**필수:** 아니요

전화번호 검증을 수행한 경우 Phone Validation 객체에 대한 참조입니다.

#### `biometricValidation`
**유형:** string (참조 ID)
**필수:** 아니요

생체 인증 검증을 수행한 경우 Biometric Validation 객체에 대한 참조입니다.

#### `documentValidation`
**유형:** string (참조 ID)
**필수:** 아니요

문서 검증을 수행한 경우 Document Validation 객체에 대한 참조입니다.

#### `person`
**유형:** string (참조 ID)
**필수:** 아니요

생체 인증 검증 중에 생성된 Person 객체에 대한 참조입니다.

#### `assignedCollection`
**유형:** string (참조 ID)
**필수:** 아니요

생체 데이터 저장에 지정된 Collection에 대한 참조입니다.

#### `zelfKey`
**유형:** Object 또는 null
**필수:** 아니요

`ProjectFlow`에서 통합 **HumanID (`humanAuthn`)**를 활성화하면 채워집니다. 생성된 HumanID 자격 증명의 메타데이터(`enabled`, `mode`, `outputFormat`, `storageProvider` `"ipfs" | "cloud" | "none"`, 증명 URI/QR 참조)를 포함합니다. `onboarding_app_registration_completed` 웹훅 페이로드에도 포함됩니다.

#### `manualReviewLog`
**유형:** Object 배열
**필수:** 아니요

담당자의 수동 검증 결정과 `adminOverride` 상태 전환에 대한 변경 불가능한 감사 기록입니다(검토자 ID, 이전 상태, 새 상태, 사유/메모, 타임스탬프).

#### `createdAt`
**유형:** Date
**필수:** 예

앱 등록이 생성된 시각입니다.

#### `updatedAt`
**유형:** Date
**필수:** 예

앱 등록이 마지막으로 업데이트된 시각입니다.

### 객체 예시

```json
{
  "_id": "app_registration_123456789",
  "client": "client_123456789",
  "project": "project_123456789",
  "projectFlow": "flow_123456789",
  "smartLink": "smart_link_123456789",
  "status": "COMPLETED",
  "email": "user@example.com",
  "phone": "1234567890",
  "countryCode": "+1",
  "fullName": "John Doe",
  "language": "en",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "emailValidation": "email_validation_123456789",
  "phoneValidation": "phone_validation_123456789",
  "biometricValidation": "biometric_validation_123456789",
  "documentValidation": "document_validation_123456789",
  "zelfKey": {
    "enabled": true,
    "mode": "human_id",
    "outputFormat": "qr_code",
    "storageProvider": "cloud"
  },
  "manualReviewLog": [],
  "ipAddress": "192.168.1.1",
  "userAgent": "Mozilla/5.0...",
  "expiresAt": "2024-01-15T11:30:00Z",
  "createdAt": "2024-01-15T10:30:00Z",
  "updatedAt": "2024-01-15T10:32:00Z",
  "completedAt": "2024-01-15T10:32:00Z"
}
```
