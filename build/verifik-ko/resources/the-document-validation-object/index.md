# Document Validation 객체

> Canonical docs: https://docs.verifik.co/verifik-ko/resources/the-document-validation-object/
### 개요

Document Validation 객체는 Verifik 프로젝트 내 문서 검증 절차를 나타냅니다. 문서 스캔, OCR 처리, 검증 결과를 포함해 문서 검증 요청을 추적하고 관리하는 데 필요한 모든 정보를 담고 있습니다.

### 속성

#### `appRegistration`

유형: string (참조 ID)
필수: 아니요

이 문서 검증과 연결된 AppRegistration 객체에 대한 참조입니다.

#### `client`

유형: string (참조 ID)
필수: 아니요

이 문서 검증과 연결된 Client 객체에 대한 참조입니다.

#### `project`

유형: string (참조 ID)
필수: 아니요

이 문서 검증과 연결된 Project 객체에 대한 참조입니다.

#### `projectFlow`

유형: string (참조 ID)
필수: 아니요

이 문서 검증과 연결된 ProjectFlow 객체에 대한 참조입니다.

#### `status`

유형: String
필수: 예

문서 검증 절차의 현재 상태입니다. 가능한 값:

* `"new"` - 검증 요청이 생성되었으나 아직 처리되지 않음 (기본값)
* `"pending"` - 문서 처리 중
* `"completed"` - 문서 검증이 성공적으로 완료됨
* `"failed"` - 문서 검증 실패
* `"expired"` - 검증 세션 만료

#### `documentType`

유형: String
필수: 예

검증 중인 문서의 유형:

* `"id"` - 국가 신분증
* `"passport"` - 여권
* `"driver_license"` - 운전면허증
* `"other"` - 기타 문서 유형

#### `country`

유형: String
필수: 예

문서가 발급된 국가의 코드입니다(예: "US", "CO", "MX").

#### `documentData`

Type: Object
필수: 아니요

추출된 문서 데이터를 포함합니다:

* `firstName` - 문서의 이름
* `lastName` - 문서의 성
* `middleName` - 문서의 중간 이름
* `documentNumber` - 문서 번호
* `birthDate` - 생년월일
* `expirationDate` - 문서 만료일
* `issueDate` - 문서 발급일
* `gender` - 성별
* `nationality` - 국적

#### `ocrResults`

Type: Object
필수: 아니요

OCR 처리 결과를 포함합니다:

* `confidence` - OCR 신뢰도 점수
* `rawText` - 추출된 원시 텍스트
* `fields` - 구조화된 필드 추출 결과

#### `validationResults`

Type: Object
필수: 아니요

검증 결과를 포함합니다:

* `documentAuthenticity` - 문서 진위 확인 결과
* `dataConsistency` - 데이터 일관성 확인 결과
* `livenessDetection` - 라이브니스 감지 결과
* `antiSpoofing` - 위조 방지 탐지 결과

#### `images`

Type: Object
필수: 아니요

문서 이미지를 포함합니다:

* `frontImage` - 앞면 이미지(base64)
* `backImage` - 뒷면 이미지(base64)
* `selfieImage` - 비교용 셀피 이미지

#### `riskScore`

유형: Number
필수: 아니요

검증의 위험 평가 점수입니다.

#### `age`

유형: String
필수: 아니요

생년월일로 계산한 나이입니다.

#### `backUrl`

유형: String
필수: 아니요

검증 후 되돌아갈 리디렉션 URL입니다.

#### `frontUrl`

유형: String
필수: 아니요

검증 후 프런트로 리디렉션할 URL입니다.

#### `documentLiveness`

Type: string (reference id) | Object
필수: 아니요

SmartEnroll 2단계(`projectFlow.documents.documentLiveness.enabled`)에서 자동 생성되거나 SmartScan 재실행(`documentValidationId`를 포함한 `POST /v2/document-liveness`)으로 첨부된, 연결된 [`DocumentLiveness`](/verifik-ko/resources/the-document-liveness-object) 레코드에 대한 참조(또는 populate된 요약 객체)입니다. `isLive`, `aggregatedScore`, 파이프라인별 확률, `decisionConfidence`, 선택적 `forensicAnalysis`가 포함됩니다.

#### `manualReviewLog`

Type: Array of Object
필수: 아니요

수동 문서 검증 및 수동 이름 검토 작업(`PUT /v2/document-validations/:id/manual-verification` 및 `PUT /v2/document-validations/:id/manual-name-review`)의 감사 이력으로, 검토자, `namesMatch`, `note`, `reviewedAt`을 기록합니다.

#### `createdAt`

유형: Date
필수: 예

문서 검증이 생성된 시각입니다.

#### `updatedAt`

유형: Date
필수: 예

문서 검증이 마지막으로 업데이트된 시각입니다.

#### `completedAt`

유형: Date
필수: 아니요

문서 검증이 성공적으로 완료된 시각입니다.

### 객체 예시

```json
{
  "_id": "document_validation_123456789",
  "appRegistration": "reg_123456789",
  "client": "client_123456789",
  "project": "project_123456789",
  "projectFlow": "flow_123456789",
  "status": "VALIDATED",
  "documentType": "CC",
  "country": "CO",
  "documentData": {
    "firstName": "John",
    "lastName": "Doe",
    "middleName": "Michael",
    "documentNumber": "123456789",
    "birthDate": "1990-01-15",
    "expirationDate": "2030-01-15",
    "issueDate": "2020-01-15",
    "gender": "M",
    "nationality": "CO"
  },
  "ocrResults": {
    "confidence": 0.95,
    "rawText": "REPUBLICA DE COLOMBIA...",
    "fields": {
      "firstName": "John",
      "lastName": "Doe"
    }
  },
  "documentLiveness": {
    "_id": "69001b0d3440483cbaae2d68",
    "isLive": true,
    "aggregatedScore": 0.8921,
    "screenReplayScore": 0.9412
  },
  "manualReviewLog": [],
  "riskScore": 0.05,
  "age": "34",
  "createdAt": "2026-10-30T10:30:00Z",
  "updatedAt": "2026-10-30T10:32:00Z",
  "completedAt": "2026-10-30T10:32:00Z"
}
```

### 기능

- **고유 식별**: 각 검증에는 참조용 고유 ID가 있습니다
- **다양한 상태**: 여러 검증 절차 상태를 지원합니다
- **문서 유형**: 신분증, 여권, 운전면허증 등을 지원합니다
- **추출 데이터**: 문서에서 추출한 전체 정보
- **OCR 처리**: 광학 문자 인식 결과
- **검증 결과**: 진위 및 일관성 확인
- **이미지**: base64 형식의 앞면, 뒷면, 셀피 이미지
- **위험 평가**: 검증의 위험 점수
- **전체 타임스탬프**: 생성, 업데이트, 완료 기록
- **컨텍스트 정보**: 클라이언트, 프로젝트, 프로젝트 플로우 데이터
