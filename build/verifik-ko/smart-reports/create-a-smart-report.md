# Smart Report 생성

> PDF 생성이나 이메일 전송 전에 기존 템플릿 및 SmartBatch에 연결된 초안 SmartReport를 생성합니다.
> Canonical docs: https://docs.verifik.co/verifik-ko/smart-reports/create-a-smart-report/

### Endpoint

**POST** `https://api.verifik.co/v2/smart-reports`

이 엔드포인트는 본인의 클라이언트별 Authorization: Bearer 를 사용하여 Smart-Agent 프록시(https://ai.verifik.co/v2/smart-reports)를 통해서도 호출할 수 있습니다. 공유 x402 실행은 403 Forbidden으로 차단됩니다.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer ` | Yes |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `template` | `string` | Yes | — | 이 리포트를 렌더링할 기준 템플릿 ObjectId. Example: `6801a2b3c4d5e6f7a8b9c0d2`. |
| `smartBatch` | `string` | Yes | — | 검증 행 결과를 제공하는 SmartBatch ObjectId. Example: `6801a2b3c4d5e6f7a8b9c0d3`. |
| `name` | `string` | No | — | 리포트의 표시 이름. 최대 150자. Example: `Applicant 42 Draft Report`. |
| `externalRefId` | `string` | No | — | 호출자 상관관계 식별자. 최대 200자. Example: `applicant-42`. |
| `webhookUrl` | `string` | No | — | 리포트별 http 또는 https 웹훅 재정의 URL. 최대 2048자. Example: `https://webhooks.example.com/verifik`. |
| `rowIndex` | `string` | No | — | 연결된 SmartBatch에서 0부터 시작하는 행 인덱스(>= 0). |
| `createdByChannel` | `string` | No | `portal` | 발생 채널: "portal", "api", "mcp", "x402" 또는 "webhook". 기본값 "portal". |

### Example Request Body

```json
{
  "template": "6801a2b3c4d5e6f7a8b9c0d2",
  "smartBatch": "6801a2b3c4d5e6f7a8b9c0d3",
  "name": "Applicant 42 Draft Report",
  "externalRefId": "applicant-42",
  "webhookUrl": "https://webhooks.example.com/verifik",
  "rowIndex": 0,
  "createdByChannel": "api"
}
```

### Sample Responses

#### 200 OK

```json
{
  "data": {
    "_id": "6801a2b3c4d5e6f7a8b9c0d1",
    "template": "6801a2b3c4d5e6f7a8b9c0d2",
    "smartBatch": "6801a2b3c4d5e6f7a8b9c0d3",
    "name": "Applicant 42 Draft Report",
    "status": "draft",
    "externalRefId": "applicant-42",
    "webhookUrl": "https://webhooks.example.com/verifik",
    "rowIndex": 0,
    "createdByChannel": "api",
    "createdAt": "2026-11-24T20:00:00.000Z",
    "updatedAt": "2026-11-24T20:00:00.000Z"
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

#### 409

```json
{
  "message": "\"template\" is required",
  "code": "MissingParameter"
}
```

#### 422

```json
{
  "message": "UnprocessableEntity",
  "code": "UnprocessableEntity"
}
```

기존 `template` 및 `smartBatch`에 연결된 초안 `SmartReport` 레코드(`status: "draft"`)를 생성합니다. 이미 완료되었거나 진행 중인 `SmartBatch`가 있고 리포트 생성, PDF 생성, HTML 조회 및 이메일 전송을 개별 단계로 관리하려는 경우 이 엔드포인트를 사용하세요.

초안 레코드가 생성되면 `{ data }`에 새 `SmartReport`를 담아 HTTP **`200 OK`**를 반환합니다. 이 호출 자체만으로는 검증 단계를 실행하거나 PDF를 렌더링하지 않으므로, 후속으로 [Smart Report PDF 생성](/verifik-ko/smart-reports/generate-smart-report-pdf) 또는 [이메일로 Smart Report 전송](/verifik-ko/smart-reports/send-smart-report-email)을 호출해야 합니다. 단일 요청으로 검증 단계 실행과 리포트 생성을 모두 처리하려면 [Smart Report 실행](/verifik-ko/smart-reports/run-a-smart-report)을 사용하세요.

#### 단계별 워크플로 vs 헤드리스 실행

- 워크플로에서 이미 `SmartBatch`(예: SmartBatch UI 또는 큐 API를 통해)를 실행했고 먼저 초안 `SmartReport`(`status: "draft"`)를 만든 뒤 [Smart Report HTML 조회](/verifik-ko/smart-reports/retrieve-smart-report-html)로 HTML을 미리 보고, [Smart Report PDF 생성](/verifik-ko/smart-reports/generate-smart-report-pdf)으로 PDF를 렌더링하며, [이메일로 Smart Report 전송](/verifik-ko/smart-reports/send-smart-report-email)으로 전달하려는 경우 `POST /v2/smart-reports`를 사용하세요.
- 이 라우트에서 `createdByChannel`의 기본값은 `"portal"`이므로, 채널 기여도 추적이 필요한 API 연동에서는 `createdByChannel: "api"`를 설정하세요.

### 웹훅 및 MCP 연동

- **웹훅**: 초안 `SmartReport`에 `webhookUrl`과 `externalRefId`를 저장하면, 이후 PDF 생성(`smart_batch_report_generated`, `smart_batch_report_generation_failed`) 및 이메일 전송(`smart_batch_report_sent`, `smart_batch_report_delivery_failed`) 호출 시 리포트별 콜백 대상과 상관관계 식별자를 상속합니다. [SmartReports 웹훅](/verifik-ko/resources/smart-reports-webhooks)을 참조하세요.
- **MCP 연동**: AI 에이전트에서 단일 호출 헤드리스 리포트 실행이 필요한 경우 `smart_report_run`을 사용하세요. [MCP 및 AI 에이전트](/verifik-ko/smart-reports/mcp-and-ai-agents)를 참조하세요.

### 참고 사항

- 생성에 성공하면 `201`이 아닌 HTTP `200`과 함께 `status: "draft"`를 반환합니다.
- 이후 [Smart Report 조회](/verifik-ko/smart-reports/retrieve-a-smart-report), [Smart Report PDF 생성](/verifik-ko/smart-reports/generate-smart-report-pdf), [Smart Report PDF 다운로드](/verifik-ko/smart-reports/download-smart-report-pdf), [Smart Report HTML 조회](/verifik-ko/smart-reports/retrieve-smart-report-html) 및 [이메일로 Smart Report 전송](/verifik-ko/smart-reports/send-smart-report-email) 호출을 위해 `data._id`를 저장해 두세요.

### 관련 문서

- [SmartReports 개요](/verifik-ko/smart-reports)
- [헤드리스 API 가이드](/verifik-ko/smart-reports/headless-api-guide)
- [MCP 및 AI 에이전트](/verifik-ko/smart-reports/mcp-and-ai-agents)
- [SmartReports 웹훅](/verifik-ko/resources/smart-reports-webhooks)
- [Smart Report 실행](/verifik-ko/smart-reports/run-a-smart-report)
- [Smart Report PDF 생성](/verifik-ko/smart-reports/generate-smart-report-pdf)

일반 텍스트 Markdown 레퍼런스

### Endpoint

```
POST https://api.verifik.co/v2/smart-reports
```

- Body params: `template`, `smartBatch`, `name`, `externalRefId`, `webhookUrl`, `rowIndex`, `createdByChannel`
