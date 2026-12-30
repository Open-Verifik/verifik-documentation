# 문서 라이브니스 검증 생성

> POST /v2/document-liveness로 실시간 문서 제시 공격 감지(화면 재촬영, 인쇄 사본, 사진 교체, 디지털 조작)와 선택적 AI 포렌식 분석을 실행합니다.
> Canonical docs: https://docs.verifik.co/verifik-ko/resources/create-a-document-liveness/

### Endpoint

**POST** `https://api.verifik.co/v2/document-liveness`

단일 신분증 이미지를 화면 재촬영, 인쇄 사본, 사진 교체, 디지털 조작 파이프라인의 원하는 조합으로 평가합니다. 각각 독립적인 SOFT / REGULAR / HARD 임계값을 적용하며, 구조화된 AI forensicAnalysis 보고서를 선택할 수 있습니다.

- 출처에 연결할 수 없으면 크레딧 반환
- 포렌식 보고서: 별도 요금 없음
- 파이프라인 4개 모두 사용 시 문서당 $0.24(정가) → 엔터프라이즈 $0.04

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `image` | `string` | Yes | — | Document photo as raw Base64, `data:image/...;base64,...` data URI, or allowlisted Verifik HTTPS URL (`cdn.verifik.co`, `storage.verifik.co`, Verifik Spaces). Max **8 MB** (`JPEG`, `PNG`, `WebP`, `HEIC`). Example: `<base64-or-allowlisted-https-url>`. |
| `validateScreenReplay` | `boolean` | Conditional | `false` | 화면, 모니터, 태블릿, 스마트폰을 촬영한 사진을 감지합니다. |
| `validatePrintedCopy` | `boolean` | Conditional | `false` | 복사본과 인쇄 복제물을 감지합니다. |
| `validatePortraitSubstitution` | `boolean` | Conditional | `false` | 물리적으로 붙이거나 디지털로 교체한 사진을 감지합니다. |
| `validateDigitalManipulation` | `boolean` | Conditional | `false` | 편집된 텍스트 필드, 복제된 배경, 합성 템플릿을 감지합니다. |
| `screenReplayCalibration` | `string` | No | `REGULAR` | Threshold for Screen Replay (`SOFT >= 0.35`, `REGULAR >= 0.50`, `HARD >= 0.70`). Legacy alias `sreenReplayCalibration` is also accepted. Values: `SOFT`, `REGULAR`, `HARD`. |
| `printedCopyCalibration` | `string` | No | `REGULAR` | 인쇄 사본 임계값입니다(`0.35` / `0.50` / `0.70`). Values: `SOFT`, `REGULAR`, `HARD`. |
| `portraitSubstitutionCalibration` | `string` | No | `REGULAR` | 사진 교체 임계값입니다(`0.35` / `0.50` / `0.70`). Values: `SOFT`, `REGULAR`, `HARD`. |
| `digitalManipulationCalibration` | `string` | No | `REGULAR` | 디지털 조작 임계값입니다(`0.35` / `0.50` / `0.70`). Values: `SOFT`, `REGULAR`, `HARD`. |
| `ignoreDocumentCroppedValidation` | `boolean` | No | `false` | 참고용 `DOCUMENT_CROPPED` 경고를 숨깁니다. |
| `ignoreColourLessValidation` | `boolean` | No | `false` | 참고용 `COLORLESS_DOCUMENT` 경고를 숨깁니다. |
| `includeForensicReport` | `boolean` | No | `false` | Include a structured `forensicAnalysis` report (`summary`, `suspiciousRegions`, `visualIndicators`, `recommendation`) at no extra fee. Increases typical latency from `~1s` to `~6s`. |
| `saveImage` | `boolean` | No | `false` | Persist the submitted image in private storage (uploaded only on success, governed by Data Retention policy). |
| `documentValidationId` | `string` | No | — | 이 라이브니스 검사를 연결할 24자리 16진수 `DocumentValidation` ID입니다(선택 사항, 해당 테넌트 소유여야 함). |

