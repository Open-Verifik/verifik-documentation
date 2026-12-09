# 전화번호 검증 조회

> 고유 식별자를 사용해 특정 전화번호 검증 기록을 조회합니다
> Canonical docs: https://docs.verifik.co/verifik-ko/resources/retrieve-a-phone-validation/

### Endpoint

**GET** `https://api.verifik.co/v2/phone-validations/{id}`

이 서비스는 고유 식별자를 사용해 특정 전화번호 검증 기록을 조회합니다. 응답에는 상태, OTP 정보, 연결된 프로젝트 데이터를 포함한 전화 검증 프로세스의 모든 세부 정보가 포함됩니다. 이 엔드포인트는 전화 검증의 현재 상태를 확인하거나 감사 목적으로 세부 정보를 조회할 때 유용합니다.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Path Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `id` | `string` | Yes | — | Unique id path parameter. |

### Example Path Parameters

```json
{
  "id": "phone_validation_123456789"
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
    "_id": "phone_validation_123456789",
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
    "countryCode": "+1",
    "phone": "1234567890",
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
  "error": "Phone validation not found",
  "code": "PHONE_VALIDATION_NOT_FOUND"
}
```

#### `Content-Type`

**Type:** String
**Required:** Required
**Value:** `application/json`

#### `Authorization`

**Type:** String
**Required:** Required
**Value:** `Bearer {YOUR_ACCESS_TOKEN}`

## Features

- **ID로 조회**: 고유 ID를 사용해 특정 전화 검증을 가져옵니다
- **완전한 정보**: 검증 프로세스의 모든 세부 정보를 포함합니다
- **관련 데이터**: 클라이언트, 프로젝트 및 프로젝트 플로우 정보
- **상세 상태**: 현재 상태, 시도 횟수, 한도 및 타임스탬프
- **구성**: 리디렉션 URL, 웹훅 및 보안 설정
- **국가 코드**: 전체 국가 코드 및 번호 정보
- **다중 언어**: JavaScript, Python, PHP 및 Swift 지원
- **오류 처리**: 다양한 시나리오에 대한 상세한 오류 응답

일반 텍스트 Markdown 레퍼런스

### Endpoint

```
GET https://api.verifik.co/v2/phone-validations/{id}
```

- Path params: `id`
