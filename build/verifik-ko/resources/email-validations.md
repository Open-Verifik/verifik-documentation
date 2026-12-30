# 이메일 검증

> 사용자 이메일 주소를 처리하고 검증하는 핵심 검증 시스템

> Canonical docs: https://docs.verifik.co/verifik-ko/resources/email-validations/
### 개요

이메일 검증은 인증 및 등록 과정에서 사용자 이메일 주소를 처리하고 검증하는 Verifik의 핵심 검증 시스템입니다. 안전한 인증 코드로 이메일 소유권을 확인하여 사용자가 본인이 맞는지 보장하는 보안 검문소라고 생각하면 됩니다.

### 이메일 검증 작동 방식

각 이메일 검증은 사용자가 제출한 이메일 주소를 처리하는 단일 검증 세션을 나타냅니다. 가입, 로그인, 계정 확인 중에 사용자가 이메일을 입력하면 Verifik은 이메일 검증을 생성하여 안전한 인증 코드를 전송하고 이메일 소유권을 확인합니다.

현재 이메일 검증은 다음 유형을 지원합니다:

* **validation** - 표준 이메일 검증 절차
* **login** - 사용자 인증을 위한 이메일 검증
* **onboarding** - 신규 사용자 등록을 위한 이메일 검증
* **oneTimeLink** - 일회용 접근 링크 검증

### 이메일 검증에서 추적하는 항목

이메일 검증은 이메일 확인의 모든 측면을 처리하는 종합 검증 시스템입니다:

#### 이메일 정보
* 이메일 주소 및 소유권 확인
* 사용자 이름 및 연락처 정보
* 프로젝트 및 클라이언트 연결
* 검증 방식 및 보안 설정

#### 검증 절차
* 일회용 비밀번호(OTP) 생성 및 전송
* 이메일 발송 상태 및 전달 확인
* 코드 검증 및 검증 시도
* 만료 및 보안 관리

#### 보안 기능
* 요청 빈도 제한 및 남용 방지
* 안전한 코드 생성 및 검증
* 전달 추적 및 확인
* 사기 탐지 및 예방

### API 엔드포인트

#### 이메일 검증 생성
```http
POST https://api.verifik.co/v2/email-validations
```

#### 모든 이메일 검증 목록 조회
```http
GET https://api.verifik.co/v2/email-validations
```

#### 이메일 검증 조회
```http
GET https://api.verifik.co/v2/email-validations/{validationId}
```

#### 이메일 검증 확인
```http
POST https://api.verifik.co/v2/email-validations/{validationId}/validate
```

### 이메일 검증 객체 구조

```json
{
  "id": "email_validation_123456789",
  "email": "user@example.com",
  "status": "completed",
  "type": "validation",
  "verificationCode": "123456",
  "attempts": 1,
  "maxAttempts": 3,
  "expiresAt": "2024-01-15T11:30:00Z",
  "deliveryStatus": "delivered",
  "validatedAt": "2024-01-15T10:32:00Z",
  "createdAt": "2024-01-15T10:30:00Z"
}
```

### 사용 사례

- **사용자 인증**: 안전한 로그인을 위해 이메일 소유권을 확인합니다
- **계정 등록**: 가입 시 이메일 주소 확인
- **비밀번호 재설정**: 비밀번호 복구를 위해 이메일 소유권을 확인합니다
- **보안**: 이메일 검증으로 계정 보안을 강화합니다
