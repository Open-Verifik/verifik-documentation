# 문서 검증 업데이트

> PUT /v2/document-validations/{id}로 기존 문서 검증 레코드를 업데이트합니다.
> Canonical docs: https://docs.verifik.co/verifik-ko/resources/update-a-document-validation/

### Endpoint

**PUT** `https://api.verifik.co/v2/document-validations/{id}`

_id로 기존 문서 검증 레코드를 업데이트합니다. 참고: 현재 일반 업데이트는 method_not_set을 반환합니다. 지원되는 상태 전환에는 PUT /v2/document-validations/{id}/validate(이름 검증) 같은 전용 작업 엔드포인트를 사용하세요.

- 이름 검증은 PUT .../validate 참조
- 테넌트 범위

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Path Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `id` | `string` | Yes | — | 문서 검증의 고유 ObjectId입니다. Example: `document_validation_123456789`. |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `status` | `string` | No | — | 목표 검증 상태입니다. |
| `documentData` | `object` | No | — | 문서 데이터 페이로드입니다. |
| `riskScore` | `number` | No | — | 위험 평가 점수. |

### Example Path Parameters

```json
{
  "id": "document_validation_123456789"
}
```

### Example Request Body

```json
{
  "status": "ACTIVE"
}
```

### Sample Responses

#### 405 Not Implemented

일반 문서 검증 업데이트는 method_not_set을 반환합니다.

```json
{
  "error": "Method not allowed",
  "message": "method_not_set"
}
```

> **WARNING: 현재 업데이트 동작**
`PUT /v2/document-validations/{id}`에 대한 일반 업데이트는 현재 `method_not_set`을 반환합니다. 대신 전용 작업 엔드포인트를 사용하세요:
- [이름 검증 생성](/verifik-ko/resources/create-a-name-validation)(`PUT /v2/document-validations/{id}/validate`)
- [문서 검증 생성](/verifik-ko/resources/create-a-document-validation)(`POST /v2/document-validations`)

일반 텍스트 Markdown 레퍼런스

### 엔드포인트

```
PUT https://api.verifik.co/v2/document-validations/{id}
```

- 헤더: `Content-Type: application/json`, `Authorization: Bearer <token>`
- 경로 매개변수: `id`(필수). 참고: `method_not_set`을 반환합니다. 이름 검증에는 `PUT /v2/document-validations/{id}/validate`를 사용하세요.
