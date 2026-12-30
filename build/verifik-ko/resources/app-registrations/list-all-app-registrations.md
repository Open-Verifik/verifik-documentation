# 앱 등록 목록

> 선택적 필터링 및 페이지 매김으로 모든 앱 등록을 조회합니다
> Canonical docs: https://docs.verifik.co/verifik-ko/resources/app-registrations/list-all-app-registrations/

### Endpoint

**GET** `https://api.verifik.co/v2/app-registrations`

인증된 사용자와 연결된 모든 앱 등록의 페이지별 목록을 조회합니다. 상태, 프로젝트 등의 기준으로 필터링할 수 있습니다.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `page` | `integer` | No | `1` | 페이지 번호(기본값: 1) |
| `limit` | `integer` | No | `10` | 페이지당 항목 수 (기본값: 10, 최대: 100) |
| `wherestatus` | `string` | No | — | 상태별 필터링(STARTED, ONGOING, COMPLETED, COMPLETED_WITHOUT_KYC, FAILED, NEEDS_MANUAL_VERIFICATION, EXPIRED) |
| `whereproject` | `string` | No | — | 프로젝트 ID로 필터링 |
| `whereprojectFlow` | `string` | No | — | 프로젝트 플로우 ID로 필터링 |
| `instatus` | `array` | No | — | 여러 상태로 필터링(["ONGOING", "COMPLETED"]) |
| `populates[]` | `array` | No | — | 관련 객체를 포함합니다. 사용 가능: project, projectFlow, emailValidation, phoneValidation, biometricValidation, documentValidation, informationValidation, person |

### Example Query

```json
{
  "page": 1,
  "limit": 10,
  "where_status": "ONGOING"
}
```

### Sample Responses

#### 200

```json
{
  "data": [
    {
      "_id": "674de8df21c72be3cc42b8a7",
      "client": "507f1f77bcf86cd799439013",
      "project": "507f1f77bcf86cd799439011",
      "projectFlow": "507f1f77bcf86cd799439015",
      "status": "ONGOING",
      "email": "user@example.com",
      "phone": "1234567890",
      "countryCode": "+1",
      "currentStep": "1",
      "language": "en",
      "createdAt": "2024-12-02T17:05:36.788Z",
      "updatedAt": "2024-12-02T17:05:36.788Z"
    }
  ],
  "total": 1,
  "limit": 10,
  "page": 1,
  "pages": 1
}
```

#### 401/403

```json
{
  "message": "Access forbidden",
  "code": "Forbidden"
}
```

#### 409

```json
{
  "message": "Invalid parameter: limit must be between 1 and 100",
  "code": "MissingParameter"
}
```

### 참고

-   **페이지 매김**: `page`와 `limit` 매개변수로 결과를 탐색하세요. 기본 한도는 페이지당 10개이고 최대 100개입니다.
-   **필터링**: 여러 쿼리 매개변수를 조합하여 결과를 필터링하세요. 예: `?where_status=ONGOING&where_project=507f1f77bcf86cd799439011`
-   **여러 상태**: 여러 상태로 필터링하려면 `in_status`를 배열로 사용하세요: `?in_status[]=ONGOING&in_status[]=COMPLETED`
-   **응답 메타데이터**: 응답에는 페이지 매김 제어를 위한 `total`(전체 개수), `limit`, `page`, `pages`가 포함됩니다.
-   **Populates**: `populates[]`를 사용하면 관련 객체가 응답에 포함되어 추가 API 호출을 줄일 수 있습니다.

일반 텍스트 Markdown 레퍼런스

### 엔드포인트

```
GET https://api.verifik.co/v2/app-registrations
```

- 쿼리 매개변수: `page`, `limit`, `wherestatus`, `whereproject`, `whereprojectFlow`, `instatus`, `populates[]`
