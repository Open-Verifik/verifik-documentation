# 실패한 Smart Batch 행 재시도

> 완료된 행을 다시 실행하거나 재과금하지 않고 실패 및 부분 완료된 Smart Batch 행을 다시 큐에 넣습니다.
> Canonical docs: https://docs.verifik.co/verifik-ko/smart-reports/retry-failed-batch-rows/

### Endpoint

**POST** `https://api.verifik.co/v2/smart-batches/{id}/retry-failed`

클라이언트별 Authorization: Bearer 를 사용하여 Smart-Agent 프록시(https://ai.verifik.co/v2/smart-batches/{id}/retry-failed)를 통해서도 호출할 수 있습니다. 공유 x402 실행은 403 Forbidden으로 차단됩니다.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer ` | Yes |

### Path Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `id` | `string` | Yes | — | SmartBatch ObjectId. |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `rowIndexes` | `string` | No | — | 재시도할 0 기반의 특정 행 인덱스(>= 0, 최대 10000개 항목). 모든 "failed" 및 "partial" 행을 재시도하려면 생략하세요. |

### Example Path Parameters

```json
{
  "id": "id_123456"
}
```

### Example Request Body

```json
{
  "rowIndexes": [
    2,
    5
  ]
}
```

### Sample Responses

#### 200 OK

```json
{
  "data": {
    "batch": {
      "_id": "6801a2b3c4d5e6f7a8b9c0d3",
      "batchConfiguration": "6801a2b3c4d5e6f7a8b9c0d4",
      "client": "507f1f77bcf86cd799439013",
      "name": "Colombia Onboarding — November",
      "status": "processing",
      "executor": "featureRunner",
      "source": "smart_batch",
      "headlessRun": true,
      "creditsSpent": 0.4,
      "totalRows": 10,
      "completedRows": 8,
      "failedRows": 0,
      "partialRows": 0,
      "createdAt": "2026-11-24T20:00:00.000Z",
      "updatedAt": "2026-11-24T20:20:00.000Z"
    },
    "retried": 2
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
  "message": "batch_not_found",
  "code": "NotFound"
}
```

#### 409 (배치 처리 중)

```json
{
  "message": "batch_is_processing",
  "code": "Conflict"
}
```

이미 완료된 행에 영향을 주지 않고 `SmartBatch`에서 `"failed"` 또는 `"partial"` 상태인 행을 다시 큐에 넣습니다. 특정 행의 하위 집합만 재시도하려면 선택적으로 `rowIndexes`를 전달하고, 배치 내 모든 `"failed"` 및 `"partial"` 행을 재시도하려면 `rowIndexes`를 생략하세요.

배치가 현재 `"processing"` 상태이면 요청이 `409 Conflict` (`batch_is_processing`)로 실패합니다. `retried: 0`이 반환되면 일치하는 실패 또는 부분 완료 행이 없음을 나타냅니다.

### 참고

- 모든 `"failed"` 및 `"partial"` 행을 한 번에 재시도하려면 `{}`를 보내거나 `rowIndexes`를 생략하세요.
- `rowIndexes`가 제공된 경우 해당 인덱스가 포함되어 있더라도 `"completed"` 또는 `"pending"` 상태의 행은 무시됩니다.
- 다른 단계의 결과를 유지하면서 단일 행의 특정 단계 시퀀스만 다시 실행하려면 [Smart Batch 행 단계 재시도](/verifik-ko/smart-reports/retry-batch-row-steps)를 사용하세요.

### 관련

- [Smart Reports 개요](/verifik-ko/smart-reports)
- [Headless API 가이드](/verifik-ko/smart-reports/headless-api-guide)
- [Smart Reports 웹훅](/verifik-ko/resources/smart-reports-webhooks)
- [Smart Report 실행](/verifik-ko/smart-reports/run-a-smart-report)
- [Smart Batch 행 단계 재시도](/verifik-ko/smart-reports/retry-batch-row-steps)
- [Smart Batch 진행률 조회](/verifik-ko/smart-reports/get-smart-batch-progress)

일반 텍스트 Markdown 레퍼런스

### Endpoint

```
POST https://api.verifik.co/v2/smart-batches/{id}/retry-failed
```

- Path params: `id`
- Body params: `rowIndexes`
