# Document Liveness 객체

> Verifik 문서 라이브니스 API가 반환하는 Document Liveness 객체의 필드별 전체 스키마입니다.
> Canonical docs: https://docs.verifik.co/verifik-ko/resources/the-document-liveness-object/

Document Liveness 객체는 [`POST /v2/document-liveness`](/verifik-ko/resources/create-a-document-liveness)로 신분증 이미지에 대해 수행한 진위 및 위변조 검증의 전체 결과를 나타냅니다. 파이프라인별 라이브니스 점수와 보정된 확률(`1` = 진본 실물 문서, `0` = 제시 공격 또는 위변조), 보정 임계값, 이미지 품질 권고 경고, 전체 `isLive` 판정, `decisionConfidence`, `chargesCount`, 선택적 AI `forensicAnalysis` 보고서가 포함됩니다.

## 속성

### 식별자 및 저장

| 필드 | 유형 | 설명 |
| :--- | :--- | :--- |
| `_id` | `string` | 문서 라이브니스 레코드의 고유한 24자리 MongoDB ObjectId입니다. |
| `client` | `string \| object` | 소유 클라이언트 ID입니다(`populates[]=client`로 요청하면 populate된 클라이언트 객체). |
| `appRegistration` | `string \| object` | 연결된 SmartEnroll `AppRegistration`에 대한 선택적 참조입니다. |
| `documentValidation` | `string` | 연결된 `DocumentValidation` 레코드에 대한 선택적 참조입니다(`documentValidationId`를 제공하면 설정됨). |
| `imageSaved` | `boolean` | `saveImage: true`를 요청했고 클라이언트의 데이터 보관 정책에서 허용된 경우 `true`입니다. |
| `imageUrl` | `string \| null` | 저장된 문서 이미지의 유효 시간이 제한된 사전 서명 URL입니다(`imageSaved`가 `true`인 경우). 그 외에는 `null`입니다. |

### 종합 판정 및 과금

| 필드 | 유형 | 설명 |
| :--- | :--- | :--- |
| `isLive` | `boolean` | 전체 진위 판정입니다. 활성화된 모든 파이프라인이 설정된 보정 임계값 이상인 경우**에만** `true`입니다. |
| `aggregatedScore` | `number` | 활성화된 모든 파이프라인의 라이브니스 확률 중 최솟값입니다(`0`~`1`, 소수점 넷째 자리까지 반올림). |
| `chargesCount` | `number` | 이 검사에 대해 청구된 활성 감지 파이프라인 수입니다(`1`~`4`). `POST` 응답에 포함됩니다. |
| `aggregateWarnings` | `string[]` | 검사 전체에서 중복을 제거한 권고 경고입니다: `DOCUMENT_CROPPED`, `COLORLESS_DOCUMENT` 및/또는 `FORENSIC_REPORT_UNAVAILABLE`. |

### 파이프라인별 구성 및 점수

| 필드 | 유형 | 설명 |
| :--- | :--- | :--- |
| `validateScreenReplay` | `boolean` | 화면 재촬영 탐지 활성화 여부. |
| `validatePrintedCopy` | `boolean` | 인쇄 사본 탐지 활성화 여부. |
| `validatePortraitSubstitution` | `boolean` | 사진 교체 탐지 활성화 여부. |
| `validateDigitalManipulation` | `boolean` | 디지털 조작 탐지 활성화 여부. |
| `sreenReplayCalibration` | `string` | 화면 재촬영에 적용된 보정입니다(`SOFT`, `REGULAR`, `HARD`). 이전 스키마 키로 저장되며, `POST`는 표준 `screenReplayCalibration`과 `sreenReplayCalibration`을 모두 허용합니다. |
| `printedCopyCalibration` | `string` | 인쇄 사본에 적용된 보정입니다(`SOFT`, `REGULAR`, `HARD`). |
| `portraitSubstitutionCalibration` | `string` | 사진 교체에 적용된 보정입니다(`SOFT`, `REGULAR`, `HARD`). |
| `digitalManipulationCalibration` | `string` | 디지털 조작에 적용된 보정입니다(`SOFT`, `REGULAR`, `HARD`). |
| `ignoreDocumentCroppedValidation` | `boolean` | `DOCUMENT_CROPPED` 경고 숨김 여부. |
| `ignoreColourLessValidation` | `boolean` | `COLORLESS_DOCUMENT` 경고 숨김 여부. |
| `screenReplayScore` / `screenReplayProbability` | `number` | 활성화된 경우 화면 재촬영의 라이브니스 점수/확률입니다(`0`~`1`). 하위 호환성을 위해 표준 `screenReplayScore`와 이전 별칭 `sreenReplayScore`가 함께 제공됩니다. |
| `printedCopyScore` / `printedCopyProbability` | `number` | 활성화된 경우 인쇄 사본의 라이브니스 점수/확률입니다(`0`~`1`). |
| `portraitSubstitutionScore` / `portraitSubstitutionProbability` | `number` | 활성화된 경우 사진 교체의 라이브니스 점수/확률입니다(`0`~`1`). |
| `digitalManipulationScore` / `digitalManipulationProbability` | `number` | 활성화된 경우 디지털 조작의 라이브니스 점수/확률입니다(`0`~`1`). |
| `*Warnings` | `string[]` | 파이프라인별 경고 배열(`screenReplayWarnings`, `printedCopyWarnings`, `portraitSubstitutionWarnings`, `digitalManipulationWarnings`). |
| `*Errors` | `string[]` | 파이프라인별 오류 배열입니다(`screenReplayErrors`, `printedCopyErrors`, `portraitSubstitutionErrors`, `digitalManipulationErrors`). |

