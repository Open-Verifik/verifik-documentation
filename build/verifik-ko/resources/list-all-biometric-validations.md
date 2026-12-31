# 모든 생체 인증 검증 목록 조회

> 지정한 필터와 매개변수에 따라 생체 인증 검증 레코드 목록을 조회합니다
> Canonical docs: https://docs.verifik.co/verifik-ko/resources/list-all-biometric-validations/

### Endpoint

**GET** `https://api.verifik.co/v2/biometric-validations`

인증된 클라이언트가 소유한 생체 인증 검증 레코드를 페이지로 나누어 필터링 가능한 목록으로 조회합니다.

- 무료 읽기 호출(0 크레딧)
- 페이지 매김 및 필터링 지원

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `page` | `number` | No | `1` | 페이지 번호입니다(`1`부터 시작). |
| `perPage` | `number` | No | `20` | 페이지당 항목 수. Example: `10`. |
| `offset` | `number` | No | — | 레코드를 건너뛰기 위해 `page` 대신 사용할 수 있습니다. |
| `populates[]` | `string[]` | No | — | populate할 관련 엔터티입니다. Values: `client`, `project`, `projectFlow`. |
| `where_status` | `string` | No | — | 검증 상태로 필터링합니다. Values: `new`, `sent`, `validated`, `failed`, `expired`. Example: `validated`. |
| `where_type` | `string` | No | — | 검증 유형으로 필터링합니다. Values: `validation`, `login`, `onboarding`, `oneTimeLink`. Example: `login`. |
| `where_livenessSession` | `string` | No | — | 라이브니스 세션 ObjectId로 필터링합니다. |
| `in_status` | `string[]` | No | — | 여러 상태로 필터링합니다(예: `in_status[]=validated&in_status[]=failed`). |
| `where>_createdAt` | `string` | No | — | ISO 날짜 이후 생성된 레코드를 필터링합니다(예: `2026-12-01`). |
| `sort` | `string` | No | `-createdAt` | 정렬 순서입니다(내림차순은 앞에 `-`를 붙임). Example: `-createdAt`. |

### Example Query

```json
{
  "page": 1,
  "perPage": 10,
  "where_status": "validated",
  "where_type": "login",
  "sort": "-createdAt"
}
```

### Sample Responses

#### 200 OK

페이지로 나뉜 생체 인증 검증 목록입니다.

```json
{
  "success": true,
  "data": [
    {
      "_id": "biometric_validation_123456789",
      "status": "validated",
      "identifier": "user@example.com",
      "type": "login",
      "livenessScore": 0.95,
      "riskScore": 0.05,
      "createdAt": "2026-12-09T10:30:00Z",
      "updatedAt": "2026-12-09T10:32:00Z"
    }
  ],
  "pagination": {
    "page": 1,
    "perPage": 10,
    "total": 1,
    "pages": 1
  }
}
```

#### 401 Unauthorized

Bearer 토큰이 없거나 유효하지 않습니다.

```json
{
  "code": "UNAUTHORIZED",
  "message": "Authentication required"
}
```

일반 텍스트 Markdown 레퍼런스

### 엔드포인트

```
GET https://api.verifik.co/v2/biometric-validations
```

- 헤더: `Accept: application/json`, `Authorization: Bearer <token>`
- 쿼리 매개변수: `page`, `perPage`, `offset`, `populates[]`, `where_status`, `where_type`, `where_livenessSession`, `in_status`, `where>_createdAt`, `sort`.
