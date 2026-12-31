# Scan Prompt 템플릿 목록

> 사용 가능한 Scan Prompt 템플릿 목록을 조회합니다
> Canonical docs: https://docs.verifik.co/verifik-ko/ocr-engines/scan-prompt/list-of-scan-prompt-templates/

### Endpoint

**GET** `https://api.verifik.co/v2/ocr/scan-prompt/templates`

사용 가능한 Scan Prompt 템플릿 목록을 조회합니다. 클라이언트에게는 자신의 사용자 지정 템플릿과 Verifik 시스템 템플릿이 함께 표시됩니다.

- 무료 읽기 호출(0 크레딧)
- 시스템 및 클라이언트 템플릿

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentType` | `string` | No | — | 문서 유형별 선택 필터(예: `CC`, `DNI`). |

### Example Query

```json
{
  "documentType": "CC"
}
```

### Sample Responses

#### 200 OK

일치하는 시스템 및 클라이언트 템플릿 목록.

```json
{
  "data": [
    {
      "_id": "template_id_123",
      "name": "CC - Escaneo de cédulas de Colombia",
      "description": "Template for scanning Colombian ID cards",
      "documentTypes": [
        "CC"
      ],
      "fields": [
        "firstName",
        "lastName",
        "documentNumber",
        "dateOfBirth"
      ],
      "prompt": "From the provided image of the legal document, extract the fields {{fields}} in {{format}} format.",
      "format": "json",
      "requiresBackSide": true,
      "system": true,
      "active": true,
      "version": 1
    },
    {
      "_id": "template_id_456",
      "name": "Custom CC Template",
      "description": "Custom template for CC documents",
      "documentTypes": [
        "CC"
      ],
      "fields": [
        "firstName",
        "lastName",
        "documentNumber"
      ],
      "prompt": "Extract these fields from the document: {{fields}} in {{format}} format.",
      "format": "json",
      "requiresBackSide": false,
      "system": false,
      "client": "client_id_789",
      "active": true,
      "version": 1
    }
  ]
}
```

#### 401 Unauthorized

Bearer 토큰이 없거나 유효하지 않습니다.

```json
{
  "error": "Unauthorized",
  "message": "UNAUTHORIZED"
}
```

## 기능

- **템플릿 관리**: 사용 가능한 모든 템플릿 조회
- **필터링**: 문서 유형별로 템플릿을 필터링합니다
- **접근 제어**: 최고 관리자는 모든 템플릿을, 클라이언트는 자신의 템플릿과 시스템 템플릿을 볼 수 있습니다
- **시스템 템플릿**: 미리 구성된 시스템 템플릿을 이용할 수 있습니다
- **클라이언트 템플릿**: 클라이언트가 만든 사용자 지정 템플릿을 이용할 수 있습니다

일반 텍스트 Markdown 레퍼런스

### 엔드포인트

```
GET https://api.verifik.co/v2/ocr/scan-prompt/templates
```

- 헤더: `Accept: application/json`, `Authorization: Bearer <token>`
- 선택적 쿼리 매개변수: `documentType`.
