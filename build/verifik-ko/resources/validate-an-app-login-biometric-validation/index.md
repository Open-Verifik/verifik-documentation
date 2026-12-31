# 앱 로그인 생체 인증 확인

> 사용자가 제출한 생체 데이터를 처리하여 신원을 확인하고 검증 절차를 완료합니다
> Canonical docs: https://docs.verifik.co/verifik-ko/resources/validate-an-app-login-biometric-validation/

### Endpoint

**POST** `https://api.verifik.co/v2/biometric-validations/validate`

사용자가 제출한 생체 데이터를 처리하여 신원을 확인하고 검증 절차를 완료합니다

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer {YOURACCESSTOKEN}` | Yes |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `image` | `string` | Yes | — | 생체 인증을 위한 사용자 얼굴의 Base64 인코딩 이미지. Example: `base64_encoded_image_data`. |

### Example Request Body

```json
{
  "image": "base64_encoded_image_data"
}
```

### Sample Responses

#### 200

```json
{
  "success": true,
  "data": {
    "_id": "biometric_validation_123456789",
    "status": "completed",
    "verificationResults": {
      "livenessDetection": "passed",
      "identityMatch": "passed",
      "qualityScore": 0.95,
      "antiSpoofing": "passed"
    },
    "biometricData": {
      "faceImage": "base64_encoded_image",
      "template": "biometric_template_data",
      "quality": "good",
      "livenessScore": 0.95
    },
    "riskScore": 0.05,
    "completedAt": "2024-01-15T10:32:00Z",
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
  }
}
```

#### 400

```json
{
  "error": "Invalid biometric data",
  "message": "INVALID_BIOMETRIC_DATA"
}
```

#### 400 (Liveness Failed)

```json
{
  "error": "Liveness detection failed",
  "message": "LIVENESS_DETECTION_FAILED"
}
```

#### 400 (Identity Failed)

```json
{
  "error": "Identity verification failed",
  "message": "IDENTITY_VERIFICATION_FAILED"
}
```

### 개요

생체 인증은 얼굴 인식과 라이브니스 감지로 사용자의 신원을 처리하고 검증하는 Verifik 시스템 내 인스턴스입니다. 이 엔드포인트는 사용자가 제출한 생체 데이터를 처리하여 신원을 확인하고 검증 절차를 완료합니다. 일반적으로 사용자가 라이브니스 감지 세션을 완료한 후에 사용합니다.

### 기능

- **생체 확인**: 얼굴 인식 및 라이브니스 감지 처리
- **품질 평가**: 이미지 품질과 생체 템플릿 품질 분석
- **위조 방지 보호**: 가짜 생체 인증 시도에 대한 고급 보안
- **위험 점수**: 인증 결정을 위한 위험 점수 계산
- **인증 토큰**: 애플리케이션 접근을 위한 안전한 토큰 생성
- **다양한 프로그래밍 언어**: JavaScript, Python, PHP, Swift 지원
- **종합 결과**: 상세한 확인 결과 및 생체 데이터
- **보안 기능**: 라이브니스 세션 검증 및 안전한 토큰 생성

일반 텍스트 Markdown 레퍼런스

### 엔드포인트

```
POST https://api.verifik.co/v2/biometric-validations/validate
```

- 본문 매개변수: `image`
