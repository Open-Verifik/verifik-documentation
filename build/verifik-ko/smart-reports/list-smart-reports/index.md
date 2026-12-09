# Smart Report 목록 조회

> 선택적 필터, 정렬 및 페이지네이션을 사용하여 인증된 클라이언트의 Smart Report 목록을 조회합니다.
> Canonical docs: https://docs.verifik.co/verifik-ko/smart-reports/list-smart-reports/

### Endpoint

**GET** `https://api.verifik.co/v2/smart-reports`

이 엔드포인트는 본인의 클라이언트별 Authorization: Bearer 를 사용하여 Smart-Agent 프록시(https://ai.verifik.co/v2/smart-reports)를 통해서도 호출할 수 있습니다. 공유 x402 실행은 403 Forbidden으로 차단됩니다.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer ` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `smartBatch` | `string` | No | — | 특정 SmartBatch ObjectId에 연결된 리포트로 필터링합니다. |
| `template` | `string` | No | — | 특정 템플릿 ObjectId에 연결된 리포트로 필터링합니다. |
| `status` | `string` | No | — | 허용 값: "draft", "pending", "generating", "generated", "failed", "sent". 향후 호환성을 위해 Joi 검증에서는 허용되지만, 현재 목록 필터링은 smartBatch, template, externalRefId, createdByChannel에 대해 동작합니다. |
| `externalRefId` | `string` | No | — | 외부 상관관계 식별자로 필터링합니다. 최대 200자. Example: `applicant-42`. |
| `createdByChannel` | `string` | No | — | 발생 채널로 필터링합니다: "portal", "api", "mcp", "x402" 또는 "webhook". |
| `page` | `string` | No | — | 조회할 페이지 번호. page를 전달하면 total, limit, page, pages가 포함된 페이지네이션 출력이 활성화됩니다. Example: `1`. |
| `limit` | `string` | No | — | 페이지당 최대 항목 수. page 설정 시 기본값은 20입니다. |
| `sort` | `string` | No | — | 정렬 필드 및 방향. page 설정 시 기본값은 "-updatedAt"입니다. |

### Example Query

```json
{
  "createdByChannel": "api",
  "externalRefId": "applicant-42",
  "page": 1,
  "limit": 20,
  "sort": "-updatedAt"
}
```

### Sample Responses

#### 200 OK (page 포함)

```json
{
  "data": [
    {
      "_id": "6801a2b3c4d5e6f7a8b9c0d1",
      "name": "Background Check - Applicant 42",
      "status": "generated",
      "template": {
        "_id": "6801a2b3c4d5e6f7a8b9c0d2"
      },
      "smartBatch": {
        "_id": "6801a2b3c4d5e6f7a8b9c0d3"
      },
      "client": {
        "_id": "507f1f77bcf86cd799439013"
      },
      "externalRefId": "applicant-42",
      "createdByChannel": "api",
      "rowIndex": 0,
      "createdAt": "2026-11-24T20:00:00.000Z",
      "updatedAt": "2026-11-24T20:00:04.000Z"
    }
  ],
  "total": 1,
  "limit": 20,
  "page": 1,
  "pages": 1
}
```

#### 200 OK (page 미포함)

```json
{
  "data": [
    {
      "_id": "6801a2b3c4d5e6f7a8b9c0d1",
      "name": "Background Check - Applicant 42",
      "status": "generated",
      "template": {
        "_id": "6801a2b3c4d5e6f7a8b9c0d2"
      },
      "smartBatch": {
        "_id": "6801a2b3c4d5e6f7a8b9c0d3"
      },
      "client": {
        "_id": "507f1f77bcf86cd799439013"
      },
      "externalRefId": "applicant-42",
      "createdByChannel": "api",
      "rowIndex": 0,
      "createdAt": "2026-11-24T20:00:00.000Z",
      "updatedAt": "2026-11-24T20:00:04.000Z"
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
  "message": "Shared x402 execution is forbidden on this endpoint",
  "code": "Forbidden"
}
```

#### 409

```json
{
  "message": "\"smartBatch\" must be a valid ObjectId",
  "code": "MissingParameter"
}
```

인증된 클라이언트에 속한 `SmartReport` 레코드 목록을 조회합니다. 결과에는 `template`, `smartBatch` 및 `client`가 채워지며(populate), `smartBatch`, `template`, `externalRefId`, `createdByChannel`로 필터링하고 선택적으로 페이지네이션 및 정렬을 적용할 수 있습니다.

`page`를 전달하면 응답에 페이지네이션 메타데이터(`total`, `limit`, `page`, `pages`)가 포함됩니다. `page`를 생략하면 페이지네이션 메타데이터 없이 `{ data: [...] }` 형태로 일치하는 목록을 반환합니다.

#### 필터링 및 페이지네이션 참고 사항

- **하위/향후 호환 `status` 매개변수**: Joi는 `"draft"`, `"pending"`, `"generating"`, `"generated"`, `"failed"`, `"sent"`에 대해 `status`를 검증하지만, 기본 목록 쿼리는 현재 `smartBatch`, `template`, `externalRefId`, `createdByChannel`을 기준으로 필터링합니다.
- **두 가지 `200` 응답 형식**: 대시보드나 동기화 작업에 `total` 및 `pages`가 필요하면 `page`를 전달하세요. 더 간단한 `{ data: [...] }` 페이로드가 필요하면 `page`를 생략하세요.

### 참고 사항

- `GET /v2/smart-reports`는 반환되는 각 `SmartReport`에 `template`, `smartBatch`, `client`를 채워서(populate) 반환합니다.
- 유효하지 않은 쿼리 매개변수 값은 `409 MissingParameter`로 Joi 검증에 실패합니다.
- 바로 사용할 수 있는 `downloadUrl` 및 `htmlUrl` 필드가 포함된 단일 리포트를 조회하려면 [Smart Report 조회](/verifik-ko/smart-reports/retrieve-a-smart-report)를 사용하세요.
- `SmartBatch`와 `SmartReport` 레코드를 별도로 관리하지 않고 종단 간으로 새 리포트를 실행하려면 [Smart Report 실행](/verifik-ko/smart-reports/run-a-smart-report)을 사용하세요.

### 관련 문서

- [SmartReports 개요](/verifik-ko/smart-reports)
- [헤드리스 API 가이드](/verifik-ko/smart-reports/headless-api-guide)
- [MCP 및 AI 에이전트](/verifik-ko/smart-reports/mcp-and-ai-agents)
- [SmartReports 웹훅](/verifik-ko/resources/smart-reports-webhooks)
- [Smart Report 생성](/verifik-ko/smart-reports/create-a-smart-report)
- [Smart Report 조회](/verifik-ko/smart-reports/retrieve-a-smart-report)

일반 텍스트 Markdown 레퍼런스

### Endpoint

```
GET https://api.verifik.co/v2/smart-reports
```

- Query params: `smartBatch`, `template`, `status`, `externalRefId`, `createdByChannel`, `page`, `limit`, `sort`
