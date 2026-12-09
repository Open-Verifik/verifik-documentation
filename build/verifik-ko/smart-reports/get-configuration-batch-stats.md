# 구성 배치 통계 조회

> BatchConfiguration에 대한 집계 배치 수, 행 완료 합계 및 상태별 분류를 조회합니다.
> Canonical docs: https://docs.verifik.co/verifik-ko/smart-reports/get-configuration-batch-stats/

### Endpoint

**GET** `https://api.verifik.co/v2/smart-batches/stats/{configId}`

클라이언트별 Authorization: Bearer 를 사용하여 Smart-Agent 프록시(https://ai.verifik.co/v2/smart-batches/stats/{configId})를 통해서도 호출할 수 있습니다. 공유 x402 실행은 403 Forbidden으로 차단됩니다.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer ` | Yes |

### Path Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `configId` | `string` | Yes | — | 배치 통계를 집계할 BatchConfiguration ObjectId. |

### Example Path Parameters

```json
{
  "configId": "configId_123456"
}
```

### Sample Responses

#### 200 OK

```json
{
  "data": {
    "totalBatches": 4,
    "totalRows": 120,
    "completedRows": 95,
    "failedRows": 5,
    "partialRows": 4,
    "pendingRows": 16,
    "statusBreakdown": {
      "draft": 0,
      "pending": 1,
      "processing": 1,
      "completed": 2,
      "failed": 0,
      "cancelled": 0
    }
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
  "message": "\"configId\" is required",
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

인증된 클라이언트 계정에서 특정 `BatchConfiguration`에 속한 모든 `SmartBatch` 레코드의 집계 실행 통계를 조회합니다. 응답은 배치 수, 행 완료 합계 및 `"draft"`, `"pending"`, `"processing"`, `"completed"`, `"failed"`, `"cancelled"` 전반에 걸친 상태별 분류를 반환합니다.

구성 통계를 읽어도 검사가 실행되지 않으며 크레딧이 소비되지 않습니다.

### 참고

- 통계는 인증된 클라이언트(JWT의 `clientId`) 범위로 제한됩니다.
- `pendingRows`는 `totalRows - completedRows - failedRows - partialRows`로 계산됩니다.
- 이 구성에 속한 개별 배치를 검사하려면 [Smart Batch 목록](/verifik-ko/smart-reports/list-smart-batches)에 `batchConfiguration`을 전달하세요.

### 관련

- [Smart Reports 개요](/verifik-ko/smart-reports)
- [Headless API 가이드](/verifik-ko/smart-reports/headless-api-guide)
- [Smart Reports 웹훅](/verifik-ko/resources/smart-reports-webhooks)
- [Smart Report 실행](/verifik-ko/smart-reports/run-a-smart-report)
- [Smart Batch 목록](/verifik-ko/smart-reports/list-smart-batches)
- [Smart Batch 진행률 조회](/verifik-ko/smart-reports/get-smart-batch-progress)

일반 텍스트 Markdown 레퍼런스

### Endpoint

```
GET https://api.verifik.co/v2/smart-batches/stats/{configId}
```

- Path params: `configId`