네 개의 `validate*` 매개변수 중 최소 하나는 `true`여야 하며, 그렇지 않으면 API가 `409 Conflict`를 반환합니다.

### Example Request Body

```json
{
  "image": "<base64-or-allowlisted-https-url>",
  "validateScreenReplay": true,
  "validatePrintedCopy": true,
  "validatePortraitSubstitution": true,
  "validateDigitalManipulation": true,
  "screenReplayCalibration": "REGULAR",
  "printedCopyCalibration": "REGULAR",
  "portraitSubstitutionCalibration": "HARD",
  "digitalManipulationCalibration": "HARD",
  "includeForensicReport": true,
  "saveImage": false
}
```

### Sample Responses

#### 200 OK (Live)

4개 파이프라인을 모두 통과한 실제 신분증과 AI 포렌식 분석.

```json
{
  "id": "DL9X2",
  "data": {
    "_id": "69001b0d3440483cbaae2d68",
    "client": "68f18d25aafc7dbd2a0bd416",
    "imageSaved": false,
    "imageUrl": null,
    "validateScreenReplay": true,
    "validatePrintedCopy": true,
    "validatePortraitSubstitution": true,
    "validateDigitalManipulation": true,
    "sreenReplayCalibration": "REGULAR",
    "printedCopyCalibration": "REGULAR",
    "portraitSubstitutionCalibration": "HARD",
    "digitalManipulationCalibration": "HARD",
    "screenReplayProbability": 0.9412,
    "printedCopyProbability": 0.7764,
    "portraitSubstitutionProbability": 0.9688,
    "digitalManipulationProbability": 0.9521,
    "isLive": true,
    "aggregatedScore": 0.7764,
    "aggregateWarnings": [],
    "chargesCount": 4,
    "decisionConfidence": {
      "screenReplay": 0.9412,
      "printedCopy": 0.8841,
      "portraitSubstitution": 0.9688,
      "digitalManipulation": 0.9521,
      "overall": 0.8841
    },
    "forensicAnalysis": {
      "summary": "Document exhibits natural physical card texture, consistent field typography, and an intact portrait region with no signs of screen replay or digital tampering.",
      "suspiciousRegions": [],
      "visualIndicators": [
        "Natural surface specular response",
        "Uniform typography and baseline alignment"
      ],
      "recommendation": "APPROVE"
    }
  },
  "signature": {
    "dateTime": "December 8, 2026 5:30 PM",
    "message": "Certified by Verifik.co"
  }
}
```

#### 200 OK (Spoof)

화면 재촬영 제시 공격이 감지되었으며 의심 영역이 강조 표시됨.

```json
{
  "id": "DL9X3",
  "data": {
    "_id": "69001b0d3440483cbaae2d69",
    "client": "68f18d25aafc7dbd2a0bd416",
    "imageSaved": false,
    "imageUrl": null,
    "validateScreenReplay": true,
    "validatePrintedCopy": true,
    "validatePortraitSubstitution": true,
    "validateDigitalManipulation": true,
    "screenReplayProbability": 0.085,
    "printedCopyProbability": 0.842,
    "portraitSubstitutionProbability": 0.911,
    "digitalManipulationProbability": 0.887,
    "isLive": false,
    "aggregatedScore": 0.085,
    "aggregateWarnings": [],
    "chargesCount": 4,
    "decisionConfidence": {
      "screenReplay": 0.962,
      "printedCopy": 0.891,
      "portraitSubstitution": 0.914,
      "digitalManipulation": 0.889,
      "overall": 0.889
    },
    "forensicAnalysis": {
      "summary": "Visible RGB moire interference and dark display bezel along the upper border indicate a photograph of an electronic screen rather than a physical ID card.",
      "suspiciousRegions": [
        {
          "region": "Upper border",
          "finding": "Visible LCD bezel and backlit glow",
          "severity": "HIGH"
        },
        {
          "region": "Card background",
          "finding": "Repeating diagonal subpixel moire grid",
          "severity": "HIGH"
        }
      ],
      "visualIndicators": [
        "LCD subpixel moire grid",
        "Monitor bezel visible at top edge"
      ],
      "recommendation": "REJECT"
    }
  },
  "signature": {
    "dateTime": "December 8, 2026 5:31 PM",
    "message": "Certified by Verifik.co"
  }
}
```

