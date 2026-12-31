# 생체 인증

> 사용자 생체 데이터를 처리하고 검증하는 핵심 검증 시스템

> Canonical docs: https://docs.verifik.co/verifik-ko/resources/biometric-validations/
### 개요

생체 인증 검증은 인증 및 등록 과정에서 사용자의 생체 데이터를 처리하고 검증하는 Verifik의 핵심 검증 시스템입니다. 얼굴 인식과 라이브니스 감지로 생체 신원을 확인하여 사용자가 본인이 맞는지 보장하는 보안 검문소라고 생각하면 됩니다.

### 생체 인증 작동 방식

각 생체 인증 검증은 사용자가 제출한 생체 데이터를 처리하는 단일 검증 세션을 나타냅니다. 가입, 로그인, 계정 확인 중에 사용자가 셀피를 찍거나 생체 데이터를 제공하면 Verifik은 생체 인증 검증을 생성해 데이터를 분석하고 사용자의 신원을 확인합니다.

현재 생체 인증은 다음 유형을 지원합니다:

* **validation** - 표준 생체 인증 절차
* **login** - 사용자 인증을 위한 생체 인증
* **onboarding** - 신규 사용자 등록을 위한 생체 인증
* **liveness** - 라이브니스 감지 및 위조 방지

### 생체 인증에서 추적하는 항목

생체 인증 검증은 생체 인증의 모든 측면을 처리하는 종합 검증 시스템입니다:

#### 생체 정보:
* 얼굴 인식 및 신원 매칭
* 라이브니스 감지 및 위조 방지
* 품질 평가 및 이미지 분석
* 사용자 신원 확인

#### 검증 절차:
* 이미지 촬영 및 처리
* 생체 템플릿 생성
* 신원 매칭 및 비교
* 라이브니스 감지 및 검증

#### 보안 기능:
* 위조 방지 및 사기 탐지
* 품질 평가 및 검증
* 템플릿 매칭 및 비교
* 위험 평가 및 점수 산정

### API 엔드포인트

#### 생체 인증 검증 생성
```http
POST https://api.verifik.co/v2/biometric-validations
```

#### 모든 생체 인증 검증 목록 조회
```http
GET https://api.verifik.co/v2/biometric-validations
```

#### 생체 인증 검증 조회
```http
GET https://api.verifik.co/v2/biometric-validations/{validationId}
```

### 생체 인증 객체 구조

```json
{
  "id": "biometric_validation_123456789",
  "userId": "user_123456789",
  "status": "completed",
  "type": "validation",
  "biometricData": {
    "faceImage": "base64_encoded_image",
    "template": "biometric_template_data",
    "quality": "good"
  },
  "verificationResults": {
    "livenessDetection": "passed",
    "identityMatch": "passed",
    "qualityScore": 0.95,
    "antiSpoofing": "passed"
  },
  "riskScore": 0.05,
  "createdAt": "2024-01-15T10:30:00Z",
  "completedAt": "2024-01-15T10:32:00Z"
}
```

### 사용 사례

- **사용자 인증**: 생체 인증으로 신원을 확인합니다
- **계정 등록**: 가입 시 사용자 신원 확인
- **사기 방지**: 생체 정보 위조 공격을 탐지하고 차단합니다
- **보안**: 생체 인증으로 계정 보안을 강화합니다
