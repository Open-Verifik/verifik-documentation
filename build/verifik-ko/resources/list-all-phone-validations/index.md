# 모든 전화번호 검증 목록

> 선택적 필터링 및 페이지네이션으로 모든 전화번호 검증 목록을 조회합니다
> Canonical docs: https://docs.verifik.co/verifik-ko/resources/list-all-phone-validations/

### Endpoint

**GET** `https://api.verifik.co/v2/phone-validations`

이 서비스는 선택적 필터링 및 페이지네이션으로 모든 전화번호 검증 목록을 조회합니다. 프로젝트, 상태, 유형 및 기타 매개변수로 필터링하여 특정 전화 검증을 찾을 수 있습니다.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `page` | `Number` | No | — | 페이지네이션용 페이지 번호입니다(기본값: 1). |
| `limit` | `Number` | No | — | 페이지당 레코드 수입니다(기본값: 10, 최대: 100). |
| `project` | `String` | No | — | 프로젝트 ID로 필터링합니다. |
| `status` | `String` | No | — | 상태로 필터링합니다: new, sent, validated, failed. |
| `type` | `String` | No | — | 유형으로 필터링합니다: validation, login, onboarding. |
| `countryCode` | `String` | No | — | 국가 코드로 필터링합니다. Example: `+1`. |
| `phone` | `String` | No | — | 전화번호로 필터링합니다. |

### Example Query

```json
{
  "page": 1,
  "limit": 10,
  "status": "validated",
  "type": "validation",
  "countryCode": "+1",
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
      "status": "validated",
      "countryCode": "+1",
      "phone": "1234567890",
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

**Type:** String
**Required:** Required
**Value:** `application/json`

#### `Authorization`

**Type:** String
**Required:** Required
**Value:** `Bearer {YOUR_ACCESS_TOKEN}`

## Features

- **전체 목록**: 계정의 모든 전화 검증을 조회합니다
- **페이지네이션**: page 및 limit 제어를 통한 페이지네이션 지원
- **고급 필터링**: 프로젝트, 상태, 유형, 국가 코드 및 전화번호로 필터링
- **데이터 채우기**: 클라이언트 및 프로젝트 데이터와 같은 관련 정보 포함
- **다중 상태**: 상태별 필터링(new, sent, validated, failed)
- **국가 코드**: 국제 국가 코드별 특정 필터링
- **다중 언어**: JavaScript, Python, PHP 및 Swift 지원
- **상세 정보**: 시도 횟수, 한도 및 검증 타임스탬프 포함

일반 텍스트 Markdown 레퍼런스

### Endpoint

```
GET https://api.verifik.co/v2/phone-validations
```

- Query params: `page`, `limit`, `project`, `status`, `type`, `countryCode`, `phone`
