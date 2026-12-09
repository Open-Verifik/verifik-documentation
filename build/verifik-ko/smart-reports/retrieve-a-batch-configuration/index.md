# 배치 구성 조회

> 클라이언트 계정에서 ID로 단일 배치 구성을 조회합니다
> Canonical docs: https://docs.verifik.co/verifik-ko/smart-reports/retrieve-a-batch-configuration/

### Endpoint

**GET** `https://api.verifik.co/v2/batch-configurations/{id}`

클라이언트별 Authorization: Bearer  헤더를 사용하여 Smart-Agent 프록시(https://ai.verifik.co/v2/batch-configurations/{id})에서도 호출할 수 있습니다. 공유 x402 실행은 403 Forbidden으로 차단됩니다.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer ` | Yes |

### Path Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `id` | `string` | Yes | — | 생성, 복제 또는 목록 조회에서 얻은 BatchConfiguration ObjectId. |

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
    "_id": "67d1b4a0e4f5a60718293b12",
    "name": "Colombia Citizen Essential",
    "description": "Core Colombian identity and registry verification for citizens.",
    "country": "CO",
    "executor": "browser",
    "inputFormat": "csv",
    "outputFormat": "csv",
    "mergeStrategy": "sequential",
    "preferredReportTemplate": "67d1b4a1e4f5a60718293b15",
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
    "updatedAt": "2026-10-15T14:20:00.000Z"
  }
}
```

#### 200 (찾을 수 없음)

```json
{
  "data": null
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

ObjectId(`{id}`)로 단일 `BatchConfiguration`을 조회합니다. 조회는 인증된 클라이언트 JWT 범위로 제한되며, 계정의 `ClientFeature` 가격 정보로 보강되고 채워진 `steps.appFeature` 세부 정보를 반환합니다.

일치하는 구성이 없거나 ID가 다른 클라이언트 계정에 속한 경우 엔드포인트는 `data: null`과 함께 HTTP `200`을 반환합니다. 구성을 읽어도 조회가 실행되지 않으며 크레딧이 소비되지 않습니다.

### 참고

- `{id}`가 존재하지 않거나 다른 클라이언트 계정에 속한 경우, 이 엔드포인트는 `{ "data": null }`과 함께 HTTP `200`을 반환합니다.
- 연동 코드에서 `data`의 속성을 읽기 전에 `data !== null`인지 확인하세요.
- 구성에 대해 확인된 필수/선택 입력과 `exampleInput` 페이로드를 검사하려면 [구성 입력 스키마 조회](/verifik-ko/smart-reports/retrieve-configuration-input-schema)를 호출하세요.

### 관련

- [구성 입력 스키마 조회](/verifik-ko/smart-reports/retrieve-configuration-input-schema)
- [배치 구성 수정](/verifik-ko/smart-reports/update-a-batch-configuration)
- [배치 구성 삭제](/verifik-ko/smart-reports/delete-a-batch-configuration)
- [Smart Reports 개요](/verifik-ko/smart-reports)
- [Headless API 가이드](/verifik-ko/smart-reports/headless-api-guide)
- [MCP 및 AI 에이전트](/verifik-ko/smart-reports/mcp-and-ai-agents)
- [Smart Reports 웹훅](/verifik-ko/resources/smart-reports-webhooks)
- [Smart Report 실행](/verifik-ko/smart-reports/run-a-smart-report)

일반 텍스트 Markdown 레퍼런스

### Endpoint

```
GET https://api.verifik.co/v2/batch-configurations/{id}
```

- Path params: `id`
