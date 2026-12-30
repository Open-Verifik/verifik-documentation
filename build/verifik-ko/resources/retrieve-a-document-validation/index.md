# 문서 검증 조회

> 고유 식별자로 특정 문서 검증 레코드를 조회합니다
> Canonical docs: https://docs.verifik.co/verifik-ko/resources/retrieve-a-document-validation/

### Endpoint

**GET** `https://api.verifik.co/v2/document-validations/{id}`

고유 ObjectId로 단일 문서 검증 레코드를 조회합니다. OCR 추출 결과, 사전 서명 이미지 URL(데이터 보관 정책 적용), 검증 상태와 선택적으로 populate된 관계가 포함됩니다.

- 무료 읽기 호출(0 크레딧)
- populates[] 지원

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Path Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `id` | `string` | Yes | — | 조회할 문서 검증의 고유 ObjectId입니다. Example: `document_validation_123456789`. |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `populates[]` | `string[]` | No | — | 확장할 관련 객체입니다(선택 사항: `appRegistration`, `projectFlow`). Values: `appRegistration`, `projectFlow`. |

### Example Path Parameters

```json
{
  "id": "document_validation_123456789"
}
```

### Example Query

```json
{
  "populates[]": [
    "appRegistration",
    "projectFlow"
  ]
}
```

### Sample Responses

#### 200 OK

OCR 추출 결과와 populate된 관계가 포함된 전체 문서 검증 레코드입니다.

```json
{
  "data": {
    "_id": "document_validation_123456789",
    "age": "25",
    "appRegistration": {
      "_id": "reg_123456789",
      "email": "user@example.com",
      "status": "completed"
    },
    "backUrl": "https://storage.verifik.co/back.jpg?X-Amz-Signature=...",
    "client": "client_123456789",
    "country": "US",
    "documentData": {
      "firstName": "John",
      "lastName": "Doe",
      "documentNumber": "123456789",
      "birthDate": "1999-01-15"
    },
    "documentType": "id",
    "frontUrl": "https://storage.verifik.co/front.jpg?X-Amz-Signature=...",
    "ocrResults": {
      "confidence": 0.95,
      "rawText": "US DRIVER LICENSE..."
    },
    "project": "project_123456789",
    "projectFlow": {
      "_id": "flow_123456789",
      "name": "Example Flow",
      "type": "onboarding"
    },
    "status": "ACTIVE",
    "createdAt": "2024-01-15T10:30:00Z",
    "updatedAt": "2024-01-15T10:32:00Z"
  },
  "signature": {
    "dateTime": "April 11, 2023 12:25 PM",
    "message": "Certified by Verifik.co"
  }
}
```

#### 404 Not Found

```json
{
  "error": "Document validation not found",
  "message": "DOCUMENT_VALIDATION_NOT_FOUND"
}
```

일반 텍스트 Markdown 레퍼런스

### 엔드포인트

```
GET https://api.verifik.co/v2/document-validations/{id}
```

- 헤더: `Content-Type: application/json`, `Authorization: Bearer <token>`
- 경로 매개변수: `id`(필수). 쿼리 매개변수: `populates[]`(`appRegistration`, `projectFlow`).
