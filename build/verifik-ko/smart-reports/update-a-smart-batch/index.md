# Smart Batch 수정

> 행 통계를 자동으로 재계산하면서 Smart Batch 이름, 상태, 실행기 또는 행을 수정합니다.
> Canonical docs: https://docs.verifik.co/verifik-ko/smart-reports/update-a-smart-batch/

### Endpoint

**PUT** `https://api.verifik.co/v2/smart-batches/{id}`

클라이언트별 Authorization: Bearer 를 사용하여 Smart-Agent 프록시(https://ai.verifik.co/v2/smart-batches/{id})를 통해서도 호출할 수 있습니다. 공유 x402 실행은 403 Forbidden으로 차단됩니다.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer ` | Yes |

### Path Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `id` | `string` | Yes | — | 수정할 SmartBatch ObjectId. |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `name` | `string` | No | — | 수정된 배치 표시 이름. 최대 150자. Example: `Colombia Onboarding — Updated`. |
| `status` | `string` | No | — | 허용 값: "draft", "pending", "processing", "completed", "failed" 또는 "cancelled". "paused" 상태로 변경하려면 POST /v2/smart-batches/{id}/pause를 사용하세요. |
| `executor` | `string` | No | — | 허용 값: "queue", "featureRunner" 또는 "browser". 현재 배치 상태가 "draft", "pending" 또는 "cancelled"일 때만 적용됩니다. |
| `rows` | `string` | No | — | 교체할 행 목록. 래핑된 형식에는 rowIndex와 inputData가 필요하며 선택적으로 status, results, errors, processedAt을 허용합니다. 평면 행은 자동으로 정규화됩니다. |

### Example Path Parameters

```json
{
  "id": "id_123456"
}
```

### Example Request Body

```json
{
  "name": "Colombia Onboarding — Updated",
  "executor": "queue",
  "rows": [
    {
      "rowIndex": 0,
      "inputData": {
        "documentType": "CC",
        "documentNumber": "1032386359"
      },
      "status": "pending"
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
    "name": "Colombia Onboarding — Updated",
    "status": "draft",
    "executor": "queue",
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
        "errors": []
      }
    ],
    "totalRows": 1,
    "completedRows": 0,
    "failedRows": 0,
    "partialRows": 0,
    "createdAt": "2026-11-24T19:58:00.000Z",
    "updatedAt": "2026-11-24T20:06:00.000Z"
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

#### 404

```json
{
  "message": "not_found",
  "code": "NotFound"
}
```

#### 409

```json
{
  "message": "\"status\" must be one of [draft, pending, processing, completed, failed, cancelled]",
  "code": "MissingParameter"
}
```

인증된 클라이언트가 소유한 기존 `SmartBatch`의 필드를 수정합니다. `name`, `status`, `executor`를 수정하거나 `rows`를 교체할 수 있습니다. `rows`를 제공하면 서버는 `totalRows`, `completedRows`, `failedRows`, `partialRows`를 다시 계산하고 외부 행 스냅샷을 동기화합니다.

배치를 `"paused"` 상태로 전환하려면 전용 [Smart Batch 일시 중지](/verifik-ko/smart-reports/pause-a-smart-batch) 엔드포인트를 사용하세요. `executor` 변경은 배치가 현재 `"draft"`, `"pending"` 또는 `"cancelled"` 상태일 때만 적용됩니다.

### 참고

- `PUT /v2/smart-batches/{id}`에서는 `"paused"`가 허용되지 않습니다. 대신 [Smart Batch 일시 중지](/verifik-ko/smart-reports/pause-a-smart-batch)를 호출하세요.
- 배치가 현재 `"draft"`, `"pending"` 또는 `"cancelled"` 상태가 아니면 `executor` 수정은 무시됩니다.
- 기존 행을 교체하지 않고 기존 배치에 새 행을 추가하려면 [Smart Batch에 행 추가](/verifik-ko/smart-reports/append-smart-batch-rows)를 사용하세요.

### 관련

- [Smart Reports 개요](/verifik-ko/smart-reports)
- [Headless API 가이드](/verifik-ko/smart-reports/headless-api-guide)
- [Smart Reports 웹훅](/verifik-ko/resources/smart-reports-webhooks)
- [Smart Report 실행](/verifik-ko/smart-reports/run-a-smart-report)
- [Smart Batch에 행 추가](/verifik-ko/smart-reports/append-smart-batch-rows)
- [Smart Batch 일시 중지](/verifik-ko/smart-reports/pause-a-smart-batch)

일반 텍스트 Markdown 레퍼런스

### Endpoint

```
PUT https://api.verifik.co/v2/smart-batches/{id}
```

- Path params: `id`
- Body params: `name`, `status`, `executor`, `rows`
