# 생체 인증 검증 조회

> 고유 식별자로 특정 생체 인증 검증 레코드를 조회합니다
> Canonical docs: https://docs.verifik.co/verifik-ko/resources/retrieve-a-biometric-validation/

### Endpoint

**GET** `https://api.verifik.co/v2/biometric-validations/{id}`

고유 ObjectId로 특정 생체 인증 검증 레코드를 조회합니다. 라이브니스 점수, 검증 결과와 선택적으로 populate된 관계가 포함됩니다.

- 무료 읽기 호출(0 크레딧)
- populates[] 지원

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Path Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `id` | `string` | Yes | — | 조회할 생체 인증 검증의 고유 ObjectId입니다. Example: `biometric_validation_123456789`. |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `populates[]` | `string[]` | No | — | 응답에서 확장할 관련 엔터티입니다. Values: `client`, `project`, `projectFlow`, `appRegistration`. |
| `where_status` | `string` | No | — | 선택적 상태 필터입니다. Values: `new`, `sent`, `validated`, `failed`, `expired`. |
| `where_type` | `string` | No | — | 선택적 검증 유형 필터입니다. Values: `validation`, `login`, `onboarding`, `oneTimeLink`. |

### Example Path Parameters

```json
{
  "id": "biometric_validation_123456789"
}
```

### Example Query

```json
{
  "populates[]": [
    "client",
    "project",
    "projectFlow"
  ]
}
```

### Sample Responses

#### 200 OK

populate된 관계와 라이브니스 점수가 포함된 생체 인증 검증 레코드입니다.

```json
{
  "success": true,
  "data": {
    "_id": "biometric_validation_123456789",
    "client": {
      "_id": "client_123456789",
      "name": "Example Client",
      "email": "client@example.com"
    },
    "project": {
      "_id": "project_123456789",
      "name": "Example Project"
    },
    "projectFlow": {
      "_id": "flow_123456789",
      "name": "Example Flow",
      "type": "onboarding"
    },
    "livenessSession": "liveness_123456789",
    "appRegistration": "reg_123456789",
    "status": "validated",
    "identifier": "user@example.com",
    "type": "validation",
    "biometricData": {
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
    "createdAt": "2026-12-09T10:30:00Z",
    "updatedAt": "2026-12-09T10:32:00Z"
  }
}
```

#### 404 Not Found

생체 인증 검증 레코드를 찾을 수 없습니다.

```json
{
  "success": false,
  "error": "Biometric validation not found",
  "code": "BIOMETRIC_VALIDATION_NOT_FOUND"
}
```

일반 텍스트 Markdown 레퍼런스

### 엔드포인트

```
GET https://api.verifik.co/v2/biometric-validations/{id}
```

- 헤더: `Accept: application/json`, `Authorization: Bearer <token>`
- 경로 매개변수: `id`(필수). 쿼리 매개변수: `populates[]`, `where_status`, `where_type`.
