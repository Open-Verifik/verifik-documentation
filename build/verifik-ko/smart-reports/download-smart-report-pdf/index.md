# Smart Report PDF 다운로드

> SmartReport 행에 대해 렌더링된 바이너리 PDF 스트림을 다운로드합니다.
> Canonical docs: https://docs.verifik.co/verifik-ko/smart-reports/download-smart-report-pdf/

### Endpoint

**GET** `https://api.verifik.co/v2/smart-reports/{id}/download`

이 엔드포인트는 본인의 클라이언트별 Authorization: Bearer 를 사용하여 Smart-Agent 프록시(https://ai.verifik.co/v2/smart-reports/{id}/download)를 통해서도 호출할 수 있습니다. 공유 x402 실행은 403 Forbidden으로 차단됩니다.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/pdf` | Yes |
| `Authorization` | `Bearer ` | Yes |

### Path Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `id` | `string` | Yes | — | SmartReport ObjectId. |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `rowIndex` | `string` | No | — | 다운로드할 0부터 시작하는 행 인덱스. dataSnapshot.rowIndex로 폴백한 뒤 0으로 폴백합니다. |

### Example Path Parameters

```json
{
  "id": "id_123456"
}
```

### Example Query

```json
{
  "rowIndex": 0
}
```

### Sample Responses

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
  "message": "template_not_found",
  "code": "NotFound"
}
```

#### 409

```json
{
  "message": "row_not_found",
  "code": "row_not_found"
}
```

#### 422

```json
{
  "message": "UnprocessableEntity",
  "code": "UnprocessableEntity"
}
```

`SmartReport`의 렌더링된 PDF 파일을 바이너리 스트림(`Content-Type: application/pdf`)으로 다운로드합니다. 백엔드, 포털 또는 연동 시스템에서 [Smart Report PDF 생성](/verifik-ko/smart-reports/generate-smart-report-pdf)이 반환하는 base64 JSON 엔벨로프 대신 원시 PDF 바이트가 필요할 때 이 엔드포인트를 사용하세요.

선택적 `rowIndex` 쿼리 매개변수는 연결된 `SmartBatch`에서 렌더링하거나 다운로드할 행을 선택합니다. `rowIndex`를 생략하면 `SmartReport`의 `dataSnapshot.rowIndex`로 폴백한 뒤 `0`으로 폴백합니다.

#### 오류 코드

| 상태 | 오류 코드 / 유형 | 원인 |
| ---- | ---------------- | ---- |
| `401` | `Unauthorized` | JWT가 누락되었거나 유효하지 않음. |
| `403` | `Forbidden` | 공유 x402 실행이 시도됨. 본인의 클라이언트별 JWT를 사용하세요. |
| `404` | `not_found` | 리포트 ID가 존재하지 않거나 다른 클라이언트에 속함. |
| `404` | `template_not_found` | 연결된 템플릿을 찾을 수 없음. |
| `409` | `MissingParameter` | 쿼리 또는 경로 매개변수에서 Joi 검증 실패. |
| `409` | `row_not_found` | 해석된 `rowIndex`가 배치에 존재하지 않음. |
| `422` | `UnprocessableEntity` | Mongoose 유효성 검사 오류. |

### 웹훅 및 MCP 연동

- **웹훅**: `downloadUrl` 경로(`/v2/smart-reports/{id}/download`)는 [Smart Report 실행](/verifik-ko/smart-reports/run-a-smart-report), [Smart Report 조회](/verifik-ko/smart-reports/retrieve-a-smart-report), [Smart Report PDF 생성](/verifik-ko/smart-reports/generate-smart-report-pdf)뿐만 아니라 [SmartReports 웹훅](/verifik-ko/resources/smart-reports-webhooks)에 문서화된 리포트 수명 주기 알림에서도 반환됩니다.
- **MCP 대응 도구**: AI 에이전트는 `smart_report_download_pdf` MCP 도구를 사용하여 리포트 PDF 다운로드를 가져올 수 있습니다. [MCP 및 AI 에이전트](/verifik-ko/smart-reports/mcp-and-ai-agents)를 참조하세요.

### 관련 문서

- [SmartReports 개요](/verifik-ko/smart-reports)
- [헤드리스 API 가이드](/verifik-ko/smart-reports/headless-api-guide)
- [MCP 및 AI 에이전트](/verifik-ko/smart-reports/mcp-and-ai-agents)
- [SmartReports 웹훅](/verifik-ko/resources/smart-reports-webhooks)
- [Smart Report PDF 생성](/verifik-ko/smart-reports/generate-smart-report-pdf)
- [Smart Report HTML 조회](/verifik-ko/smart-reports/retrieve-smart-report-html)

일반 텍스트 Markdown 레퍼런스

### Endpoint

```
GET https://api.verifik.co/v2/smart-reports/{id}/download
```

- Path params: `id`
- Query params: `rowIndex`
