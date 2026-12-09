# Smart Batch에 행 추가

> 서버가 순차적으로 rowIndex 값을 할당하면서 기존 Smart Batch에 새 입력 행을 추가합니다.
> Canonical docs: https://docs.verifik.co/verifik-ko/smart-reports/append-smart-batch-rows/

### Endpoint

**POST** `https://api.verifik.co/v2/smart-batches/{id}/rows/append`

클라이언트별 Authorization: Bearer 를 사용하여 Smart-Agent 프록시(https://ai.verifik.co/v2/smart-batches/{id}/rows/append)를 통해서도 호출할 수 있습니다. 공유 x402 실행은 403 Forbidden으로 차단됩니다.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer ` | Yes |

### Path Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `id` | `string` | Yes | — | 행을 추가할 SmartBatch ObjectId. |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `rows` | `string` | Yes | — | 래핑된({ rowIndex?, inputData }) 또는 평면({ rowIndex?, ...inputFields }) 입력 행의 비어 있지 않은 배열(min 1). 서버가 순차적인 rowIndex = maxExisting + 1을 할당합니다. |

### Example Path Parameters

```json
{
  "id": "id_123456"
}
```

### Example Request Body

```json
{
  "rows": [
    {
      "inputData": {
        "documentType": "CC",
        "documentNumber": "1020304050"
      }
    },
    {
      "documentType": "CC",
      "documentNumber": "1098765432"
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
    "status": "pending",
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
            "fullName": "JANE DOE"
          }
        },
        "errors": []
      },
      {
        "rowIndex": 1,
        "inputData": {
          "documentType": "CC",
          "documentNumber": "1020304050"
        },
        "status": "pending",
        "results": {},
        "errors": []
      },
      {
        "rowIndex": 2,
        "inputData": {
          "documentType": "CC",
          "documentNumber": "1098765432"
        },
        "status": "pending",
        "results": {},
        "errors": []
      }
    ],
    "totalRows": 3,
    "completedRows": 1,
    "failedRows": 0,
    "partialRows": 0,
    "createdAt": "2026-11-24T20:00:00.000Z",
    "updatedAt": "2026-11-24T20:28:00.000Z"
  }
}
```

#### 400

```json
{
  "message": "batch_append_not_allowed_while_processing",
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

기존 행이나 저장된 결과를 덮어쓰지 않고 기존 `SmartBatch`에 새 입력 행을 추가합니다. 래핑된 행(`{ rowIndex?, inputData }`)과 평면 행(`{ rowIndex?, ...inputFields }`)이 모두 허용되며, 서버는 `maxExisting + 1`부터 시작하는 순차적 행 인덱스를 할당합니다.

배치가 `"processing"` 상태인 동안에는 행을 추가할 수 없습니다(`400 batch_append_not_allowed_while_processing`). 배치가 이전에 `"completed"` 또는 `"failed"` 상태였던 경우, 행을 추가하면 새 행을 실행할 수 있도록 `status`가 `"pending"`으로 재설정되고 `completedAt`이 지워집니다.

### 참고

- 행을 추가해도 검사가 실행되거나 크레딧이 소비되지 않습니다. 이후 [Smart Batch 시작](/verifik-ko/smart-reports/start-a-smart-batch)으로 배치를 시작하세요.
- 클라이언트가 제공한 `rowIndex`는 무시되며, `maxExisting + 1`부터 시작하는 서버 할당 순차 번호가 사용됩니다.
- 배치가 `"completed"` 또는 `"failed"` 상태였던 경우 `status`가 `"pending"`으로 재설정되고 `completedAt`이 지워집니다.

### 관련

- [Smart Reports 개요](/verifik-ko/smart-reports)
- [Headless API 가이드](/verifik-ko/smart-reports/headless-api-guide)
- [Smart Reports 웹훅](/verifik-ko/resources/smart-reports-webhooks)
- [Smart Report 실행](/verifik-ko/smart-reports/run-a-smart-report)
- [Smart Batch 시작](/verifik-ko/smart-reports/start-a-smart-batch)
- [Smart Batch 수정](/verifik-ko/smart-reports/update-a-smart-batch)

일반 텍스트 Markdown 레퍼런스

### Endpoint

```
POST https://api.verifik.co/v2/smart-batches/{id}/rows/append
```

- Path params: `id`
- Body params: `rows`
