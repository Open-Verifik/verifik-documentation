# 보관 정책 조회

> 계정 또는 프로젝트에 실제로 적용되는 데이터 보관 정책을 확인합니다
> Canonical docs: https://docs.verifik.co/verifik-ko/resources/data-retention/retrieve-data-retention-policy/

### Endpoint

**GET** `https://api.verifik.co/v2/data-retention/policy`

인증된 클라이언트의 계층형 데이터 보관 정책을 확인하며, 선택적으로 프로젝트 및 프로젝트 플로우 재정의를 반영합니다.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `projectId` | `string` | No | — | 프로젝트별 보관 재정의를 확인하기 위한 프로젝트 ID(선택 사항) Example: `6266193db77ccc8111730c90`. |
| `projectFlowId` | `string` | No | — | 플로우별 보관 재정의를 확인하기 위한 프로젝트 플로우 ID(선택 사항) |

### Example Query

```json
{
  "projectId": "6266193db77ccc8111730c90"
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "mode": "store",
    "types": {
      "documentImages": {
        "mode": "store",
        "retentionHours": 720
      },
      "faceImages": {
        "mode": "ephemeral",
        "retentionHours": null
      },
      "ocrExtraction": {
        "mode": "store",
        "retentionHours": null
      },
      "documentLiveness": {
        "mode": "none",
        "retentionHours": null
      }
    },
    "webhookHoldHours": 24,
    "allowManualDelete": true
  }
}
```

#### 401

```json
{
  "message": "Access forbidden",
  "code": "Forbidden"
}
```

일반 텍스트 Markdown 레퍼런스

### 엔드포인트

```
GET https://api.verifik.co/v2/data-retention/policy
```

- 쿼리 매개변수: `projectId`, `projectFlowId`
