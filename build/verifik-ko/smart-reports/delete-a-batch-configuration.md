# 배치 구성 삭제

> 클라이언트 계정이 소유한 배치 구성을 삭제하고 삭제된 문서를 반환받습니다
> Canonical docs: https://docs.verifik.co/verifik-ko/smart-reports/delete-a-batch-configuration/

### Endpoint

**DELETE** `https://api.verifik.co/v2/batch-configurations/{id}`

클라이언트별 Authorization: Bearer  헤더를 사용하여 Smart-Agent 프록시(https://ai.verifik.co/v2/batch-configurations/{id})에서도 호출할 수 있습니다. 공유 x402 실행은 403 Forbidden으로 차단됩니다.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer ` | Yes |

### Path Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `id` | `string` | Yes | — | 삭제할 BatchConfiguration ObjectId. |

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
        "appFeature": "65f0a1b2c3d4e5f607182901",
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

클라이언트 계정이 소유한 `BatchConfiguration`을 삭제합니다. 이 엔드포인트는 구성 문서를 제거하고 `data`에 삭제된 문서를 반환합니다.

`{id}`가 존재하지 않거나 다른 클라이언트 계정에 속한 경우 엔드포인트는 `404` (`not_found`)를 반환합니다. 구성을 삭제해도 조회가 실행되지 않으며 크레딧이 소비되지 않습니다.

### 참고

- 구성을 삭제하면 삭제된 문서가 `data`에 반환됩니다. 이후 동일한 `{id}`를 사용하는 `GET`, `PUT` 또는 `DELETE` 요청에서는 더 이상 해당 레코드를 찾을 수 없습니다(`GET`은 `data: null`을 반환하고 `GET /input-schema`, `PUT`, `DELETE`는 `404` `not_found`를 반환).
- 구성을 삭제해도 크레딧이 소비되지 않습니다.

### 관련

- [배치 구성 목록](/verifik-ko/smart-reports/list-batch-configurations)
- [배치 구성 생성](/verifik-ko/smart-reports/create-a-batch-configuration)
- [배치 구성 조회](/verifik-ko/smart-reports/retrieve-a-batch-configuration)
- [Smart Reports 개요](/verifik-ko/smart-reports)
- [Headless API 가이드](/verifik-ko/smart-reports/headless-api-guide)
- [MCP 및 AI 에이전트](/verifik-ko/smart-reports/mcp-and-ai-agents)
- [Smart Reports 웹훅](/verifik-ko/resources/smart-reports-webhooks)
- [Smart Report 실행](/verifik-ko/smart-reports/run-a-smart-report)

일반 텍스트 Markdown 레퍼런스

### Endpoint

```
DELETE https://api.verifik.co/v2/batch-configurations/{id}
```

- Path params: `id`
