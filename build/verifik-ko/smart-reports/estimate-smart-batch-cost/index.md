# Smart Batch 비용 추정

> 배치를 실행하기 전에 단계별 크레딧 비용, 대기 중인 행 수, 사용 가능한 잔액 및 부족분을 미리 확인합니다.
> Canonical docs: https://docs.verifik.co/verifik-ko/smart-reports/estimate-smart-batch-cost/

### Endpoint

**GET** `https://api.verifik.co/v2/smart-batches/{id}/estimate`

클라이언트별 Authorization: Bearer 를 사용하여 Smart-Agent 프록시(https://ai.verifik.co/v2/smart-batches/{id}/estimate)를 통해서도 호출할 수 있습니다. 공유 x402 실행은 403 Forbidden으로 차단됩니다.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer ` | Yes |

### Path Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `id` | `string` | Yes | — | 비용을 추정할 SmartBatch ObjectId. |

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
    "itemCount": 25,
    "creditsPerItem": 0.12,
    "totalCredits": 3,
    "breakdown": [
      {
        "sequence": 1,
        "featureCode": "co-cedula",
        "price": 0.04,
        "total": 1
      },
      {
        "sequence": 2,
        "featureCode": "co-procuraduria",
        "price": 0.08,
        "total": 2
      }
    ],
    "pendingRows": 25,
    "totalRows": 25,
    "availableCredits": 10.5,
    "sufficientCredits": true,
    "shortfall": 0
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

#### 409

```json
{
  "message": "batch_configuration_has_no_steps",
  "code": "Conflict"
}
```

`SmartBatch`에 남아 있는 종료되지 않은 모든 행에 대한 사전 크레딧 추정치를 계산합니다. 응답은 배치의 `BatchConfiguration`에서 활성화된 단계별로 가격을 세분화하고, 예상 비용을 클라이언트 계정의 사용 가능한 크레딧 잔액과 비교합니다.

이 엔드포인트를 호출해도 카탈로그 조회가 실행되지 않으며 크레딧이 전혀 소비되지 않습니다.

### 참고

- `itemCount`와 `pendingRows`는 아직 종료 행 상태(`completed`, `failed` 또는 `partial`)가 아닌 행만 반영합니다.
- `availableCredits`는 클라이언트 계정의 `credits`와 `extraCredits`를 합산합니다. `sufficientCredits`가 `false`일 때 `shortfall`은 추가로 필요한 크레딧을 나타냅니다.
- 단계별 가격 책정은 해당되는 경우 클라이언트 계정의 `ClientFeature` 스냅샷 가격을 사용합니다.

### 관련

- [Smart Reports 개요](/verifik-ko/smart-reports)
- [Headless API 가이드](/verifik-ko/smart-reports/headless-api-guide)
- [Smart Reports 웹훅](/verifik-ko/resources/smart-reports-webhooks)
- [Smart Report 실행](/verifik-ko/smart-reports/run-a-smart-report)
- [Smart Batch 시작](/verifik-ko/smart-reports/start-a-smart-batch)
- [Smart Batch 진행률 조회](/verifik-ko/smart-reports/get-smart-batch-progress)

일반 텍스트 Markdown 레퍼런스

### Endpoint

```
GET https://api.verifik.co/v2/smart-batches/{id}/estimate
```

- Path params: `id`
