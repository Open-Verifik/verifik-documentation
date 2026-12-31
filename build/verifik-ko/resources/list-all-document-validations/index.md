# 모든 문서 검증 목록 조회

> 모든 문서 검증 목록을 조회합니다. 필터링과 페이지 나누기를 선택적으로 사용할 수 있습니다
> Canonical docs: https://docs.verifik.co/verifik-ko/resources/list-all-document-validations/

### Endpoint

**GET** `https://api.verifik.co/v2/document-validations`

인증된 클라이언트가 소유한 문서 검증을 페이지로 나누어 필터링 가능한 목록으로 조회합니다. status, documentType, validationMethod, type, inputMethod로 필터링하고 관련 엔터티를 populate할 수 있습니다.

- 무료 읽기 호출(0 크레딧)
- 페이지 매김 및 필터링 지원

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `page` | `number` | No | `1` | 페이지 번호입니다(`1`부터 시작). |
| `perPage` | `number` | No | `25` | 페이지당 항목 수입니다. Example: `10`. |
| `populates[]` | `string[]` | No | — | 확장할 관련 엔터티입니다. Values: `appRegistration`, `projectFlow`. |
| `where_status` | `string` | No | — | 검증 상태로 필터링합니다. Values: `ASSESSING`, `ACTIVE`, `FAILED`, `NEEDS_MANUAL_VERIFICATION`, `NOT_FOUND`, `EXPIRED`, `ACTIVE_BUT_UNVERIFIED`. Example: `ACTIVE`. |
| `where_documentType` | `string` | No | — | 문서 유형으로 필터링합니다(예: `CC`, `driver_license`, `passport`). |
| `where_validationMethod` | `string` | No | — | 추출/검증 방식으로 필터링합니다. Values: `MANUAL`, `OCR`, `SCAN_PROMPT`, `SCAN_STUDIO`, `SCAN_AGENT`. Example: `OCR`. |
| `where_type` | `string` | No | — | 워크플로 유형으로 필터링합니다. Values: `validation`, `login`, `signup`, `ocr`, `demo`. |
| `where_inputMethod` | `string` | No | — | 촬영 입력 방식으로 필터링합니다. Values: `CAMERA`, `FILE_UPLOAD`, `NOT_SET`. |

### Example Query

```json
{
  "page": 1,
  "perPage": 10,
  "where_status": "ACTIVE",
  "where_documentType": "driver_license",
  "where_validationMethod": "OCR"
}
```

### Sample Responses

#### 200 OK

페이지로 나뉜 문서 검증 레코드 목록입니다.

```json
{
  "data": [
    {
      "_id": "document_validation_123456789",
      "documentType": "driver_license",
      "status": "ACTIVE",
      "validationMethod": "OCR",
      "country": "US",
      "documentData": {
        "firstName": "John",
        "lastName": "Doe",
        "documentNumber": "123456789"
      },
      "createdAt": "2024-01-15T10:30:00Z"
    }
  ],
  "total": 1,
  "limit": 10,
  "page": 1,
  "pages": 1
}
```

#### 400 Invalid Params

```json
{
  "error": "Invalid query parameters",
  "message": "INVALID_PARAMETERS"
}
```

일반 텍스트 Markdown 레퍼런스

### 엔드포인트

```
GET https://api.verifik.co/v2/document-validations
```

- 헤더: `Content-Type: application/json`, `Authorization: Bearer <token>`
- 쿼리 매개변수: `page`, `perPage`, `populates[]`, `where_status`, `where_documentType`, `where_validationMethod`, `where_type`, `where_inputMethod`.
