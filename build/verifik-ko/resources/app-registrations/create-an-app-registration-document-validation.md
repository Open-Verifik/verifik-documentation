# 앱 등록용 문서 검증 생성

> 앱 등록에 대한 문서 검증을 생성해 신분증을 확인합니다
> Canonical docs: https://docs.verifik.co/verifik-ko/resources/app-registrations/create-an-app-registration-document-validation/

### Endpoint

**POST** `https://api.verifik.co/v2/document-validations/app-registration`

문서 검증은 앱 등록 과정에서 신분증을 처리하고 검증하는 Verifik 시스템 내 인스턴스입니다. 이 절차는 사용자 문서의 진위를 보장하고 다양한 분석 방법으로 안전하게 확인합니다.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `image` | `string` | No | — | 스캔하고 분석할 문서의 base64 인코딩 이미지. image 또는 backImage 중 하나는 필수입니다 Example: `base64_encoded_document_image`. |
| `backImage` | `string` | No | — | 스캔하고 분석할 문서 뒷면의 base64 인코딩 이미지. image 또는 backImage 중 하나는 필수입니다 Example: `base64_encoded_back_image`. |
| `force` | `boolean` | No | `s` | 이전 시도의 값을 덮어쓰려면 force를 사용하세요. true로 설정하면 앱 등록에 문서 검증이 이미 있더라도 새로 생성할 수 있습니다. 기본값은 false입니다 |

### Example Request Body

```json
{
  "image": "base64_encoded_document_image",
  "backImage": "base64_encoded_back_image",
  "force": true
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "documentValidation": {
      "_id": "507f1f77bcf86cd799439011",
      "appRegistration": "507f1f77bcf86cd799439012",
      "client": "507f1f77bcf86cd799439013",
      "project": "507f1f77bcf86cd799439014",
      "projectFlow": "507f1f77bcf86cd799439015",
      "documentType": "Passport",
      "documentCategory": "ID",
      "status": "ASSESSING",
      "validationMethod": "OCR",
      "inputMethod": "FILE_UPLOAD",
      "imageValidated": false,
      "namesMatch": false,
      "fullNameMatchPercentage": 0,
      "firstNameMatchPercentage": 0,
      "lastNameMatchPercentage": 0,
      "type": "validation",
      "createdAt": "2025-01-01T00:00:00.000Z",
      "updatedAt": "2025-01-01T00:00:00.000Z"
    }
  }
}
```

#### 422

```json
{
  "code": "MissingParameter",
  "message": "missing image"
}
```

#### 422 (Missing Image or BackImage)

```json
{
  "code": "MissingParameter",
  "message": "Either image or backImage must be provided"
}
```

#### 409 (Already Exists)

```json
{
  "code": "already_exists",
  "message": "409:already_exists"
}
```

#### 409 (Document Liveness Failed)

```json
{
  "code": "document_liveness_failed",
  "message": "409:document_liveness_failed",
  "data": {
    "documentLiveness": {
      "_id": "69001b0d3440483cbaae2d68",
      "isLive": false,
      "aggregatedScore": 0.142,
      "screenReplayScore": 0.142
    }
  }
}
```

> **WARNING**
`App Registration Document Validations`를 생성할 때 사용할 JWT 토큰은 `App Registration` 생성 시 제공됩니다. 이 요청을 인증하려면 [앱 등록](/verifik-ko/resources/app-registrations/create-an-app-registration)을 생성할 때 반환된 토큰을 사용해야 합니다.

### 참고

- **앱 등록 필요**: 이 엔드포인트에는 활성 앱 등록 세션이 필요합니다. 앱 등록 생성 시 반환된 토큰을 사용해야 합니다.
- **최소 한 개의 이미지 필수**: 요청에 `image` 또는 `backImage`(또는 둘 다)를 제공해야 합니다.
- **문서 처리**: OCR(광학 문자 인식)로 문서를 처리하여 정보를 추출하고 검증합니다.
- **상태 값**: 문서 검증 상태는 `ASSESSING`, `VALIDATED`, `FAILED`이거나 검증 과정에 따라 다른 값일 수 있습니다.
- **크레딧 차감**: 이 엔드포인트는 SmartEnroll 요금제에서 크레딧을 자동으로 차감합니다.
- **SmartEnroll 2단계 문서 라이브니스**: `projectFlow.documents.documentLiveness.enabled`가 `true`이면 Verifik은 OCR과 등록부 조회 전에 제출된 신분증 이미지에 문서 라이브니스를 자동으로 실행합니다.
  - 스푸핑이 감지되면(`isLive: false`) Verifik은 HTTP `409 document_liveness_failed`를 반환하기 **전에** **`onboarding_document_liveness_failed`** 웹훅(포렌식 요약 포함)을 전송합니다.
  - 통과하면(`isLive: true`) 채워진 **`documentLiveness`** 요약이 `DocumentValidation` 레코드에 첨부되고 `onboarding_document_validation_created` 웹훅에 포함됩니다.
- **force 플래그**: 필요한 경우 `force` 매개변수를 사용하여 기존 문서 검증을 덮어쓰세요.

일반 텍스트 Markdown 레퍼런스

### 엔드포인트

```
POST https://api.verifik.co/v2/document-validations/app-registration
```

- 본문 매개변수: `image`, `backImage`, `force`
