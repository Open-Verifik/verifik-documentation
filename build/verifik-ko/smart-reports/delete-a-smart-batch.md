# Smart Batch 삭제

> 클라이언트 계정이 소유한 Smart Batch를 삭제하고 삭제된 문서를 반환합니다.
> Canonical docs: https://docs.verifik.co/verifik-ko/smart-reports/delete-a-smart-batch/

### Endpoint

**DELETE** `https://api.verifik.co/v2/smart-batches/{id}`

클라이언트별 Authorization: Bearer 를 사용하여 Smart-Agent 프록시(https://ai.verifik.co/v2/smart-batches/{id})를 통해서도 호출할 수 있습니다. 공유 x402 실행은 403 Forbidden으로 차단됩니다.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer ` | Yes |

### Path Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `id` | `string` | Yes | — | 삭제할 SmartBatch ObjectId. |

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
    "status": "draft",
    "executor": "browser",
    "source": "smart_batch",
    "headlessRun": false,
    "creditsSpent": 0,
    "rows": [],
    "totalRows": 1,
    "completedRows": 0,
    "failedRows": 0,
    "partialRows": 0,
    "createdAt": "2026-11-24T19:58:00.000Z",
    "updatedAt": "2026-11-24T19:58:00.000Z"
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
  "message": "\"id\" is required",
  "code": "MissingParameter"
}
```

인증된 클라이언트가 소유한 `SmartBatch`를 삭제합니다. 배치가 존재하고 클라이언트 계정에 속해 있는 경우 서버는 배치를 삭제하고 `data`에 제거된 `SmartBatch` 문서를 반환합니다.

배치 ID가 존재하지 않거나 다른 클라이언트에 속한 경우 엔드포인트는 `404` (`not_found`)를 반환합니다. 배치를 삭제해도 이전에 사용한 크레딧은 환불되지 않습니다.

### 참고

- 기록된 행과 출력을 유지하면서 활성 배치를 중지하려면 삭제 대신 [Smart Batch 취소](/verifik-ko/smart-reports/cancel-a-smart-batch)를 사용하세요.
- 다른 클라이언트 계정에 속한 배치는 `404` (`not_found`)를 반환합니다.

### 관련

- [Smart Reports 개요](/verifik-ko/smart-reports)
- [Headless API 가이드](/verifik-ko/smart-reports/headless-api-guide)
- [Smart Reports 웹훅](/verifik-ko/resources/smart-reports-webhooks)
- [Smart Report 실행](/verifik-ko/smart-reports/run-a-smart-report)
- [Smart Batch 목록](/verifik-ko/smart-reports/list-smart-batches)
- [Smart Batch 취소](/verifik-ko/smart-reports/cancel-a-smart-batch)

일반 텍스트 Markdown 레퍼런스

### Endpoint

```
DELETE https://api.verifik.co/v2/smart-batches/{id}
```

- Path params: `id`