### 신뢰도, 포렌식 분석 및 원시 세부 내역

| 필드 | 유형 | 설명 |
| :--- | :--- | :--- |
| `decisionConfidence` | `object` | 활성화된 각 파이프라인(`screenReplay`, `printedCopy`, `portraitSubstitution`, `digitalManipulation`)의 보정된 신뢰도(`0`~`1`)와 `overall`(최소 신뢰도)입니다. |
| `forensicAnalysis` | `object \| null` | `includeForensicReport: true`인 경우 포함됩니다: `{ summary, suspiciousRegions: [{ region, finding, severity }], visualIndicators: string[], recommendation: "APPROVE" \| "REVIEW" \| "REJECT" }`. 요청하지 않았거나 부분 실패(`FORENSIC_REPORT_UNAVAILABLE`)한 경우 `null`로 설정됩니다. |
| `rawResponse` | `object` | `POST` 응답에 반환되는 정규화된 파이프라인별 세부 내역입니다: `pipeline_results[]`(버전이 지정된 `pipeline_name` 값: `screen-replay_2024-09`, `printed-copy_2024-09`, `portrait-substitution_2024-09`, `digital-manipulation_2025-02` 및 `liveness_score`, `liveness_probability`, `fraud_probability`, `confidence`, `calibration`, `threshold`, `is_live`, `image_quality_warnings`, `status`), `charges_count`, `aggregate_liveness_probability`, `aggregate_is_live`, `aggregate_image_quality_warnings`, 샌드박스 모드의 경우 `sandbox: true`. |
| `createdAt` / `updatedAt` | `string` | ISO 8601 타임스탬프. |

## 객체 예시

```json
{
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
  "portraitSubstitutionCalibration": "REGULAR",
  "digitalManipulationCalibration": "REGULAR",
  "ignoreDocumentCroppedValidation": false,
  "ignoreColourLessValidation": false,
  "screenReplayScore": 0.9412,
  "screenReplayProbability": 0.9412,
  "screenReplayWarnings": [],
  "screenReplayErrors": [],
  "printedCopyScore": 0.7764,
  "printedCopyProbability": 0.7764,
  "printedCopyWarnings": [],
  "printedCopyErrors": [],
  "portraitSubstitutionScore": 0.9688,
  "portraitSubstitutionProbability": 0.9688,
  "portraitSubstitutionWarnings": [],
  "portraitSubstitutionErrors": [],
  "digitalManipulationScore": 0.9521,
  "digitalManipulationProbability": 0.9521,
  "digitalManipulationWarnings": [],
  "digitalManipulationErrors": [],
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
    "summary": "Document shows natural physical surface texture and intact portrait edges with no screen moire or digital splice artifacts.",
    "suspiciousRegions": [],
    "visualIndicators": [
      "Consistent typography and baseline alignment",
      "Natural polycarbonate specular response"
    ],
    "recommendation": "APPROVE"
  },
  "rawResponse": {
    "pipeline_results": [
      {
        "pipeline_name": "screen-replay_2024-09",
        "liveness_score": 0.9412,
        "liveness_probability": "0.9412",
        "fraud_probability": "0.0588",
        "confidence": 0.9412,
        "calibration": "REGULAR",
        "threshold": 0.5,
        "is_live": true,
        "image_quality_warnings": [],
        "status": "success"
      },
      {
        "pipeline_name": "printed-copy_2024-09",
        "liveness_score": 0.7764,
        "liveness_probability": "0.7764",
        "fraud_probability": "0.2236",
        "confidence": 0.8841,
        "calibration": "REGULAR",
        "threshold": 0.5,
        "is_live": true,
        "image_quality_warnings": [],
        "status": "success"
      },
      {
        "pipeline_name": "portrait-substitution_2024-09",
        "liveness_score": 0.9688,
        "liveness_probability": "0.9688",
        "fraud_probability": "0.0312",
        "confidence": 0.9688,
        "calibration": "REGULAR",
        "threshold": 0.5,
        "is_live": true,
        "image_quality_warnings": [],
        "status": "success"
      },
      {
        "pipeline_name": "digital-manipulation_2025-02",
        "liveness_score": 0.9521,
        "liveness_probability": "0.9521",
        "fraud_probability": "0.0479",
        "confidence": 0.9521,
        "calibration": "REGULAR",
        "threshold": 0.5,
        "is_live": true,
        "image_quality_warnings": [],
        "status": "success"
      }
    ],
    "charges_count": 4,
    "aggregate_liveness_probability": "0.7764",
    "aggregate_is_live": true,
    "aggregate_image_quality_warnings": []
  },
  "createdAt": "2026-12-08T17:30:00.000Z",
  "updatedAt": "2026-12-08T17:30:00.000Z"
}
```
