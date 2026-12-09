# Smart Batch 행 단계 재시도

> 다른 모든 단계의 결과를 유지한 채 단일 Smart Batch 행에서 특정 단계 시퀀스만 다시 실행합니다.
> Canonical docs: https://docs.verifik.co/verifik-ko/smart-reports/retry-batch-row-steps/

### Endpoint

**POST** `https://api.verifik.co/v2/smart-batches/{id}/retry-steps`

클라이언트별 Authorization: Bearer 를 사용하여 Smart-Agent 프록시(https://ai.verifik.co/v2/smart-batches/{id}/retry-steps)를 통해서도 호출할 수 있습니다. 공유 x402 실행은 403 Forbidden으로 차단됩니다.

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
| `rowIndex` | `string` | Yes | — | 부분 재시도할 행의 0 기반 인덱스(>= 0). Example: `2`. |
| `sequences` | `string` | Yes | — | 해당 행에서 지우고 다시 실행할 단계 시퀀스 번호(>= 0, 최소 1개, 최대 200개 항목). |

### Example Path Parameters

```json
{
  "id": "id_123456"
}
```

### Example Request Body

```json
{
  "rowIndex": 2,
  "sequences": [
    2,
    3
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
      "completedRows": 9,
      "failedRows": 0,
      "partialRows": 0,
      "createdAt": "2026-11-24T20:00:00.000Z",
      "updatedAt": "2026-11-24T20:22:00.000Z"
    },
    "retried": 2
  }
}
```

#### 400

```json
{
  "message": "retry_steps_invalid",
  "code": "BadRequest"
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

#### 404 (배치)

```json
{
  "message": "batch_not_found",
  "code": "NotFound"
}
```

`SmartBatch`의 단일 행(`rowIndex`)에서 특정 `sequences`만 지우고 다시 큐에 넣어, 다른 모든 단계의 저장된 출력과 다른 모든 행은 그대로 유지합니다. `rowIndex`와 `sequences`는 모두 필수입니다.

배치, 대상 행, 기반 `FeatureRunner` 실행 또는 실행 항목이 현재 처리 중인 경우 서버는 `409 Conflict`로 요청을 거부합니다(`batch_is_processing`, `row_is_processing`, `run_is_processing`, `item_is_processing`).

### 참고

- 저장된 `results`와 `errors`는 `rowIndex`의 지정된 `sequences`에 대해서만 지워지며, 다른 모든 단계 시퀀스의 결과는 그대로 유지됩니다.
- 가능한 `409 Conflict` 사유는 `batch_is_processing`, `row_is_processing`, `run_is_processing`, `item_is_processing`입니다.
- 유효하지 않거나 빈 단계 시퀀스 참조를 전달하면 `400 BadRequest` (`retry_steps_invalid`)가 반환됩니다.
- 배치 전체에서 실패했거나 부분 완료된 전체 행을 재시도하려면 [실패한 Smart Batch 행 재시도](/verifik-ko/smart-reports/retry-failed-batch-rows)를 사용하세요.

### 관련

- [Smart Reports 개요](/verifik-ko/smart-reports)
- [Headless API 가이드](/verifik-ko/smart-reports/headless-api-guide)
- [Smart Reports 웹훅](/verifik-ko/resources/smart-reports-webhooks)
- [Smart Report 실행](/verifik-ko/smart-reports/run-a-smart-report)
- [실패한 Smart Batch 행 재시도](/verifik-ko/smart-reports/retry-failed-batch-rows)
- [Smart Batch 진행률 조회](/verifik-ko/smart-reports/get-smart-batch-progress)

일반 텍스트 Markdown 레퍼런스

### Endpoint

```
POST https://api.verifik.co/v2/smart-batches/{id}/retry-steps
```

- Path params: `id`
- Body params: `rowIndex`, `sequences`
