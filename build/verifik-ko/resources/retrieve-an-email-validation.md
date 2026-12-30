# 이메일 검증 조회

> 고유 식별자로 특정 이메일 검증 레코드를 조회합니다
> Canonical docs: https://docs.verifik.co/verifik-ko/resources/retrieve-an-email-validation/

### Endpoint

**GET** `https://api.verifik.co/v2/email-validations/{id}`

이 서비스는 고유 식별자로 특정 이메일 검증 레코드를 조회합니다. 응답에는 상태, OTP 정보, 연결된 프로젝트 데이터를 포함한 이메일 검증 절차의 모든 세부 정보가 담겨 있습니다.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Path Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `id` | `string` | Yes | — | 고유 ID 경로 매개변수. |

### Example Path Parameters

```json
{
  "id": "email_validation_123456789"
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

#### 200

```json
{
  "success": true,
  "data": {
    "_id": "email_validation_123456789",
    "client": {
      "_id": "client_123456789",
      "name": "Example Client",
      "email": "client@example.com"
    },
    "project": {
      "_id": "project_123456789",
      "name": "Example Project",
      "description": "Example project description"
    },
    "projectFlow": {
      "_id": "flow_123456789",
      "name": "Example Flow",
      "type": "onboarding"
    },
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
  },
  "signature": {
    "dateTime": "April 11, 2023 12:25 PM",
    "message": "Certified by Verifik.co"
  }
}
```

#### 404

```json
{
  "success": false,
  "error": "Email validation not found",
  "code": "EMAIL_VALIDATION_NOT_FOUND"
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

### 특징

- **ID로 조회**: 고유 ID로 특정 이메일 검증을 가져옵니다
- **전체 정보**: 검증 절차의 모든 세부 정보를 포함합니다
- **관련 데이터**: 클라이언트, 프로젝트, 프로젝트 플로우 정보
- **상세 상태**: 현재 상태, 시도 횟수, 제한, 타임스탬프
- **설정**: 리디렉션 URL, 웹훅, 보안 설정
- **다양한 언어**: JavaScript, Python, PHP, Swift 지원
- **오류 처리**: 시나리오별 상세 오류 응답

일반 텍스트 Markdown 레퍼런스

### 엔드포인트

```
GET https://api.verifik.co/v2/email-validations/{id}
```

- 경로 매개변수: `id`
