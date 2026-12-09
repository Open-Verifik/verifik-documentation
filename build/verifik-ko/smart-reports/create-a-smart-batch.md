# Smart Batch 생성

> 기존 BatchConfiguration에 연결된 입력 행으로 Smart Batch를 생성합니다.
> Canonical docs: https://docs.verifik.co/verifik-ko/smart-reports/create-a-smart-batch/

### Endpoint

**POST** `https://api.verifik.co/v2/smart-batches`

클라이언트별 Authorization: Bearer 를 사용하여 Smart-Agent 프록시(https://ai.verifik.co/v2/smart-batches)를 통해서도 호출할 수 있습니다. 공유 x402 실행은 403 Forbidden으로 차단됩니다.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer ` | Yes |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `batchConfiguration` | `string` | Yes | — | 워크플로우 단계를 정의하는 BatchConfiguration ObjectId. Example: `6801a2b3c4d5e6f7a8b9c0d4`. |
| `name` | `string` | Yes | — | 배치 표시 이름. 최대 150자. Example: `Colombia Onboarding — November`. |
| `executor` | `string` | No | — | 실행 모드: "queue", "featureRunner" 또는 "browser". batchConfiguration에서 파생될 때는 "queue" 또는 "browser"로 정규화됩니다. |
| `source` | `string` | No | — | 원본 제품 식별자: "smart_batch"(기본값) 또는 "smart_fleet". |
| `rows` | `string` | Yes | — | 최소 1개의 행 배열(min 1). 래핑된 { rowIndex?, inputData } 또는 평면 { rowIndex?, ...inputFields } 형식을 허용합니다. 생성 시 status, results 또는 errors를 전송하지 마세요. |

### Example Request Body

```json
{
  "batchConfiguration": "6801a2b3c4d5e6f7a8b9c0d4",
  "name": "Colombia Onboarding — November",
  "source": "smart_batch",
  "rows": [
    {
      "rowIndex": 0,
      "inputData": {
        "documentType": "CC",
        "documentNumber": "1032386359"
      }
    },
    {
      "documentType": "CC",
      "documentNumber": "1007463534"
    }
  ]
}
```

### Sample Responses

#### 200 OK

```json
{
  "data": {
    "_id": "6801a2b3c4d5e6f7a8b9c0d3",
    "batchConfiguration": "6801a2b3c4d5e6f7a8b9c0d4",
    "client": "507f1f77bcf86cd799439013",
    "name": "Colombia Onboarding — November",
    "status": "draft",
    "executor": "browser",
    "source": "smart_batch",
    "headlessRun": false,
    "creditsSpent": 0,
    "rows": [
      {
        "rowIndex": 0,
        "inputData": {
          "documentType": "CC",
          "documentNumber": "1032386359"
        },
        "status": "pending",
        "results": {},
        "errors": [],
        "creditsSpent": 0,
        "attemptCount": 0,
        "attempts": []
      },
      {
        "rowIndex": 1,
        "inputData": {
          "documentType": "CC",
          "documentNumber": "1007463534"
        },
        "status": "pending",
        "results": {},
        "errors": [],
        "creditsSpent": 0,
        "attemptCount": 0,
        "attempts": []
      }
    ],
    "totalRows": 2,
    "completedRows": 0,
    "failedRows": 0,
    "partialRows": 0,
    "createdAt": "2026-11-24T20:00:00.000Z",
    "updatedAt": "2026-11-24T20:00:00.000Z"
  }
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
  "message": "\"rows[0].status\" is not allowed",
  "code": "MissingParameter"
}
```

#### 422

```json
{
  "message": "UnprocessableEntity",
  "code": "UnprocessableEntity"
}
```

기존 `BatchConfiguration`에 연결된 `SmartBatch`를 생성합니다. 표시용 `name`과 `rows`에 최소 하나의 입력 행을 제공하세요. 배치를 생성하면 입력 행이 `status: "draft"` 상태로 저장되며, 실행이 시작될 때까지 카탈로그 단계를 실행하거나 크레딧을 소비하지 않습니다.

`rows`의 각 항목은 래핑된 객체(`{ rowIndex?, inputData }`) 또는 평면 객체(`{ rowIndex?, ...inputFields }`) 중 하나를 허용하며, 검증 계층이 이를 `{ rowIndex, inputData }`로 정규화합니다. 생성 시 `status`, `results` 또는 `errors`를 포함하지 **마세요**.

### 참고

- 배치를 생성할 때 `rows` 내부에 `status`, `results` 또는 `errors`를 절대 전달하지 마세요. 새로 생성된 행은 항상 `pending` 상태로 시작합니다.
- `executor`가 생략되면 `batchConfiguration.executor`에서 확인되어 `"queue"` 또는 `"browser"`로 정규화됩니다.
- 생성 후에는 [Smart Batch 비용 추정](/verifik-ko/smart-reports/estimate-smart-batch-cost)을 호출하여 예상 크레딧 요금을 미리 확인하고 [Smart Batch 시작](/verifik-ko/smart-reports/start-a-smart-batch)으로 처리를 시작하세요.
- 종속성 검증 및 선택적 즉시 실행을 지원하는 대량 CSV, XLSX 또는 JSONL 가져오기의 경우 [파일에서 Smart Batch 생성](/verifik-ko/smart-reports/create-smart-batch-from-file)을 사용하세요.

### 관련

- [Smart Reports 개요](/verifik-ko/smart-reports)
- [Headless API 가이드](/verifik-ko/smart-reports/headless-api-guide)
- [Smart Reports 웹훅](/verifik-ko/resources/smart-reports-webhooks)
- [Smart Report 실행](/verifik-ko/smart-reports/run-a-smart-report)
- [파일에서 Smart Batch 생성](/verifik-ko/smart-reports/create-smart-batch-from-file)
- [Smart Batch 시작](/verifik-ko/smart-reports/start-a-smart-batch)

일반 텍스트 Markdown 레퍼런스

### Endpoint

```
POST https://api.verifik.co/v2/smart-batches
```

- Body params: `batchConfiguration`, `name`, `executor`, `source`, `rows`
