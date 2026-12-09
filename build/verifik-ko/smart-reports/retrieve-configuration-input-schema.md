# 구성 입력 스키마 조회

> 배치 구성에 대한 필수 필드, 선택 필드, JSON 스키마, 템플릿 ID 및 예시 입력을 검사합니다
> Canonical docs: https://docs.verifik.co/verifik-ko/smart-reports/retrieve-configuration-input-schema/

### Endpoint

**GET** `https://api.verifik.co/v2/batch-configurations/{id}/input-schema`

클라이언트별 Authorization: Bearer  헤더를 사용하여 Smart-Agent 프록시(https://ai.verifik.co/v2/batch-configurations/{id}/input-schema)에서도 호출할 수 있습니다. 공유 x402 실행은 403 Forbidden으로 차단됩니다.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer ` | Yes |

### Path Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `id` | `string` | Yes | — | 검사할 BatchConfiguration ObjectId. |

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
    "configurationId": "67d1b4a0e4f5a60718293b12",
    "name": "Colombia Citizen Essential",
    "country": "CO",
    "preferredReportTemplate": "67d1b4a1e4f5a60718293b15",
    "webhookUrl": "https://example.com/webhooks/smart-reports",
    "stepCount": 2,
    "estimatedCreditsPerRow": 0.15,
    "requiredFields": [
      {
        "field": "documentType",
        "apiField": "documentType",
        "type": "string",
        "required": true,
        "enum": [
          "CC",
          "CE"
        ]
      },
      {
        "field": "documentNumber",
        "apiField": "documentNumber",
        "type": "string",
        "required": true
      }
    ],
    "optionalFields": [],
    "jsonSchema": {
      "type": "object",
      "properties": {
        "documentType": {
          "type": "string",
          "enum": [
            "CC",
            "CE"
          ]
        },
        "documentNumber": {
          "type": "string"
        }
      },
      "required": [
        "documentType",
        "documentNumber"
      ]
    },
    "exampleInput": {
      "documentType": "CC",
      "documentNumber": "123456789"
    }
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

행을 제출하기 전에 저장된 `BatchConfiguration`의 정확한 입력 계약(input contract)을 확인합니다. 이 엔드포인트는 `preferredReportTemplate`(구성에 연결된 최신 활성 `SmartReportTemplate`으로 폴백), `webhookUrl`, `stepCount`, `estimatedCreditsPerRow`, `requiredFields`, `optionalFields`, 표준 `jsonSchema` 및 바로 전송할 수 있는 `exampleInput` 페이로드를 반환합니다.

리졸버(resolver)는 비활성화된 단계, 비활성 `dependencyGroup` 옵션, 내부 플래그, 그리고 `parameterDefaults`나 `visitaFlow` 단계 체이닝(`{{results.N.field}}`)을 통해 이미 공급된 필드를 자동으로 건너뛰며, `inputFieldMapping`에 따라 열 이름을 다시 매핑합니다. 이 경로는 `/input-schema`가 직접 해석되도록 `/{id}`보다 먼저 등록되어 있으며 `smart_report_get_input_schema` MCP 도구로도 사용할 수 있습니다.

### 참고

- 입력 스키마를 검사해도 조회가 실행되지 않으며 크레딧이 소비되지 않습니다.
- 구성에 `preferredReportTemplate`이 설정되지 않은 경우, 서버는 `{id}`에 연결된 최신 활성 `SmartReportTemplate`으로 폴백합니다(없으면 `null`).
- `inputFieldMapping`이 입력 열을 API 매개변수에 매핑하는 경우, `requiredFields`, `optionalFields`, `jsonSchema`, `exampleInput`은 원시 API 매개변수 이름 대신 매핑된 입력 열 이름을 노출합니다.
- `200`과 함께 `{ "data": null }`을 반환하는 [배치 구성 조회](/verifik-ko/smart-reports/retrieve-a-batch-configuration)와 달리, 누락되었거나 다른 클라이언트의 `{id}` 값은 `404` (`not_found`)를 반환합니다.
- AI 에이전트 및 헤드리스 파이프라인의 경우 이 엔드포인트는 `smart_report_get_input_schema` MCP 도구에 해당합니다.

### 관련

- [배치 구성 조회](/verifik-ko/smart-reports/retrieve-a-batch-configuration)
- [보고서 프리셋 복제](/verifik-ko/smart-reports/clone-a-report-preset)
- [Smart Reports 개요](/verifik-ko/smart-reports)
- [Headless API 가이드](/verifik-ko/smart-reports/headless-api-guide)
- [MCP 및 AI 에이전트](/verifik-ko/smart-reports/mcp-and-ai-agents)
- [Smart Reports 웹훅](/verifik-ko/resources/smart-reports-webhooks)
- [Smart Report 실행](/verifik-ko/smart-reports/run-a-smart-report)

일반 텍스트 Markdown 레퍼런스

### Endpoint

```
GET https://api.verifik.co/v2/batch-configurations/{id}/input-schema
```

- Path params: `id`
