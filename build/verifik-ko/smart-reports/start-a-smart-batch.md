# Smart Batch 시작

> 계정 권한을 검증하고 draft, pending 또는 cancelled 상태의 Smart Batch를 처리 중 상태로 전환합니다.
> Canonical docs: https://docs.verifik.co/verifik-ko/smart-reports/start-a-smart-batch/

### Endpoint

**POST** `https://api.verifik.co/v2/smart-batches/{id}/start`

클라이언트별 Authorization: Bearer 를 사용하여 Smart-Agent 프록시(https://ai.verifik.co/v2/smart-batches/{id}/start)를 통해서도 호출할 수 있습니다. 공유 x402 실행은 403 Forbidden으로 차단됩니다.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer ` | Yes |

### Path Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `id` | `string` | Yes | — | 시작할 SmartBatch ObjectId. |

### Example Path Parameters

```json
{
  "id": "id_123456"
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
    "status": "processing",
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
    "startedAt": "2026-11-24T20:10:00.000Z",
    "createdAt": "2026-11-24T20:00:00.000Z",
    "updatedAt": "2026-11-24T20:10:00.000Z"
  }
}
```

#### 400

```json
{
  "message": "batch_not_in_startable_state",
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

#### 404

```json
{
  "message": "batch_not_found",
  "code": "NotFound"
}
```

기존 `SmartBatch`의 실행을 시작합니다. 배치는 현재 `"draft"`, `"pending"` 또는 `"cancelled"` 상태여야 하며, 그 외의 상태에서는 `400 BadRequest` (`batch_not_in_startable_state`)로 실패합니다.

시작하기 전에 서버는 연결된 `BatchConfiguration`의 모든 활성화된 단계가 클라이언트 계정에 부여되어 있는지 검증하고(누락된 기능이 있으면 `409 endpoints_not_in_account`), `status: "processing"` 및 `startedAt`을 설정한 뒤 업데이트된 `SmartBatch`를 반환합니다.

### 참고

- `"draft"`, `"pending"` 또는 `"cancelled"` 상태의 배치만 시작할 수 있습니다. 일시 중지된 배치는 [Smart Batch 재개](/verifik-ko/smart-reports/resume-a-smart-batch)를 사용해야 합니다.
- `"cancelled"` 배치를 다시 시작하면 `completedAt`이 지워지고 `"processing"` 상태였던 행이 `"pending"`으로 재설정됩니다.
- [Smart Batch 비용 추정](/verifik-ko/smart-reports/estimate-smart-batch-cost)을 사용하여 예상 크레딧 요금을 미리 확인하고 [Smart Batch 진행률 조회](/verifik-ko/smart-reports/get-smart-batch-progress)로 실행을 모니터링하세요.

### 관련

- [Smart Reports 개요](/verifik-ko/smart-reports)
- [Headless API 가이드](/verifik-ko/smart-reports/headless-api-guide)
- [Smart Reports 웹훅](/verifik-ko/resources/smart-reports-webhooks)
- [Smart Report 실행](/verifik-ko/smart-reports/run-a-smart-report)
- [Smart Batch 비용 추정](/verifik-ko/smart-reports/estimate-smart-batch-cost)
- [Smart Batch 진행률 조회](/verifik-ko/smart-reports/get-smart-batch-progress)

일반 텍스트 Markdown 레퍼런스

### Endpoint

```
POST https://api.verifik.co/v2/smart-batches/{id}/start
```

- Path params: `id`
