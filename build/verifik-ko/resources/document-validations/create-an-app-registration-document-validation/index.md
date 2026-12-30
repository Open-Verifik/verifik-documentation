# 앱 등록용 문서 검증 생성

> 앱 등록에 대한 문서 검증을 생성해 신분증을 확인합니다
> Canonical docs: https://docs.verifik.co/verifik-ko/resources/document-validations/create-an-app-registration-document-validation/

### Endpoint

**POST** `https://api.verifik.co/v2/document-validations/app-registration`

활성 SmartEnroll 앱 등록 세션에 문서 앞면 및/또는 뒷면 이미지를 제출합니다. OCR 추출을 실행하고, 프로젝트에서 활성화된 경우 콜롬비아 PDF417 바코드 교차 검증을 적용하며, 검증을 등록자에게 연결합니다.

- 앱 등록 JWT 필요
- 콜롬비아 바코드 자동 처리 (프로젝트 플로)

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <app_registration_token>` | Yes |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `image` | `string` | Conditional | — | Base64로 인코딩된 문서 앞면 이미지. `image` 또는 `backImage` 중 하나가 필요합니다. Example: `base64_encoded_document_image`. |
| `backImage` | `string` | Conditional | — | Base64로 인코딩된 문서 뒷면 이미지. `image` 또는 `backImage` 중 하나가 필요합니다. Example: `base64_encoded_back_image`. |
| `force` | `boolean` | No | `false` | 동일한 앱 등록의 이전 문서 검증 시도를 덮어씁니다. Example: `true`. |
| `barcodeReadAttempts` | `integer` | No | — | 프로젝트에서 콜롬비아 바코드 검증이 활성화된 경우의 바코드 판독 재시도 횟수(`1`–`20`, 선택 사항). |

`image` 또는 `backImage` 중 하나 이상을 제공해야 합니다.

### Example Request Body

```json
{
  "image": "base64_encoded_document_image",
  "backImage": "base64_encoded_back_image",
  "force": true
}
```

### Sample Responses

#### 200 OK

문서 검증이 생성되어 앱 등록에 연결되었습니다.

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
      "type": "validation",
      "createdAt": "2025-01-01T00:00:00.000Z",
      "updatedAt": "2025-01-01T00:00:00.000Z"
    }
  }
}
```

#### 409 Already Exists

```json
{
  "code": "already_exists",
  "message": "409:already_exists"
}
```

#### 422 Missing Image

```json
{
  "code": "MissingParameter",
  "message": "Either image or backImage must be provided"
}
```

#### 404 Not Found

```json
{
  "code": "appRegistration_not_found",
  "message": "404:appRegistration_not_found"
}
```

> **WARNING: 앱 등록 토큰 필요**
이 엔드포인트는 [앱 등록](/verifik-ko/resources/app-registrations/create-an-app-registration)을 생성할 때 반환된 JWT `token`으로 인증해야 합니다.

## 콜롬비아 세둘라 바코드 {#colombian-cedula-barcode}

SmartEnroll **프로젝트**(또는 프로젝트 플로)에 **`colombianBarcodeValidation`**이 활성화되어 있으면, 콜롬비아 **CC** 촬영 시 **`backImage`**를 보낼 때 PDF417 바코드를 판독하고 OCR 및 등록 필드와 교차 검증합니다. 결과는 문서 검증 응답에(예: OCR 추출의 **`barcodeValidation`**) [콜롬비아 세둘라 바코드](/verifik-ko/identity-validation/colombia/colombian-cedula-barcode)와 동일한 판정으로 표시됩니다: `confirmed`, `mismatch`, `unreadable`.

이 엔드포인트에는 별도 플래그를 보내지 않습니다. 바코드 단계의 실행 여부는 프로젝트 설정이 결정합니다. 호스팅 등록 외에 API를 직접 사용하려면 `POST /v2/co/cedula/barcode`를 사용하거나 [Scan Agent](/verifik-ko/ocr-engines/scan-agent)에서 **`colombianBarcodeValidation`**을 활성화하세요.

## 참고

- **이미지 1개 이상 필요**: `image`나 `backImage` 중 하나 또는 둘 다 제공해야 합니다.
- **크레딧 차감**: SmartEnroll 요금제에서 크레딧이 자동으로 차감됩니다.
- **force 플래그**: 동일한 앱 등록의 기존 문서 검증 시도를 교체하려면 `force: true`로 설정하세요.

일반 텍스트 Markdown 레퍼런스

### 엔드포인트

```
POST https://api.verifik.co/v2/document-validations/app-registration
```

- 헤더: `Content-Type: application/json`, `Authorization: Bearer <app_registration_token>`
- 본문 매개변수: `image`(조건부), `backImage`(조건부), `force`(boolean), `barcodeReadAttempts`(1–20).