#### 413 / 409 / 400

검증 또는 페이로드 크기 오류(청구되지 않음).

```json
{
  "code": "PayloadTooLarge",
  "message": "IMAGE_TOO_LARGE"
}
```

#### 503 Unavailable

일시적인 업스트림 사용 불가 또는 25초 제한 시간 초과(청구되지 않음).

```json
{
  "code": "ServiceUnavailable",
  "message": "document_liveness_unavailable"
}
```

## 요금 및 안정성

- **청구**: 네 가지 파이프라인을 모두 포함한 문서당 단일 가격입니다(정가 `$0.24`, SmartEnterprise에서는 `$0.04`까지 인하). 활성화한 파이프라인마다 그 4분의 1이 부과됩니다. `includeForensicReport: true`에는 별도 요금이 없습니다. [가격 및 안정성](/verifik-ko/resources/document-liveness/capture-pricing-and-reliability)을 참조하세요.
- **검사를 실행할 수 없는 경우 크레딧 반환**: Verifik이 주 출처를 조회할 수 없는 경우(검증 오류 `4xx`, `503` 또는 25초 시간 초과) 크레딧이 반환되므로 해당 호출의 비용은 `$0`입니다. 출처에 검사를 요청한 후에는 크레딧이 차감됩니다.

## 오류 참조

| HTTP 상태 | `code` | 일반적인 `message` | 의미 및 조치 | 과금 여부 |
| :--- | :--- | :--- | :--- | :--- |
| `400` | `BadRequest` | `INVALID_IMAGE_FORMAT` / `invalid_image_url` / `image_fetch_failed` | 지원되지 않는 이미지 바이트, 허용 목록에 없는 URL 또는 URL 가져오기가 10초 제한을 초과함. | No |
| `401` | `Unauthorized` | `Authentication required` | Bearer 토큰이 없거나 유효하지 않습니다. | No |
| `403` | `Forbidden` | `forbidden` | 토큰 또는 직원에게 문서 라이브니스 권한이 없습니다. | No |
| `409` | `Conflict` | `At least one validation must be selected` / `insufficient_credits` | `validate*` 플래그를 최소 하나 활성화하거나 계정/팀 크레딧을 충전하세요. | No |
| `413` | `PayloadTooLarge` | `IMAGE_TOO_LARGE` | 디코딩된 이미지가 `8 MB` 제한을 초과합니다. 전송하기 전에 크기를 줄이거나 압축하세요. | No |
| `422` | `UnprocessableEntity` | `document_liveness_input_blocked` | 제출된 이미지는 안전/콘텐츠 제한으로 인해 처리할 수 없습니다. | No |
| `503` | `ServiceUnavailable` | `document_liveness_unavailable` | 일시적인 업스트림 오류 또는 25초 제한 시간 초과. 백오프를 적용해 안전하게 재시도할 수 있습니다. | No |

일반 텍스트 Markdown 레퍼런스

### 엔드포인트

```
POST https://api.verifik.co/v2/document-liveness
```

- 헤더: `Content-Type: application/json`, `Authorization: Bearer <token>`
- 필수 본문: `image`(Base64 / 데이터 URI / 허용 목록의 Verifik HTTPS URL, 최대 8 MB)와 `validateScreenReplay`, `validatePrintedCopy`, `validatePortraitSubstitution`, `validateDigitalManipulation` 중 최소 하나.
- 선택적 보정(`SOFT` | `REGULAR` | `HARD`, 기본값 `REGULAR`): `screenReplayCalibration`, `printedCopyCalibration`, `portraitSubstitutionCalibration`, `digitalManipulationCalibration`.
- 선택적 플래그: `ignoreDocumentCroppedValidation`, `ignoreColourLessValidation`, `includeForensicReport`, `saveImage`, `documentValidationId`.
