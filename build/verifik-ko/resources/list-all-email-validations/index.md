# 모든 이메일 검증 목록 조회

> 모든 이메일 검증 목록을 조회합니다. 필터링과 페이지 나누기를 선택적으로 사용할 수 있습니다
> Canonical docs: https://docs.verifik.co/verifik-ko/resources/list-all-email-validations/

### Endpoint

**GET** `https://api.verifik.co/v2/email-validations`

이 서비스는 모든 이메일 검증 목록을 조회하며 필터링과 페이지 나누기를 선택적으로 지원합니다. 프로젝트, 상태, 유형 등의 매개변수로 필터링하여 특정 이메일 검증을 찾을 수 있습니다.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `page` | `Number` | No | — | 페이지 나누기용 페이지 번호입니다(기본값: 1). |
| `limit` | `Number` | No | — | 페이지당 레코드 수입니다(기본값: 10, 최대: 100). |
| `project` | `String` | No | — | 프로젝트 ID로 필터링합니다. |
| `status` | `String` | No | — | 상태로 필터링합니다: new, sent, validated, expired, failed. |
| `type` | `String` | No | — | 유형으로 필터링합니다: validation, login, onboarding, oneTimeLink. |
| `email` | `String` | No | — | 이메일 주소로 필터링합니다. |

### Example Query

```json
{
  "page": 1,
  "limit": 10,
  "status": "validated",
  "type": "validation",
  "populates[]": [
    "client",
    "project"
  ]
}
```

### Sample Responses

#### 200

```json
{
  "success": true,
  "data": [
    {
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
      "status": "validated",
      "email": "user@example.com",
      "type": "validation",
      "validationMethod": "verificationCode",
      "expiresAt": "2024-01-15T11:30:00Z",
      "attempts": 1,
      "maxAttempts": 3,
      "createdAt": "2024-01-15T10:30:00Z",
      "updatedAt": "2024-01-15T10:32:00Z",
      "validatedAt": "2024-01-15T10:32:00Z"
    }
  ],
  "pagination": {
    "page": 1,
    "limit": 10,
    "total": 1,
    "pages": 1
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
  "error": "Invalid query parameters",
  "code": "INVALID_PARAMETERS"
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

- **전체 목록**: 계정의 모든 이메일 검증을 조회합니다
- **페이지 나누기**: 페이지와 개수 제한을 제어할 수 있습니다
- **고급 필터링**: 프로젝트, 상태, 유형, 이메일 주소로 필터링합니다
- **데이터 populate**: 클라이언트 및 프로젝트 데이터 같은 관련 정보를 포함합니다
- **다양한 상태**: 상태(new, sent, validated, expired, failed)로 필터링합니다
- **다양한 언어**: JavaScript, Python, PHP, Swift 지원
- **상세 정보**: 시도 횟수, 제한, 검증 타임스탬프를 포함합니다

일반 텍스트 Markdown 레퍼런스

### 엔드포인트

```
GET https://api.verifik.co/v2/email-validations
```

- 쿼리 매개변수: `page`, `limit`, `project`, `status`, `type`, `email`
