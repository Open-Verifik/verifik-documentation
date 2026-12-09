# 배치 구성 수정

> 배치 구성의 워크플로우 단계, 형식, 알림, 템플릿 연결 또는 활성 상태를 수정합니다
> Canonical docs: https://docs.verifik.co/verifik-ko/smart-reports/update-a-batch-configuration/

### Endpoint

**PUT** `https://api.verifik.co/v2/batch-configurations/{id}`

클라이언트별 Authorization: Bearer  헤더를 사용하여 Smart-Agent 프록시(https://ai.verifik.co/v2/batch-configurations/{id})에서도 호출할 수 있습니다. 공유 x402 실행은 403 Forbidden으로 차단됩니다.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer ` | Yes |

### Path Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `id` | `string` | Yes | — | 수정할 BatchConfiguration ObjectId. |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `name` | `string` | No | — | 구성의 표시 이름. 앞뒤 공백이 제거되며 최대 150자입니다. Example: `Colombia KYC Workflow (Updated)`. |
| `description` | `string` | No | — | 워크플로우에 대한 선택적 요약. 최대 800자. |
| `country` | `string` | No | — | 국가 범위. 서버에서 공백을 제거하고 대문자로 변환합니다. |
| `steps` | `string` | No | `index` | 순서가 지정된 단계 배열을 대체합니다. 누락된 sequence는 기본값 index + 1이 되며 retryDelayBaseSeconds는 >= 1로, timeoutSeconds는 >= 5로 제한됩니다. |
| `inputFormat` | `string` | No | — | 기본 입력 형식: csv, jsonl 또는 xlsx. |
| `outputFormat` | `string` | No | — | 기본 출력 형식: csv, jsonl 또는 xlsx. |
| `mergeStrategy` | `string` | No | — | 단계 실행 전략: sequential, parallel-independent 또는 parallel-with-fallback. |
| `notification` | `string` | No | — | 완료 알림 설정(webhookUrl 및 emailOnCompletion). webhookUrl이 설정되면 활성 Verifik Webhook이 자동으로 동기화됩니다. |
| `scheduleExpression` | `string` | No | — | 자동 실행을 위한 스케줄 표현식. |
| `preferredReportTemplate` | `string` | No | — | 이 구성에 연결된 SmartReportTemplate ObjectId. |
| `visitaFlow` | `string` | No | — | 단계 체이닝을 정의하는 시각적 노드 그래프({{results.N.field}} 표현식은 파생된 입력 스키마의 수동 입력에서 제외됨). |
| `isActive` | `string` | No | — | 구성의 활성 여부. Example: `true`. |
| `executor` | `string` | No | — | 실행 대상: queue, featureRunner 또는 browser(featureRunner는 browser로 저장됨). 변경 시 종료 상태가 아닌 하위 배치를 동기화합니다. |

### Example Path Parameters

```json
{
  "id": "id_123456"
}
```

### Example Request Body

```json
{
  "name": "Colombia KYC Workflow (Updated)",
  "mergeStrategy": "parallel-independent",
  "notification": {
    "webhookUrl": "https://example.com/webhooks/smart-reports",
    "emailOnCompletion": [
      "compliance@example.com"
    ]
  },
  "isActive": true
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "_id": "67d1b4a0e4f5a60718293b12",
    "name": "Colombia KYC Workflow (Updated)",
    "description": "Core Colombian identity and registry verification for citizens.",
    "country": "CO",
    "executor": "browser",
    "inputFormat": "csv",
    "outputFormat": "csv",
    "mergeStrategy": "parallel-independent",
    "preferredReportTemplate": "67d1b4a1e4f5a60718293b15",
    "notification": {
      "webhookUrl": "https://example.com/webhooks/smart-reports",
      "emailOnCompletion": [
        "compliance@example.com"
      ]
    },
    "isActive": true,
    "steps": [
      {
        "_id": "67d1b4a0e4f5a60718293b13",
        "appFeature": {
          "_id": "65f0a1b2c3d4e5f607182901",
          "name": "Colombian Cédula Validation",
          "code": "co-cedula",
          "url": "/v2/co/cedula",
          "method": "GET",
          "price": 0.05,
          "smartCheckPrice": 0.05,
          "country": "Colombia"
        },
        "sequence": 1,
        "enabled": true,
        "parameterDefaults": {},
        "queryMode": "byDocument",
        "inputFieldMapping": {},
        "outputFieldsToKeep": [],
        "maxRetries": 3,
        "retryDelayBaseSeconds": 4,
        "timeoutSeconds": 30
      }
    ],
    "createdAt": "2026-10-15T14:20:00.000Z",
    "updatedAt": "2026-10-15T15:45:00.000Z"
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
  "message": "Access forbidden",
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

#### 422

```json
{
  "message": "BatchConfiguration validation failed: mergeStrategy: `invalid` is not a valid enum value for path `mergeStrategy`.",
  "code": "UnprocessableEntity"
}
```

클라이언트 계정이 소유한 기존 `BatchConfiguration`을 수정합니다. 변경하려는 필드만 전송하세요. 생략된 필드는 현재 값을 유지합니다.

`steps`가 제공되면 서버는 누락된 `sequence` 값을 `index + 1`로 정규화하고 `retryDelayBaseSeconds`(`>= 1`)와 `timeoutSeconds`(`>= 5`)의 범위를 제한합니다. `notification`을 수정하면 연결된 Verifik Webhook이 자동으로 동기화되며, `executor`를 변경하면 종료 상태가 아닌 하위 배치에 새 실행기가 전파됩니다. 구성을 수정해도 조회가 실행되지 않으며 크레딧이 소비되지 않습니다.

### 참고

- `steps`를 전송하면 구성의 전체 `steps` 배열이 교체됩니다. 개별 단계를 부분 수정(patch)하지는 않습니다.
- `steps` 내부에서 누락된 `sequence` 값은 `index + 1`로 정규화되며 `retryDelayBaseSeconds`는 `>= 1`로, `timeoutSeconds`는 `>= 5`로 제한됩니다.
- `executor`를 변경하면 이 구성에 속한 종료 상태가 아닌 하위 배치가 동기화됩니다.
- 누락되었거나 다른 클라이언트의 ID는 `404` (`not_found`)를 반환하며, Mongoose 스키마 검증 오류는 `422` (`UnprocessableEntity`)를 반환합니다.

### 관련

- [배치 구성 조회](/verifik-ko/smart-reports/retrieve-a-batch-configuration)
- [구성 입력 스키마 조회](/verifik-ko/smart-reports/retrieve-configuration-input-schema)
- [배치 구성 삭제](/verifik-ko/smart-reports/delete-a-batch-configuration)
- [Smart Reports 개요](/verifik-ko/smart-reports)
- [Headless API 가이드](/verifik-ko/smart-reports/headless-api-guide)
- [MCP 및 AI 에이전트](/verifik-ko/smart-reports/mcp-and-ai-agents)
- [Smart Reports 웹훅](/verifik-ko/resources/smart-reports-webhooks)
- [Smart Report 실행](/verifik-ko/smart-reports/run-a-smart-report)

일반 텍스트 Markdown 레퍼런스

### Endpoint

```
PUT https://api.verifik.co/v2/batch-configurations/{id}
```

- Path params: `id`
- Body params: `name`, `description`, `country`, `steps`, `inputFormat`, `outputFormat`, `mergeStrategy`, `notification`, `scheduleExpression`, `preferredReportTemplate`, `visitaFlow`, `isActive`, `executor`
