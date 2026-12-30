# Scan Prompt 템플릿 생성

> POST /v2/ocr/scan-prompt/template를 통해 사용자 지정 필드, 문서 유형 및 프롬프트 지침이 포함된 OCR 추출 템플릿을 생성합니다.
> Canonical docs: https://docs.verifik.co/verifik-ko/ocr-engines/scan-prompt/create-a-scan-prompt-template/

### Endpoint

**POST** `https://api.verifik.co/v2/ocr/scan-prompt/template`

대상 documentTypes, 추출 필드, 출력 형식, 프롬프트 지침을 정의하는 재사용 가능한 클라이언트 범위의 Scan Prompt 추출 템플릿을 생성합니다.

- 클라이언트 범위 템플릿
- Scan Prompt 및 Scan Agent에서 재사용 가능

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `name` | `string` | Yes | — | OCR 템플릿의 표시 이름. Example: `Custom CC Template`. |
| `code` | `string` | Yes | — | 기계가 읽을 수 있는 템플릿 고유 코드. Example: `custom_cc_v1`. |
| `prompt` | `string` | Yes | — | 프롬프트 지시문(최소 `50`자). Example: `From the provided image of the legal document, extract the fields {{fields}} in {{format}} format.`. |
| `documentTypes` | `string[]` | Yes | — | 이 템플릿을 적용할 문서 유형의 비어 있지 않은 배열(`1`–`100`)(예: `["CC"]`). |
| `fields` | `string[]` | Yes | — | 추출할 구조화 필드 키의 비어 있지 않은 배열(`1`–`100`). |
| `format` | `string` | Yes | — | 원하는 출력 형식(예: `json`). |
| `description` | `string` | No | — | 사람이 읽을 수 있는 템플릿 설명(선택 사항). Example: `Custom template for Colombian ID cards`. |
| `project` | `string` | No | — | 템플릿 범위를 지정할 선택적 Project ObjectId(16진수 24자). |
| `version` | `number` | No | `1` | 템플릿 버전(선택 사항, `0.1`–`9999`). |

### Example Request Body

```json
{
  "name": "Custom CC Template",
  "code": "custom_cc_v1",
  "description": "콜롬비아 신분증용 사용자 지정 템플릿",
  "prompt": "From the provided image of the legal document, extract the fields {{fields}} in {{format}} format.",
  "documentTypes": [
    "CC"
  ],
  "fields": [
    "firstName",
    "lastName",
    "documentNumber",
    "dateOfBirth"
  ],
  "format": "json",
  "version": 1
}
```

### Sample Responses

#### 200 OK

새로 생성된 Scan Prompt 템플릿.

```json
{
  "data": {
    "_id": "67a1b2c3d4e5f6a7b8c9d0e1",
    "name": "Custom CC Template",
    "code": "custom_cc_v1",
    "description": "Custom template for Colombian ID cards",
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
    "system": false,
    "client": "68f18d25aafc7dbd2a0bd416",
    "active": true,
    "version": 1,
    "createdAt": "2026-12-09T12:00:00.000Z"
  }
}
```

#### 409 MissingParameter

프롬프트가 50자보다 짧거나 필수 필드가 누락되었습니다.

```json
{
  "code": "MissingParameter",
  "message": "\"prompt\" length must be at least 50 characters long"
}
```

일반 텍스트 Markdown 참조

### Endpoint

```
POST https://api.verifik.co/v2/ocr/scan-prompt/template
```

- 헤더: `Content-Type: application/json`, `Authorization: Bearer <token>`
- 필수 본문: `name`, `code`, `prompt`(최소 50자), `documentTypes`(1~100개), `fields`(1~100개), `format`.
- 선택적 본문: `description`, `project`, `version`.
