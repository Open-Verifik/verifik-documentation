# Smart Report 삭제

> 인증된 클라이언트에 속한 SmartReport를 삭제하고 삭제된 문서를 반환받습니다.
> Canonical docs: https://docs.verifik.co/verifik-ko/smart-reports/delete-a-smart-report/

### Endpoint

**DELETE** `https://api.verifik.co/v2/smart-reports/{id}`

이 엔드포인트는 본인의 클라이언트별 Authorization: Bearer 를 사용하여 Smart-Agent 프록시(https://ai.verifik.co/v2/smart-reports/{id})를 통해서도 호출할 수 있습니다. 공유 x402 실행은 403 Forbidden으로 차단됩니다.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer ` | Yes |

### Path Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `id` | `string` | Yes | — | 삭제할 SmartReport ObjectId. |

### Example Path Parameters

```json
{
  "id": "id_123456"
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
    "name": "Background Check - Applicant 42",
    "status": "generated",
    "externalRefId": "applicant-42",
    "rowIndex": 0,
    "createdByChannel": "api",
    "createdAt": "2026-11-24T20:00:00.000Z",
    "updatedAt": "2026-11-24T20:00:04.000Z"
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
  "message": "not_found",
  "code": "NotFound"
}
```

#### 409

```json
{
  "message": "\"id\" must be a valid ObjectId",
  "code": "MissingParameter"
}
```

인증된 클라이언트에 속한 `SmartReport` 레코드를 삭제합니다. 성공 시 API는 `{ "data": ... }` 안에 삭제된 `SmartReport` 문서를 반환합니다.

리포트 ID가 없거나 다른 클라이언트에 속한 경우, 이 엔드포인트는 `404 Not Found`(`{ "message": "not_found", "code": "NotFound" }`)를 반환합니다. 리포트를 삭제하면 `SmartReport` 문서만 제거되며 기반이 되는 `SmartBatch` 검증 데이터는 삭제되지 않습니다.

### 참고 사항

- 삭제 후 `GET /v2/smart-reports/{id}` 호출은 `{ "data": null }`을 반환하며, `PUT`, `DELETE`, `/generate`, `/download`, `/html`, `/send-email` 호출은 `404` (`not_found`)를 반환합니다.
- `SmartReport` 삭제는 리포트 전송 또는 생성 웹훅을 발송하지 않습니다. 수명 주기 자동화 세부 정보는 [SmartReports 웹훅](/verifik-ko/resources/smart-reports-webhooks) 및 [MCP 및 AI 에이전트](/verifik-ko/smart-reports/mcp-and-ai-agents)를 참조하세요.

### 관련 문서

- [SmartReports 개요](/verifik-ko/smart-reports)
- [헤드리스 API 가이드](/verifik-ko/smart-reports/headless-api-guide)
- [MCP 및 AI 에이전트](/verifik-ko/smart-reports/mcp-and-ai-agents)
- [SmartReports 웹훅](/verifik-ko/resources/smart-reports-webhooks)
- [Smart Report 목록 조회](/verifik-ko/smart-reports/list-smart-reports)
- [Smart Report 생성](/verifik-ko/smart-reports/create-a-smart-report)

일반 텍스트 Markdown 레퍼런스

### Endpoint

```
DELETE https://api.verifik.co/v2/smart-reports/{id}
```

- Path params: `id`
