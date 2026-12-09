# Smart Batch 재개

> 계정 기능 권한을 다시 확인한 후 일시 중지된 Smart Batch를 재개합니다.
> Canonical docs: https://docs.verifik.co/verifik-ko/smart-reports/resume-a-smart-batch/

### Endpoint

**POST** `https://api.verifik.co/v2/smart-batches/{id}/resume`

클라이언트별 Authorization: Bearer 를 사용하여 Smart-Agent 프록시(https://ai.verifik.co/v2/smart-batches/{id}/resume)를 통해서도 호출할 수 있습니다. 공유 x402 실행은 403 Forbidden으로 차단됩니다.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer ` | Yes |

### Path Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `id` | `string` | Yes | — | 재개할 SmartBatch ObjectId. |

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
    "creditsSpent": 0.4,
    "rows": [],
    "totalRows": 25,
    "completedRows": 10,
    "failedRows": 0,
    "partialRows": 0,
    "startedAt": "2026-11-24T20:10:00.000Z",
    "createdAt": "2026-11-24T20:00:00.000Z",
    "updatedAt": "2026-11-24T20:16:00.000Z"
  }
}
```

#### 400

```json
{
  "message": "batch_not_paused",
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

일시 중지된 `SmartBatch`(및 기반 `FeatureRunner` 실행)를 재개합니다. 서버는 클라이언트 계정이 구성된 모든 단계에 대한 기능 권한을 여전히 보유하고 있는지 확인하고(엔드포인트 액세스가 취소된 경우 `409 endpoints_not_in_account`), 배치가 `"paused"` 상태인지 검사한 다음 `"processing"` 상태로 다시 전환합니다.

배치가 현재 `"paused"` 상태가 아니면 요청이 `400 BadRequest`로 실패합니다(`batch_not_paused`, 또는 기반 `FeatureRunner` 실행이 일시 중지 상태가 아닌 경우 `run_not_paused`).

### 참고

- 재개 시 클라이언트 기능 권한을 다시 검증하며, 계정에 더 이상 활성화되지 않은 단계 엔드포인트가 있는 경우 `409 endpoints_not_in_account`로 요청을 거부합니다.
- 완료된 행은 저장된 결과를 그대로 유지하며, 재개 시 다시 실행되거나 중복 과금되지 않습니다.
- 배치가 `"draft"`, `"pending"` 또는 `"cancelled"` 상태였던 경우 대신 [Smart Batch 시작](/verifik-ko/smart-reports/start-a-smart-batch)을 사용하세요.

### 관련

- [Smart Reports 개요](/verifik-ko/smart-reports)
- [Headless API 가이드](/verifik-ko/smart-reports/headless-api-guide)
- [Smart Reports 웹훅](/verifik-ko/resources/smart-reports-webhooks)
- [Smart Report 실행](/verifik-ko/smart-reports/run-a-smart-report)
- [Smart Batch 일시 중지](/verifik-ko/smart-reports/pause-a-smart-batch)
- [Smart Batch 진행률 조회](/verifik-ko/smart-reports/get-smart-batch-progress)

일반 텍스트 Markdown 레퍼런스

### Endpoint

```
POST https://api.verifik.co/v2/smart-batches/{id}/resume
```

- Path params: `id`
