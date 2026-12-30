# 이름 검증 생성

> 문서에서 추출한 이름을 정부 공식 기록과 비교하여 이름을 검증합니다
> Canonical docs: https://docs.verifik.co/verifik-ko/resources/create-a-name-validation/

### Endpoint

**PUT** `https://api.verifik.co/v2/document-validations/{id}/validate`

문서 검증에서 추출한 이름을 정부 공식 등록 기록(콜롬비아 CC/DRCC, 파나마 CCPA, 칠레 CL)과 비교하고 필드별 일치 신뢰도 점수를 반환합니다.

- 정부 공식 기록 교차 확인
- signUpForm 및 document 완료 필요

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Path Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `id` | `string` | Yes | — | 교차 확인할 문서 검증 레코드의 고유 ObjectId입니다. Example: `document_validation_123456789`. |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `force` | `boolean` | No | `false` | 이미 검증되었더라도 강제로 다시 검증합니다. Example: `false`. |

### Example Path Parameters

```json
{
  "id": "document_validation_123456789"
}
```

### Example Query

```json
{
  "force": "false"
}
```

### Sample Responses

#### 200 OK

공식 이름 비교 결과와 신뢰도 점수입니다.

```json
{
  "success": true,
  "data": {
    "_id": "document_validation_123456789",
    "status": "ACTIVE",
    "nameValidation": {
      "firstName": {
        "provided": "John",
        "official": "John",
        "match": true,
        "confidence": 0.95
      },
      "lastName": {
        "provided": "Doe",
        "official": "Doe",
        "match": true,
        "confidence": 0.95
      },
      "overallMatch": true,
      "validationDate": "2024-01-15T10:32:00Z"
    },
    "updatedAt": "2024-01-15T10:32:00Z"
  },
  "signature": {
    "dateTime": "April 11, 2023 12:25 PM",
    "message": "Certified by Verifik.co"
  }
}
```

#### 400 Unsupported Type

```json
{
  "error": "Name validation not supported for this document type",
  "message": "UNSUPPORTED_DOCUMENT_TYPE"
}
```

#### 409 Prerequisites

```json
{
  "error": "Prerequisites not met",
  "message": "MISSING_PREREQUISITES"
}
```

## 지원 지역 및 문서 유형

| 지역       | 문서 유형 | 설명                  |
| ------------ | ------------- | ---------------------------- |
| **파나마**   | `CCPA`        | 파나마 국가 신분증      |
| **콜롬비아** | `CC`          | 콜롬비아 국가 신분증   |
| **콜롬비아** | `DRCC`        | 콜롬비아 운전면허증   |
| **칠레**    | `CL`          | 칠레 국가 신분증     |

> **WARNING: 사전 요구 사항 및 과금**
이름 검증을 실행하려면 사용자가 `signUpForm` 단계와 `document` 단계를 모두 완료해야 합니다. 이름 검증에는 SmartEnroll 요금제에 따라 검증 건당 요금이 부과됩니다.

일반 텍스트 Markdown 레퍼런스

### 엔드포인트

```
PUT https://api.verifik.co/v2/document-validations/{id}/validate
```

- 헤더: `Content-Type: application/json`, `Authorization: Bearer <token>`
- 경로 매개변수: `id`(필수). 선택적 쿼리: `force`(불리언).
