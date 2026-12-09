# 템플릿 샘플 다운로드

> 샘플 데이터 또는 사용자 지정 HTML을 사용하여 Smart Report 템플릿을 다운로드 가능한 바이너리 PDF 파일로 렌더링합니다
> Canonical docs: https://docs.verifik.co/verifik-ko/smart-reports/download-template-sample/

### Endpoint

**POST** `https://api.verifik.co/v2/smart-report-templates/{id}/download-sample`

Smart-Agent 프록시(https://ai.verifik.co)도 동일한 /v2/... 경로를 노출하며, 본인 계정의 Authorization: Bearer  헤더가 필요합니다.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer ` | Yes |

### Path Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `id` | `string` | Yes | — | Smart Report 템플릿 ObjectId. |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `sampleData` | `string` | No | — | 샘플 페이로드(inputData, results, batchName, rowIndex). 생략 시 template.sampleData를 사용합니다. |
| `printHtml` | `string` | No | — | PDF로 직접 렌더링할 선택적 사전 렌더링 HTML 문자열. |

### Example Path Parameters

```json
{
  "id": "id_123456"
}
```

### Example Request Body

```json
{
  "sampleData": {
    "batchName": "Driver Onboarding Sample",
    "rowIndex": 0,
    "inputData": {
      "documentType": "CC",
      "documentNumber": "1020304050"
    },
    "results": {
      "identity": {
        "fullName": "Mateo Rojas",
        "status": "active"
      }
    }
  }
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

#### 404

```json
{
  "message": "Template not found",
  "code": "template_not_found"
}
```

#### 409

```json
{
  "message": "\"sampleData\" must be an object",
  "code": "MissingParameter"
}
```

저장된 Smart Report 템플릿(`{id}`)을 바이너리 PDF 파일로 렌더링하여 HTTP 응답(`Content-Type: application/pdf`)으로 직접 스트리밍합니다. 요청 본문에 `sampleData`를 제공하거나, 생략하여 템플릿에 저장된 `sampleData`를 기본값으로 사용하거나, 사전 렌더링된 `printHtml`을 전달할 수 있습니다.

헤드리스 파이프라인 및 CI 검증 스위트에서는 [템플릿 HTML 미리보기](/verifik-ko/smart-reports/preview-template-html)로 반복 점검한 뒤, 템플릿을 프로덕션 `SmartBatch` 실행으로 승격하기 전에 이 엔드포인트를 사용하여 디스크에서 실제 Chromium 또는 PDFKit 페이지 분할, 사용자 지정 글꼴, 워터마크, 머리글/바닥글 및 페이지 여백을 검사하세요. 최대 `64MB`의 JSON 요청 본문을 지원합니다.

### 참고

- 이 엔드포인트의 `200` 응답에서는 `res.json()`을 호출하지 마세요. 응답을 바이너리 버퍼(`arraybuffer` / `bytes` / `io.Copy`)로 읽어 디스크나 오브젝트 스토리지에 저장하세요.
- `sampleData`와 `printHtml`을 모두 생략하면(예: `{}` 전송) 엔드포인트는 템플릿 자체에 저장된 `sampleData`를 사용합니다.
- 전체 PDF 생성 없이 레이아웃을 빠르게 반복 확인하려면 [템플릿 HTML 미리보기](/verifik-ko/smart-reports/preview-template-html)를 사용하세요.

### 관련

- [Smart Reports 개요](/verifik-ko/smart-reports)
- [Headless API 가이드](/verifik-ko/smart-reports/headless-api-guide)
- [MCP 및 AI 에이전트](/verifik-ko/smart-reports/mcp-and-ai-agents)
- [Smart Reports 웹훅](/verifik-ko/resources/smart-reports-webhooks)
- [템플릿 샘플 전송](/verifik-ko/smart-reports/send-template-sample)
- [템플릿 HTML 미리보기](/verifik-ko/smart-reports/preview-template-html)
- [보고서 템플릿 조회](/verifik-ko/smart-reports/retrieve-a-report-template)

일반 텍스트 Markdown 레퍼런스

### Endpoint

```
POST https://api.verifik.co/v2/smart-report-templates/{id}/download-sample
```

- Path params: `id`
- Body params: `sampleData`, `printHtml`
