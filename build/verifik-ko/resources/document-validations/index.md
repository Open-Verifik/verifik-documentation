# 문서 검증

> 사용자 신분증을 처리하고 검증하는 핵심 검증 시스템

> Canonical docs: https://docs.verifik.co/verifik-ko/resources/document-validations/
### 개요

문서 검증은 앱 등록 과정에서 사용자 신분증을 처리하고 검증하는 Verifik의 핵심 검증 시스템입니다. 문서가 진본이고 판독 가능하며 사용자가 주장하는 신원과 일치하는지 보장하는 품질 관리 시스템이라고 생각하면 됩니다.

### 문서 검증 작동 방식

각 문서 검증은 사용자가 제출한 신분증을 처리하는 단일 검증 세션을 나타냅니다. 사용자가 신분증, 여권, 면허증을 업로드하거나 스캔하면 Verifik은 문서 검증을 생성하여 문서를 분석하고, 정보를 추출하고, 진위를 확인합니다.

현재 문서 검증은 다음 유형을 지원합니다:

* **validation** - 표준 문서 검증 절차
* **login** - 로그인 플로우용 문서 검증
* **signup** - 신규 사용자 등록용 문서 검증
* **ocr** - 광학 문자 인식 처리
* **demo** - 데모 및 테스트 목적

### 문서 검증이 추적하는 항목

문서 검증은 신분증의 모든 측면을 처리하는 종합 검증 시스템입니다:

#### 문서 정보

* 문서 유형 및 카테고리(신분증, 여권, 면허증)
* 문서 번호 및 신원 정보
* 국가 및 국적 확인
* 연령 및 성별 정보 추출

#### 검증 절차

* 입력 방식(카메라, 파일 업로드 또는 미설정)
* 문서 품질 및 가독성 평가
* OCR 텍스트 추출 및 검증
* 보안 요소 확인

#### 검증 결과

* 문서 진위 확인
* 정보 정확성 검증
* 보안 요소 탐지
* 위험 평가 및 점수 산정

### API 엔드포인트

#### 문서 검증 생성

`POST https://api.verifik.co/v2/document-validations`

#### 모든 문서 검증 목록 조회

`GET https://api.verifik.co/v2/document-validations`

#### 문서 검증 조회

`GET https://api.verifik.co/v2/document-validations/{validationId}`

#### 문서 검증 업데이트

`PUT https://api.verifik.co/v2/document-validations/{validationId}`

#### 문서 검증 삭제

`DELETE https://api.verifik.co/v2/document-validations/{validationId}`

### Document Validation 객체 구조

```json
{
  "id": "validation_123456789",
  "documentType": "passport",
  "status": "completed",
  "documentInfo": {
    "documentNumber": "123456789",
    "country": "US",
    "nationality": "American",
    "firstName": "John",
    "lastName": "Doe",
    "dateOfBirth": "1990-01-15",
    "gender": "Male"
  },
  "verificationResults": {
    "authenticity": "passed",
    "quality": "good",
    "ocrAccuracy": 0.98,
    "securityFeatures": "detected"
  },
  "riskScore": 0.15,
  "createdAt": "2024-01-15T10:30:00Z",
  "completedAt": "2024-01-15T10:32:00Z"
}
```

### 사용 사례

* 신원 확인 - 문서 검증으로 사용자 신원을 확인합니다
* 규정 준수 - 문서 검증에 대한 규제 요건을 충족합니다
* 사기 방지 - 위조되거나 조작된 문서를 감지합니다
* 데이터 추출 - 신분증에서 구조화된 데이터를 추출합니다
}
```

## Use Cases

- **Identity Verification**: Verify user identity through document validation
- **Compliance**: Meet regulatory requirements for document verification
- **Fraud Prevention**: Detect fraudulent or manipulated documents
- **Data Extraction**: Extract structured data from identity documents
