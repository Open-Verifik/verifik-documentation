# Scan Prompt

> 법적 문서를 위한 프롬프트 기반 텍스트 추출 OCR API
> Canonical docs: https://docs.verifik.co/verifik-ko/ocr-engines/scan-prompt/

### Endpoint

**POST** `https://api.verifik.co/v2/ocr/scan-prompt`

신분증과 법적 문서를 위한 프롬프트 기반 AI OCR 추출입니다. 문서 유형을 자동으로 감지하고, 시스템 또는 사용자 지정 프롬프트 템플릿을 적용하며, 뒷면 촬영을 지원하고, 콜롬비아 CC와 DRCC 불일치를 분류합니다.

- 사용자 지정 프롬프트 템플릿
- 문서 자동 분류

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `image` | `string` | Yes | — | Base64로 인코딩된(데이터 URI 또는 원시 Base64) 문서 앞면 이미지 또는 HTTPS URL. Example: `data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQ...`. |
| `backImage` | `string` | No | — | 양면 신분증을 위한 선택적 문서 뒷면 이미지. |
| `documentType` | `string` | No | — | AI가 추측 없이 검증하고 추출할 수 있도록 문서 유형(예: `CC`, `DRCC`, `DNI`)을 지정하세요. |
| `template` | `string` | No | — | `POST /v2/ocr/scan-prompt/template`로 생성한 24자리 16진수 Scan Prompt 템플릿 ObjectId(선택 사항). |
| `cropFace` | `boolean` | No | `false` | 문서의 인물 얼굴을 잘라내려면 `true`를 전달하세요. |

### Example Request Body

```json
{
  "image": "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQ...",
  "cropFace": true,
  "documentType": "DNI"
}
```

### Sample Responses

#### 200 OK

추출된 구조화 필드와 검증 메타데이터.

```json
{
  "id": "xjicp",
  "data": {
    "__v": 0,
    "_id": "64d3ed6aed1c7d7ea391e617",
    "url": "https://cdn.verifik.co/ocr/64404b1f9856cc8cebd762e7/1691610471704-image.jpeg",
    "type": "ocr",
    "client": "64404b1f9856cc8cebd762e7",
    "status": "ACTIVE_BUT_UNVERIFIED",
    "deleted": false,
    "createdAt": "2023-08-09T19:47:54.214Z",
    "updatedAt": "2023-08-09T19:47:54.214Z",
    "requires2FA": false,
    "documentType": "CUSTOM",
    "OCRExtraction": {
      "fullName": "Juan Miguel Rodríguez López",
      "lastName": "Rodríguez López",
      "firstName": "Juan Miguel",
      "documentNumber": "01101101 01100001"
    },
    "documentNumber": "01101101 01100001",
    "imageValidated": false,
    "validationMethod": "SCAN_GPT"
  },
  "signature": {
    "message": "Certified by Verifik.co",
    "dateTime": "August 9, 2023 7:47 PM"
  }
}
```

#### 404 Not Found

문서를 추출할 수 없습니다.

```json
{
  "message": "Document not found",
  "code": "DOCUMENT_NOT_FOUND"
}
```

#### 409 MissingParameter

필수 image 매개변수가 누락되었습니다.

```json
{
  "code": "MissingParameter",
  "message": "\"image\" is required"
}
```

## 기능

1. **AI 기반 문서 유형 추출**: 법적 문서의 유형을 자동으로 식별합니다.
2. **정밀한 데이터 추출**: 자체 기술로 관련 정보를 높은 정확도로 추출합니다.
3. **유연한 프롬프트 템플릿**: 미리 설계된 시스템 프롬프트로 바로 효율적인 추출이 가능합니다. 사용자 지정 템플릿을 만들어 로직을 다듬고, 추출 필드를 조정하거나, 데이터 항목을 추가/제거하여 프로세스를 개선할 수도 있습니다.

## 문서 일치 여부

`documentType`이 `CC`(콜롬비아 cédula) 또는 `DRCC`(콜롬비아 운전면허증)이면 `OCRExtraction`에 `documentClassification`이 포함됩니다:

```json
"documentClassification": {
  "requestedDocumentType": "CC",
  "detectedDocumentType": "DRCC",
  "detectedDocumentName": "Licencia de Conducción",
  "isMatch": false,
  "confidence": 1,
  "reason": "El documento es una licencia de conducción del Ministerio de Transporte."
}
```

- `detectedDocumentType` is `CC`, `DRCC`, or `UNKNOWN`.
- `isMatch`는 사진이 요청한 문서일 때만 true입니다.
- 운전면허증을 `CC`로 보내도 HTTP 200이 반환되며 `documentType`은 `CC`로 유지됩니다. 이때 `isMatch`는 false입니다. 앱에서 해당 사진을 거부하세요.
- 반대로 cédula를 `DRCC`로 보낸 경우도 마찬가지입니다.
- 여권, 차량 등록 카드(`TLCC`) 또는 실행할 수 없었던 분류는 `UNKNOWN`이며 `isMatch`는 false입니다.

같은 스캔을 [Smart-Agent의 SmartScan](https://ai.verifik.co/smart-enroll/smart-scan)에서 SmartCheck로 이어갈 수 있습니다. 사진을 판독한 뒤, OCR이 추출한 번호로 콜롬비아 cédula 조회처럼 해당 문서 유형에 설정된 확인을 실행할 수 있습니다.

## 참고

- `image` 매개변수에는 Base64 인코딩 이미지 또는 직접 URL을 사용하세요.
- `cropFace` 매개변수는 문서 내용에 집중하여 정확도를 높이는 데 도움이 됩니다.
- 문서 유형을 알고 있다면 `documentType`을 지정해야 더 나은 결과를 얻을 수 있습니다.

일반 텍스트 Markdown 레퍼런스

### 엔드포인트

```
POST https://api.verifik.co/v2/ocr/scan-prompt
```

- 헤더: `Content-Type: application/json`, `Authorization: Bearer <token>`
- 필수 본문: `image`. 선택: `backImage`, `documentType`, `template`, `cropFace`.
