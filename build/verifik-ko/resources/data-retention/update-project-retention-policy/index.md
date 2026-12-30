# 프로젝트 보관 정책 업데이트

> 프로젝트별 데이터 보관 및 저장 재정의 설정을 구성합니다
> Canonical docs: https://docs.verifik.co/verifik-ko/resources/data-retention/update-project-retention-policy/

### Endpoint

**PUT** `https://api.verifik.co/v2/projects/{id}/data-retention`

프로젝트 수준의 데이터 보관 재정의를 설정합니다. 저장하면 이 프로젝트에서 수행되는 등록과 검증은 계정 기본값 대신 이 설정을 따릅니다.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Path Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `id` | `string` | Yes | — | 프로젝트의 고유 식별자 |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `mode` | `string` | No | — | 재정의 저장 모드(store, ephemeral, none) |
| `types` | `object` | No | — | documentImages, faceImages, ocrExtraction, documentLiveness에 대한 세부 설정 |
| `webhookHoldHours` | `number` | No | — | 웹훅 보관 시간(24~72시간) |
| `allowManualDelete` | `boolean` | No | — | 이 프로젝트의 수동 삭제 경로 활성화 여부 |

### Example Path Parameters

```json
{
  "id": "id_123456"
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "mode": "ephemeral",
    "types": {
      "documentImages": {
        "mode": "ephemeral",
        "retentionHours": null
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

#### 403

```json
{
  "message": "Cannot loosen account-level compliance retention policy",
  "code": "Forbidden"
}
```

일반 텍스트 Markdown 레퍼런스

### 엔드포인트

```
PUT https://api.verifik.co/v2/projects/{id}/data-retention
```

- 경로 매개변수: `id`
- 본문 매개변수: `mode`, `types`, `webhookHoldHours`, `allowManualDelete`
