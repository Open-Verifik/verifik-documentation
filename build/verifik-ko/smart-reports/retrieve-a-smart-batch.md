# Smart Batch 조회

> ID로 Smart Batch를 조회하고 저장된 행 결과를 병합하며 불완전한 행을 복구합니다.
> Canonical docs: https://docs.verifik.co/verifik-ko/smart-reports/retrieve-a-smart-batch/

### Endpoint

**GET** `https://api.verifik.co/v2/smart-batches/{id}`

클라이언트별 Authorization: Bearer 를 사용하여 Smart-Agent 프록시(https://ai.verifik.co/v2/smart-batches/{id})를 통해서도 호출할 수 있습니다. 공유 x402 실행은 403 Forbidden으로 차단됩니다.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer ` | Yes |

### Path Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `id` | `string` | Yes | — | SmartBatch ObjectId. |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `select` | `string` | No | — | 필드 프로젝션 표현식(예: 행 페이로드를 제외하려면 "-rows"). |
| `columns` | `string` | No | — | 반환된 문서에 포함할 필드의 하위 집합. |
| `populates[]` | `string` | No | — | 채울 관련 문서: "batchConfiguration" 및/또는 "client". |

### Example Path Parameters

```json
{
  "id": "id_123456"
}
```

### Example Query

```json
{
  "populates[]": [
    "batchConfiguration",
    "client"
  ]
}
```

### Sample Responses

#### 200 OK

```json
{
  "data": {
    "_id": "6801a2b3c4d5e6f7a8b9c0d3",
    "batchConfiguration": {
      "_id": "6801a2b3c4d5e6f7a8b9c0d4",
      "name": "Colombia Identity Check"
    },
    "client": {
      "_id": "507f1f77bcf86cd799439013"
    },
    "name": "Colombia Onboarding — November",
    "status": "completed",
    "executor": "browser",
    "source": "smart_batch",
    "headlessRun": false,
    "creditsSpent": 0.04,
    "rows": [
      {
        "rowIndex": 0,
        "inputData": {
          "documentType": "CC",
          "documentNumber": "1032386359"
        },
        "status": "completed",
        "results": {
          "1": {
            "fullName": "JANE DOE",
            "documentNumber": "1032386359"
          }
        },
        "errors": [],
        "creditsSpent": 0.04,
        "attemptCount": 1,
        "processedAt": "2026-11-24T20:01:00.000Z"
      }
    ],
    "totalRows": 1,
    "completedRows": 1,
    "failedRows": 0,
    "partialRows": 0,
    "startedAt": "2026-11-24T20:00:00.000Z",
    "completedAt": "2026-11-24T20:01:00.000Z",
    "createdAt": "2026-11-24T19:58:00.000Z",
    "updatedAt": "2026-11-24T20:01:00.000Z"
  }
}
```

#### 200 OK (찾을 수 없음)

```json
{
  "data": null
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
  "message": "\"id\" is required",
  "code": "MissingParameter"
}
```

인증된 클라이언트에 대해 ID로 단일 `SmartBatch` 문서를 조회합니다. 페이로드를 반환하기 전에 서버는 외부에 저장된 `smartbatchrows` 출력을 `rows[].results`에 병합하고, `healIncompleteRows()`를 실행하여 활성화된 구성 단계가 누락된 채 `completed`로 표시된 행을 다시 엽니다.

배치가 존재하지 않거나 다른 클라이언트 계정에 속한 경우 엔드포인트는 `{ "data": null }`과 함께 `200`을 반환합니다. 배치를 읽어도 검사가 실행되거나 크레딧이 소비되지 않습니다.

### 참고

- 배치를 읽을 때 외부 `smartbatchrows` 단계 결과가 자동으로 `rows[].results`에 병합됩니다.
- `healIncompleteRows()`는 활성화된 `batchConfiguration` 단계를 기준으로 각 `completed` 행을 검사하여, 단계 출력이나 오류가 누락된 행을 다시 `pending` 상태로 되돌립니다.
- 빈번한 상태 폴링을 위해서는 전체 행 페이로드를 반복해서 가져오지 않도록 [Smart Batch 진행률 조회](/verifik-ko/smart-reports/get-smart-batch-progress)를 사용하는 것이 좋습니다.

### 관련

- [Smart Reports 개요](/verifik-ko/smart-reports)
- [Headless API 가이드](/verifik-ko/smart-reports/headless-api-guide)
- [Smart Reports 웹훅](/verifik-ko/resources/smart-reports-webhooks)
- [Smart Report 실행](/verifik-ko/smart-reports/run-a-smart-report)
- [Smart Batch 진행률 조회](/verifik-ko/smart-reports/get-smart-batch-progress)
- [Smart Batch 수정](/verifik-ko/smart-reports/update-a-smart-batch)

일반 텍스트 Markdown 레퍼런스

### Endpoint

```
GET https://api.verifik.co/v2/smart-batches/{id}
```

- Path params: `id`
- Query params: `select`, `columns`, `populates[]`
