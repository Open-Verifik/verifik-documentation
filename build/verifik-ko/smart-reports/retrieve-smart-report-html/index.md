# Smart Report HTML 조회

> JSON 엔벨로프 형식으로 렌더링된 리포트 HTML, 배치 행 데이터 및 선택적 검증 점수를 조회합니다.
> Canonical docs: https://docs.verifik.co/verifik-ko/smart-reports/retrieve-smart-report-html/

### Endpoint

**GET** `https://api.verifik.co/v2/smart-reports/{id}/html`

이 엔드포인트는 본인의 클라이언트별 Authorization: Bearer </head><body><h1>Verification Report</h1></body></html>",
    "verificationScore": {},
    "row": {
      "rowIndex": 0,
      "status": "completed",
      "inputData": {
        "documentType": "CC",
        "documentNumber": "1032386359"
      },
      "results": {},
      "errors": []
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
  "message": "unknown_score_profile",
  "code": "unknown_score_profile"
}
```

`SmartReport`의 렌더링된 HTML을 연결된 `batchId`, `templateId`, `rowIndex`, 선택적 `verificationScore` 및 해당하는 `row` 페이로드(`rowIndex`, `status`, `inputData`, `results`, `errors`)와 함께 조회합니다.

**중요**: 이 엔드포인트는 원시 `text/html` 문서가 **아니라** `Content-Type: application/json`으로 응답하며 `data.html` 안에 HTML 문자열을 반환합니다.

#### 오류 코드

| 상태 | 오류 코드 / 유형 | 원인 |
| ---- | ---------------- | ---- |
| `401` | `Unauthorized` | JWT가 누락되었거나 유효하지 않음. |
| `403` | `Forbidden` | 공유 x402 실행이 시도됨. 본인의 클라이언트별 JWT를 사용하세요. |
| `404` | `not_found` | 리포트 ID가 존재하지 않거나 다른 클라이언트에 속함. |
| `404` | `template_not_found` | 연결된 템플릿을 찾을 수 없음. |
| `409` | `MissingParameter` | 쿼리 또는 경로 매개변수에서 Joi 검증 실패. |
| `409` | `row_not_found` | 요청한 `rowIndex`가 배치에 존재하지 않음. |
| `409` | `unknown_score_profile` | 전달된 `scoreProfile`이 인식되지 않음. |
| `422` | `UnprocessableEntity` | Mongoose 유효성 검사 오류. |

### 웹훅 및 MCP 연동

- **MCP 대응 도구**: AI 에이전트는 `smart_report_get_html` MCP 도구를 통해 렌더링된 리포트 HTML 및 행 구조를 조회할 수 있습니다. [MCP 및 AI 에이전트](/verifik-ko/smart-reports/mcp-and-ai-agents)를 참조하세요.
- **웹훅**: `htmlUrl` 경로(`/v2/smart-reports/{id}/html`)는 [Smart Report 실행](/verifik-ko/smart-reports/run-a-smart-report), [Smart Report 조회](/verifik-ko/smart-reports/retrieve-a-smart-report) 및 [Smart Report PDF 생성](/verifik-ko/smart-reports/generate-smart-report-pdf) 응답에 포함됩니다. [SmartReports 웹훅](/verifik-ko/resources/smart-reports-webhooks)을 참조하세요.

### 참고 사항

- HTTP 응답이 `application/json`을 사용하므로 웹뷰, iframe 또는 PDF 렌더러에 삽입하기 전에 JSON 페이로드에서 `data.html`을 추출해야 합니다.
- `score=true`를 전달하면 `data.verificationScore`가 포함됩니다.
- 해당 컨텍스트에 연결된 배치 행 객체가 없는 경우 `data.row`는 `null`입니다.

### 관련 문서

- [SmartReports 개요](/verifik-ko/smart-reports)
- [헤드리스 API 가이드](/verifik-ko/smart-reports/headless-api-guide)
- [MCP 및 AI 에이전트](/verifik-ko/smart-reports/mcp-and-ai-agents)
- [SmartReports 웹훅](/verifik-ko/resources/smart-reports-webhooks)
- [Smart Report PDF 생성](/verifik-ko/smart-reports/generate-smart-report-pdf)
- [Smart Report PDF 다운로드](/verifik-ko/smart-reports/download-smart-report-pdf)

일반 텍스트 Markdown 레퍼런스

### Endpoint

```
GET https://api.verifik.co/v2/smart-reports/{id}/html
```

- Path params: `id`
- Query params: `rowIndex`, `preview`, `score`, `scoreProfile`
