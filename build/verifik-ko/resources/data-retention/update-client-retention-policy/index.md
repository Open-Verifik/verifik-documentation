# 계정 보관 정책 업데이트

> Verifik 계정 전체의 기본 데이터 보관 및 저장 모드를 설정합니다
> Canonical docs: https://docs.verifik.co/verifik-ko/resources/data-retention/update-client-retention-policy/

### Endpoint

**PUT** `https://api.verifik.co/v2/client-settings/data`

ClientSettings.data의 계정 전체 데이터 보관 정책을 업데이트합니다. 명시적으로 재정의하지 않는 한 모든 프로젝트와 프로젝트 플로우가 이 설정을 상속합니다.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `mode` | `string` | No | `storage` | 기본 저장 모드(store, ephemeral, none) |
| `types` | `object` | No | — | documentImages, faceImages, ocrExtraction, documentLiveness에 대한 세부 설정 |
| `webhookHoldHours` | `number` | No | — | 웹훅 보관 시간(24~72시간) |
| `allowManualDelete` | `boolean` | No | — | 수동 삭제 경로의 활성화 여부 |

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

#### 400

```json
{
  "message": "Invalid webhook hold: must be between 24 and 72 hours",
  "code": "BadRequest"
}
```

일반 텍스트 Markdown 레퍼런스

### 엔드포인트

```
PUT https://api.verifik.co/v2/client-settings/data
```

- 본문 매개변수: `mode`, `types`, `webhookHoldHours`, `allowManualDelete`
