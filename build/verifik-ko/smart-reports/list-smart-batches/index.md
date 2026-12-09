# Smart Batch 목록

> 인증된 클라이언트의 Smart Batch를 필터링, 검색, 정렬 및 선택적 페이지네이션과 함께 조회합니다.
> Canonical docs: https://docs.verifik.co/verifik-ko/smart-reports/list-smart-batches/

### Endpoint

**GET** `https://api.verifik.co/v2/smart-batches`

클라이언트별 Authorization: Bearer 를 사용하여 Smart-Agent 프록시(https://ai.verifik.co/v2/smart-batches)를 통해서도 호출할 수 있습니다. 공유 x402 실행은 403 Forbidden으로 차단됩니다.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer ` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `batchConfiguration` | `string` | No | — | BatchConfiguration ObjectId로 배치를 필터링합니다. |
| `status` | `string` | No | — | 배치 상태로 필터링합니다: "draft", "pending", "processing", "paused", "completed", "failed" 또는 "cancelled". |
| `page` | `string` | No | — | 페이지 번호 (>= 1). 페이지네이션을 활성화하고 응답에 total, limit, page, pages를 추가합니다. |
| `limit` | `string` | No | — | 응답당 최대 항목 수 (1 ~ 200). |
| `perPage` | `string` | No | — | page가 설정된 경우의 페이지 크기 (1 ~ 200). 기본값은 20입니다. |
| `includeRows` | `string` | No | — | 반환되는 각 배치에 rows를 포함하려면 true로 설정합니다. 생략하거나 false인 경우 rows가 제외됩니다. |
| `search` | `string` | No | — | 배치 name에 대한 대소문자 구분 없는 정규식 검색. Example: `Colombia`. |
| `sort` | `string` | No | — | 정렬 필드 및 방향. 기본값은 "-createdAt"입니다. |
| `sortBy` | `string` | No | — | sortOrder와 함께 사용할 때의 정렬 필드 이름. |
| `sortOrder` | `string` | No | — | sortBy의 정렬 방향: "asc" 또는 "desc". |

### Example Query

```json
{
  "status": "processing",
  "page": 1,
  "perPage": 20,
  "search": "Colombia",
  "sort": "-createdAt"
}
```

### Sample Responses

#### 200 OK (page 포함)

```json
{
  "data": [
    {
      "_id": "6801a2b3c4d5e6f7a8b9c0d3",
      "batchConfiguration": {
        "_id": "6801a2b3c4d5e6f7a8b9c0d4",
        "name": "Colombia Identity Check"
      },
      "client": {
        "_id": "507f1f77bcf86cd799439013"
      },
      "name": "Colombia Onboarding — November",
      "status": "processing",
      "executor": "browser",
      "source": "smart_batch",
      "headlessRun": false,
      "creditsSpent": 0.4,
      "totalRows": 25,
      "completedRows": 10,
      "failedRows": 0,
      "partialRows": 0,
      "startedAt": "2026-11-24T19:50:00.000Z",
      "createdAt": "2026-11-24T19:48:00.000Z",
      "updatedAt": "2026-11-24T19:52:00.000Z"
    }
  ],
  "total": 1,
  "limit": 20,
  "page": 1,
  "pages": 1
}
```

#### 200 OK (page 미포함)

```json
{
  "data": [
    {
      "_id": "6801a2b3c4d5e6f7a8b9c0d3",
      "batchConfiguration": {
        "_id": "6801a2b3c4d5e6f7a8b9c0d4",
        "name": "Colombia Identity Check"
      },
      "client": {
        "_id": "507f1f77bcf86cd799439013"
      },
      "name": "Colombia Onboarding — November",
      "status": "processing",
      "executor": "browser",
      "source": "smart_batch",
      "headlessRun": false,
      "creditsSpent": 0.4,
      "totalRows": 25,
      "completedRows": 10,
      "failedRows": 0,
      "partialRows": 0,
      "startedAt": "2026-11-24T19:50:00.000Z",
      "createdAt": "2026-11-24T19:48:00.000Z",
      "updatedAt": "2026-11-24T19:52:00.000Z"
    }
  ]
}
```

#### 401

```json
{
  "message": "Unauthorized",
  "code": "Unauthorized"
}
```

#### 403

```json
{
  "message": "Shared x402 execution is forbidden on this endpoint",
  "code": "Forbidden"
}
```

#### 409

```json
{
  "message": "\"status\" must be one of [draft, pending, processing, paused, completed, failed, cancelled]",
  "code": "MissingParameter"
}
```

인증된 클라이언트 계정에 속한 `SmartBatch` 레코드 목록을 조회합니다. 결과는 기본적으로 최신순(`-createdAt`)으로 정렬되며, 목록 응답을 간결하게 유지하기 위해 `includeRows=true`를 명시적으로 전달하지 않는 한 `rows` 배열을 제외합니다.

`total`, `limit`, `page`, `pages` 메타데이터가 포함된 페이지네이션 출력을 활성화하려면 `page`를 전송하세요. 페이지네이션 필드 없이 일치하는 배치 배열을 포함한 `{ data }`를 받으려면 `page`를 생략하세요. 배치를 나열해도 검사가 실행되지 않으며 크레딧이 소비되지 않습니다.

### 참고

- 결과는 인증된 클라이언트(JWT의 `clientId`) 범위로 제한됩니다.
- `includeRows`를 생략하거나 `false`로 두면 목록 응답 크기를 작게 유지할 수 있습니다. 단일 배치의 전체 `rows`를 가져오려면 [Smart Batch 조회](/verifik-ko/smart-reports/retrieve-a-smart-batch)를 사용하세요.
- 유효하지 않은 쿼리 값이나 알 수 없는 쿼리 키는 Joi 검증에 의해 `409 MissingParameter`로 실패합니다.
- `page`가 제공되면(`>= 1`), `perPage`의 기본값은 `20`이며 `1`부터 `200`까지 지원합니다.

### 관련

- [Smart Reports 개요](/verifik-ko/smart-reports)
- [Headless API 가이드](/verifik-ko/smart-reports/headless-api-guide)
- [Smart Reports 웹훅](/verifik-ko/resources/smart-reports-webhooks)
- [Smart Report 실행](/verifik-ko/smart-reports/run-a-smart-report)
- [Smart Batch 생성](/verifik-ko/smart-reports/create-a-smart-batch)
- [Smart Batch 조회](/verifik-ko/smart-reports/retrieve-a-smart-batch)

일반 텍스트 Markdown 레퍼런스

### Endpoint

```
GET https://api.verifik.co/v2/smart-batches
```

- Query params: `batchConfiguration`, `status`, `page`, `limit`, `perPage`, `includeRows`, `search`, `sort`, `sortBy`, `sortOrder`
