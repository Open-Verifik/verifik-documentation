# Scan Prompt 템플릿 업데이트

> 기존 Scan Prompt 템플릿을 업데이트합니다
> Canonical docs: https://docs.verifik.co/verifik-ko/ocr-engines/scan-prompt/update-a-scan-prompt-template/

### Endpoint

**PUT** `https://api.verifik.co/v2/ocr/scan-prompt/template/{id}`

기존 Scan Prompt 템플릿을 업데이트합니다. 클라이언트는 자신의 사용자 지정 템플릿을 업데이트할 수 있으며, 시스템 템플릿은 보호됩니다.

- 클라이언트 소유 템플릿만 가능
- 시스템 템플릿 보호

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Path Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `id` | `string` | Yes | — | 업데이트할 템플릿의 고유 ObjectId. Example: `template_id_123`. |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `name` | `string` | No | — | 템플릿 이름. Example: `Updated CC Template`. |
| `description` | `string` | No | — | 템플릿 설명. Example: `Updated description`. |
| `prompt` | `string` | No | — | 프롬프트 텍스트(최소 `50`자). |
| `documentTypes` | `string[]` | No | — | 이 템플릿을 적용할 문서 유형 배열. |
| `fields` | `string[]` | No | — | 추출할 필드 배열. |
| `format` | `string` | No | — | 출력 형식(예: `json`). |
| `requiresBackSide` | `boolean` | No | — | 템플릿에 뒷면 이미지가 필요한지 여부. |
| `active` | `boolean` | No | — | 템플릿의 활성 여부. |

### Example Path Parameters

```json
{
  "id": "template_id_123"
}
```

### Example Request Body

```json
{
  "name": "Updated CC Template",
  "description": "업데이트된 설명",
  "prompt": "From the provided image, extract the following fields: {{fields}} in {{format}} format.",
  "documentTypes": [
    "CC"
  ],
  "fields": [
    "firstName",
    "lastName",
    "documentNumber"
  ],
  "format": "json",
  "requiresBackSide": false,
  "active": true
}
```

### Sample Responses

#### 200 OK

업데이트된 Scan Prompt 템플릿.

```json
{
  "data": {
    "_id": "template_id_123",
    "name": "Updated CC Template",
    "description": "Updated description",
    "documentTypes": [
      "CC"
    ],
    "fields": [
      "firstName",
      "lastName",
      "documentNumber"
    ],
    "prompt": "From the provided image, extract the following fields: {{fields}} in {{format}} format.",
    "format": "json",
    "requiresBackSide": false,
    "system": false,
    "client": "client_id_789",
    "active": true,
    "version": 1,
    "updatedAt": "2024-01-15T10:30:00Z"
  }
}
```

#### 403 Forbidden

시스템 템플릿을 수정하려고 했습니다.

```json
{
  "code": "FORBIDDEN",
  "message": "Clients cannot update system templates"
}
```

#### 404 Not Found

템플릿 ID를 찾을 수 없습니다.

```json
{
  "code": "NOT_FOUND",
  "message": "Template not found"
}
```

## 기능

- **템플릿 업데이트**: 기존 템플릿 속성 업데이트
- **접근 제어**: 클라이언트는 자신의 템플릿만 업데이트할 수 있습니다
- **시스템 템플릿 보호**: 클라이언트는 시스템 템플릿을 업데이트할 수 없습니다
- **유연한 업데이트**: 필요에 따라 모든 템플릿 속성 업데이트

일반 텍스트 Markdown 레퍼런스

### 엔드포인트

```
PUT https://api.verifik.co/v2/ocr/scan-prompt/template/{id}
```

- 헤더: `Content-Type: application/json`, `Authorization: Bearer <token>`
- 경로 매개변수: `id`(필수). 본문 매개변수: `name`, `description`, `prompt`, `documentTypes`, `fields`, `format`, `requiresBackSide`, `active`.
