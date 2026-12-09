# 배치 구성 목록

> 클라이언트 계정에 저장된 배치 구성을 선택적 검색 및 페이지네이션과 함께 조회합니다
> Canonical docs: https://docs.verifik.co/verifik-ko/smart-reports/list-batch-configurations/

### Endpoint

**GET** `https://api.verifik.co/v2/batch-configurations`

클라이언트별 Authorization: Bearer  헤더를 사용하여 Smart-Agent 프록시(https://ai.verifik.co/v2/batch-configurations)에서도 호출할 수 있습니다. 공유 x402 실행은 403 Forbidden으로 차단됩니다.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer ` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `search` | `string` | No | — | 저장된 구성에 적용되는 대소문자 구분 없는 이름 필터. Example: `Colombia`. |
| `text` | `string` | No | — | search의 별칭. |
| `page` | `string` | No | — | 페이지 번호(1부터 시작). 제공하면 응답에서 페이지네이션 메타데이터(total, limit, page, pages)가 활성화됩니다. |
| `limit` | `string` | No | — | 페이지당 반환할 최대 구성 수. Example: `20`. |
| `perPage` | `string` | No | — | limit의 별칭. |

### Example Query

```json
{
  "search": "Colombia",
  "page": 1,
  "limit": 20
}
```

### Sample Responses

#### 200 (page 포함)

```json
{
  "data": [
    {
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
  ],
  "total": 1,
  "limit": 20,
  "page": 1,
  "pages": 1
}
```

#### 200 (page 미포함)

```json
{
  "data": [
    {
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
  ]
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

인증된 클라이언트 계정이 소유한 배치 구성(`BatchConfiguration`) 목록을 조회합니다. 결과는 JWT의 클라이언트 범위로 제한되며 최신순(`createdAt` 내림차순)으로 정렬되고, 채워진 `steps.appFeature` 메타데이터 및 클라이언트별 `ClientFeature` 가격 정보와 함께 반환됩니다.

`total`, `limit`, `page`, `pages` 메타데이터가 포함된 페이지네이션 결과가 필요하면 `page`를 전달하세요. `data`에서 일치하는 배열을 직접 받으려면 `page`를 생략하세요. 구성을 나열해도 조회가 실행되지 않으며 크레딧이 소비되지 않습니다.

### 참고

- 결과는 인증된 클라이언트 JWT 범위로 자동 제한되며 최신순(`-createdAt`)으로 정렬됩니다.
- 각 단계의 `steps.appFeature`는 구성된 경우 계정의 `ClientFeature` 가격으로 채워지고 보강됩니다.
- `perPage`는 `limit`의 별칭이고 `text`는 `search`의 별칭입니다.
- 페이지네이션 메타데이터(`total`, `limit`, `page`, `pages`)는 쿼리 문자열에 `page`가 제공된 경우에만 포함됩니다.

### 관련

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
GET https://api.verifik.co/v2/batch-configurations
```

- Query params: `search`, `text`, `page`, `limit`, `perPage`
