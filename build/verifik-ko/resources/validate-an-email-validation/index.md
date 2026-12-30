# 이메일 검증 확인

> 인증 코드를 제공하여 이메일 검증을 확인합니다
> Canonical docs: https://docs.verifik.co/verifik-ko/resources/validate-an-email-validation/

### Endpoint

**POST** `https://api.verifik.co/v2/email-validations/{id}/validate`

이 서비스는 제공된 인증 코드로 이메일 검증을 확인합니다. 시스템은 코드를 저장된 인증 코드와 비교하고 그에 따라 검증 상태를 업데이트합니다.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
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

### Example Request Body

```json
{
  "verificationCode": "123456"
}
```

### Sample Responses

#### 200

```json
{
  "success": true,
  "data": {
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

#### 400

```json
{
  "success": false,
  "error": "Invalid verification code",
  "code": "INVALID_CODE"
}
```

#### 409

```json
{
  "success": false,
  "error": "Verification code expired",
  "code": "CODE_EXPIRED"
}
```

#### 410

```json
{
  "success": false,
  "error": "Maximum attempts exceeded",
  "code": "MAX_ATTEMPTS_EXCEEDED"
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

- **코드 검증**: 이메일로 전송된 6자리 OTP 코드를 검증
- **시도 횟수 제어**: 검증 시도 횟수와 최대 한도를 추적합니다
- **만료**: 만료된 코드를 적절한 응답으로 처리합니다
- **상태 업데이트**: 검증에 성공하면 검증 상태를 업데이트합니다
- **타임스탬프**: 검증이 완료된 시각을 기록합니다
- **다양한 언어**: JavaScript, Python, PHP, Swift 지원
- **오류 처리**: 시나리오별 상세 오류 응답

일반 텍스트 Markdown 레퍼런스

### 엔드포인트

```
POST https://api.verifik.co/v2/email-validations/{id}/validate
```

- 경로 매개변수: `id`
