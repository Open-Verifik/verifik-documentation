# 이메일로 Smart Report 전송

> 렌더링된 SmartReport PDF를 하나 이상의 수신자에게 이메일로 전송하고, 필요 시 전체 행 PDF 또는 사전 렌더링된 파일을 첨부하며 전송 웹훅을 발송합니다.
> Canonical docs: https://docs.verifik.co/verifik-ko/smart-reports/send-smart-report-email/

### Endpoint

**POST** `https://api.verifik.co/v2/smart-reports/{id}/send-email`

이 엔드포인트는 최대 64 MB의 JSON 페이로드를 허용합니다. 또한 본인의 클라이언트별 Authorization: Bearer 를 사용하여 Smart-Agent 프록시(https://ai.verifik.co/v2/smart-reports/{id}/send-email)를 통해서도 호출할 수 있습니다. 공유 x402 실행은 403 Forbidden으로 차단됩니다.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer ` | Yes |

### Path Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `id` | `string` | Yes | — | SmartReport ObjectId. |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `recipients` | `string` | Yes | — | 유효한 수신자 이메일 주소 배열(최소 1개). |
| `subject` | `string` | No | — | 사용자 지정 이메일 제목. Example: `Background Verification Report - Applicant 42`. |
| `language` | `string` | No | `es` | 이메일 본문 언어: "en" 또는 "es". 기본값 "es". |
| `rowIndex` | `string` | No | — | sendAll이 활성화되지 않은 경우 렌더링하여 첨부할 0부터 시작하는 행 인덱스. |
| `sendAll` | `string` | No | — | true일 때 최대 50행(MAX_SEND_ALL_ROWS)을 전송하며, 배치에 2개 이상의 행이 있으면 행마다 1개의 PDF를 첨부합니다. |
| `engine` | `string` | No | — | PDF 렌더링 엔진: "pdfkit" 또는 "puppeteer". |
| `printHtml` | `string` | No | — | 변환하여 첨부할 사전 렌더링된 HTML 문자열(최대 64000000자). |
| `pdfBase64` | `string` | No | — | 직접 첨부할 사전 렌더링된 base64 인코딩 PDF 문자열(최대 64000000자). |
| `pdfFiles` | `string` | No | — | 최대 200개의 첨부 파일 객체({ filename, pdfBase64 }) 배열. 각 filename(최대 80자)과 pdfBase64(최대 64000000자)는 필수입니다. |

### Example Path Parameters

```json
{
  "id": "id_123456"
}
```

### Example Request Body

```json
{
  "recipients": [
    "compliance@example.com"
  ],
  "subject": "Background Verification Report - Applicant 42",
  "language": "en",
  "rowIndex": 0,
  "engine": "puppeteer"
}
```

### Sample Responses

#### 200 OK (전송됨)

```json
{
  "success": true,
  "message": "Email sent successfully",
  "recipients": [
    "compliance@example.com"
  ],
  "messageId": "<message-id@example.com>"
}
```

#### 200 OK (전송 실패)

```json
{
  "success": false,
  "message": "Failed to send email",
  "recipients": [
    "compliance@example.com"
  ],
  "messageId": null,
  "error": "SMTP transport rejected recipient"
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
  "message": "not_found",
  "code": "NotFound"
}
```

첨부된 PDF 리포트와 함께 `SmartReport`를 이메일로 전달합니다. Verifik이 단일 행(`rowIndex`) 또는 모든 행(`sendAll: true`, 최대 `50`행)에 대한 PDF를 렌더링하도록 하거나, 사전 렌더링된 `printHtml`, `pdfBase64` 또는 `pdfFiles` 페이로드를 직접 제공할 수 있습니다.

이메일을 전송하면 `SmartReport` 문서에 `emailDelivery`가 기록되며, 성공 시 `smart_batch_report_sent`, 전송 실패 시 `smart_batch_report_delivery_failed` 웹훅이 발송됩니다.

#### 첨부 파일 및 일괄 전달 규칙

- **`sendAll` 상한**: 배치의 모든 행을 전송하는 기능은 최대 `50`행(`MAX_SEND_ALL_ROWS`)까지 지원합니다. 50행을 초과하면 `409 Conflict` (`send_all_limit`)로 실패합니다. 배치에 2개 이상의 행이 있으면 각 행이 별도의 PDF 파일로 첨부됩니다.
- **사전 렌더링된 페이로드**: 연동 시스템에서 이미 사용자 지정 첨부 파일을 렌더링한 경우 `pdfFiles`(최대 `200`개), `pdfBase64` 또는 `printHtml`을 제공하세요. 손상된 PDF 데이터는 `500` (`invalid_pdf`)을 반환하며, 첨부 파일이 0개로 해석되는 요청은 `409 Conflict` (`no_pdf_attachments`)를 반환합니다.
- **전송 결과 응답**: 유효성 검사 및 PDF 준비가 성공한 후 이메일 전송 단계에서 실패하면, 이 엔드포인트는 `"success": false`, `"messageId": null` 및 `"error"` 필드와 함께 HTTP `200 OK`를 반환하며 동시에 `emailDelivery`를 기록하고 `smart_batch_report_delivery_failed`를 발송합니다.

#### 오류 코드

| 상태 | 오류 코드 / 유형 | 원인 |
| ---- | ---------------- | ---- |
| `401` | `Unauthorized` | JWT가 누락되었거나 유효하지 않음. |
| `403` | `Forbidden` | 공유 x402 실행이 시도됨. 본인의 클라이언트별 JWT를 사용하세요. |
| `404` | `not_found` | 리포트 ID가 존재하지 않거나 다른 클라이언트에 속함. |
| `404` | `template_not_found` | 연결된 템플릿을 찾을 수 없음. |
| `409` | `MissingParameter` | Joi 검증 실패(예: `recipients` 누락 또는 유효하지 않음). |
| `409` | `send_all_limit` | `50`행(`MAX_SEND_ALL_ROWS`)을 초과하는 배치에 대해 `sendAll: true`를 요청함. |
| `409` | `no_pdf_attachments` | 요청에 대해 PDF 첨부 파일을 해석하거나 렌더링할 수 없음. |
| `409` | `row_not_found` | 요청한 `rowIndex`가 배치에 존재하지 않음. |
| `422` | `UnprocessableEntity` | Mongoose 유효성 검사 오류. |
| `500` | `invalid_pdf` | 전달된 `pdfBase64` 또는 `pdfFiles` 페이로드가 유효한 PDF가 아님. |

### 웹훅 및 MCP 연동

- **웹훅**: 전송에 성공하면 `smart_batch_report_sent`를, 실패하면 `smart_batch_report_delivery_failed`를 자동으로 발송하며 `SmartReport`에 `emailDelivery`를 기록합니다. [SmartReports 웹훅](/verifik-ko/resources/smart-reports-webhooks)을 참조하세요.
- **MCP 대응 도구**: AI 에이전트는 `smart_report_send_email` MCP 도구를 통해 리포트 이메일을 전송할 수 있습니다. [MCP 및 AI 에이전트](/verifik-ko/smart-reports/mcp-and-ai-agents)를 참조하세요.

### 참고 사항

- 이메일 전송 오류는 200이 아닌 상태 코드 대신 `success: false`, `messageId: null`, `error`와 함께 `200 OK`를 반환하므로 항상 응답 본문의 `success`를 확인하세요.
- 단일 호출로 검증 단계 실행, PDF 생성, 이메일 전송을 한 번에 처리하려면 [Smart Report 실행](/verifik-ko/smart-reports/run-a-smart-report)을 사용하세요.

### 관련 문서

- [SmartReports 개요](/verifik-ko/smart-reports)
- [헤드리스 API 가이드](/verifik-ko/smart-reports/headless-api-guide)
- [MCP 및 AI 에이전트](/verifik-ko/smart-reports/mcp-and-ai-agents)
- [SmartReports 웹훅](/verifik-ko/resources/smart-reports-webhooks)
- [Smart Report PDF 생성](/verifik-ko/smart-reports/generate-smart-report-pdf)
- [Smart Report 실행](/verifik-ko/smart-reports/run-a-smart-report)

일반 텍스트 Markdown 레퍼런스

### Endpoint

```
POST https://api.verifik.co/v2/smart-reports/{id}/send-email
```

- Path params: `id`
- Body params: `recipients`, `subject`, `language`, `rowIndex`, `sendAll`, `engine`, `printHtml`, `pdfBase64`, `pdfFiles`
