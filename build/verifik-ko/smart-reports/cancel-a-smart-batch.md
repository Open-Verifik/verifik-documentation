# Smart Batch 취소

> 종료 상태가 아닌 Smart Batch와 활성 실행을 취소하고 completedAt과 함께 상태를 cancelled로 표시합니다.
> Canonical docs: https://docs.verifik.co/verifik-ko/smart-reports/cancel-a-smart-batch/

### Endpoint

**POST** `https://api.verifik.co/v2/smart-batches/{id}/cancel`

클라이언트별 Authorization: Bearer 를 사용하여 Smart-Agent 프록시(https://ai.verifik.co/v2/smart-batches/{id}/cancel)를 통해서도 호출할 수 있습니다. 공유 x402 실행은 403 Forbidden으로 차단됩니다.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer ` | Yes |

### Path Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `id` | `string` | Yes | — | 취소할 SmartBatch ObjectId. |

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
    "status": "cancelled",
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
    "completedAt": "2026-11-24T20:25:00.000Z",
    "createdAt": "2026-11-24T20:00:00.000Z",
    "updatedAt": "2026-11-24T20:25:00.000Z"
  }
}
```

#### 400

```json
{
  "message": "batch_already_terminal",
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

`SmartBatch`(및 연결된 모든 `FeatureRunner` 실행)를 취소합니다. 배치는 `status: "cancelled"`로 전환되고 `completedAt`이 설정됩니다.

이미 종료 상태(`"completed"`, `"failed"` 또는 `"cancelled"`)에 있는 배치는 취소할 수 없으며 `400 BadRequest` (`batch_already_terminal`)를 반환합니다.

### 참고

- 취소된 배치는 이전에 수집된 모든 행 결과를 보존하며, 나중에 [Smart Batch 시작](/verifik-ko/smart-reports/start-a-smart-batch)을 통해 다시 시작할 수 있습니다.
- 처리를 일시적으로 중단하고 다시 시작하지 않은 채 나중에 계속하려면 [Smart Batch 일시 중지](/verifik-ko/smart-reports/pause-a-smart-batch)를 사용하세요.

### 관련

- [Smart Reports 개요](/verifik-ko/smart-reports)
- [Headless API 가이드](/verifik-ko/smart-reports/headless-api-guide)
- [Smart Reports 웹훅](/verifik-ko/resources/smart-reports-webhooks)
- [Smart Report 실행](/verifik-ko/smart-reports/run-a-smart-report)
- [Smart Batch 일시 중지](/verifik-ko/smart-reports/pause-a-smart-batch)
- [Smart Batch 시작](/verifik-ko/smart-reports/start-a-smart-batch)

일반 텍스트 Markdown 레퍼런스

### Endpoint

```
POST https://api.verifik.co/v2/smart-batches/{id}/cancel
```

- Path params: `id`
