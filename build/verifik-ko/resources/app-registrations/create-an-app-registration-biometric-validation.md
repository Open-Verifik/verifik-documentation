# 앱 등록 생체 인증 생성

> 얼굴 인식과 라이브니스 감지를 사용하여 앱 등록용 생체 인증을 생성합니다
> Canonical docs: https://docs.verifik.co/verifik-ko/resources/app-registrations/create-an-app-registration-biometric-validation/

### Endpoint

**POST** `https://api.verifik.co/v2/biometric-validations/app-registration`

생체 인증은 온보딩 과정에서 얼굴 인식과 라이브니스 감지로 사용자의 신원을 처리하고 검증하는 Verifik 시스템 내 인스턴스입니다. 이 절차는 고급 보안 기술로 사용자의 고유한 생체 특성을 확인하여 사용자의 진위를 보장합니다…

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `image` | `string` | Yes | — | 생체 인증과 라이브니스 감지에 사용할 Base64 인코딩 얼굴 이미지. 이미지는 데이터 URI 형식이어야 합니다(예: data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQ...) |
| `os` | `string` | Yes | — | 기기의 운영 체제. 유효한 값: DESKTOP, IOS, ANDROID |
| `force` | `boolean` | No | `s` | 개인이 이미 존재하더라도 강제로 생성하는 선택적 플래그. 기본값은 false입니다. true로 설정하면 필요한 경우 기존 개인 레코드를 덮어씁니다 |

### Example Request Body

```json
{
  "image": "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQ...",
  "os": "DESKTOP"
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "_id": "674de8df21c72be3cc42b8a7",
    "client": "507f1f77bcf86cd799439013",
    "project": "507f1f77bcf86cd799439011",
    "projectFlow": "507f1f77bcf86cd799439015",
    "status": "STARTED",
    "email": "user@example.com",
    "countryCode": "+1",
    "phone": "5551234567",
    "biometricValidation": "674de8df21c72be3cc42b8a8",
    "person": "674de8df21c72be3cc42b8a9",
    "informationValidation": "674de8df21c72be3cc42b8a10",
    "assignedCollection": "507f1f77bcf86cd799439016",
    "createdAt": "2024-12-02T17:05:36.788Z",
    "updatedAt": "2024-12-02T17:05:36.788Z"
  }
}
```

#### 409 (Person Already Set)

```json
{
  "code": "person_already_set",
  "message": "409:person_already_set"
}
```

#### 409 (Liveness Failed)

```json
{
  "code": "Conflict",
  "message": "liveness_failed@0.45",
  "failureKind": "score",
  "failureReason": "liveness_failed",
  "livenessScore": 0.45,
  "minimumScore": 0.65,
  "scoreBand": "far_miss",
  "attemptsUsed": 1,
  "attemptLimit": 3,
  "remainingAttempts": 2
}
```

#### 409 (Capture Quality Reject)

```json
{
  "code": "Conflict",
  "message": "liveness_quality@ERR_PAYLOAD_IS_TOO_LARGE",
  "failureKind": "quality",
  "failureReason": "image_too_large",
  "minimumScore": 0.65,
  "attemptsUsed": 0,
  "attemptLimit": 3,
  "remainingAttempts": 3
}
```

#### 404

```json
{
  "code": "appRegistration_not_found",
  "message": "404:appRegistration_not_found"
}
```

> **WARNING**
`App Registration Biometric Validations`를 생성할 때 사용할 JWT 토큰은 `App Registration` 생성 시 제공됩니다. 이 요청을 인증하려면 [앱 등록](/verifik-ko/resources/app-registrations/create-an-app-registration)을 생성할 때 반환된 토큰을 사용해야 합니다.

### 참고

- **앱 등록 필수**: 이 엔드포인트에는 상태가 "STARTED" 또는 "ONGOING"인 활성 앱 등록 세션이 필요합니다.
- **라이브니스 감지**: 고급 스푸핑 방지 기술로 확인 대상자가 실제로 현장에 있음을 보장합니다.
- **컬렉션 연동**: 생체 데이터 저장을 위해 프로젝트에 컬렉션이 할당되어 있어야 합니다.
- **개인 생성**: 개인 레코드가 자동으로 생성되어 앱 등록에 연결됩니다.
- **크레딧 차감**: 이 엔드포인트는 SmartEnroll 요금제에서 크레딧을 자동으로 차감합니다.
- **이미지 처리**: 얼굴 이미지는 생체 매칭과 라이브니스 감지 모두에 사용되도록 처리됩니다.
- **force 플래그**: 필요한 경우 force 플래그를 사용하여 기존 개인 레코드를 덮어쓰세요.
- **라이브니스 설정**: 시스템은 프로젝트 플로우의 기본 라이브니스 설정을 사용합니다(최소 점수: 0.6, 검색 모드: ACCURATE, 검색 최소 점수: 0.9). 프로젝트 플로우 구성에서 변경할 수 있습니다.

일반 텍스트 Markdown 레퍼런스

### 엔드포인트

```
POST https://api.verifik.co/v2/biometric-validations/app-registration
```

- 본문 매개변수: `image`, `os`, `force`
