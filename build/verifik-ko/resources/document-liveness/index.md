# 문서 라이브니스

> 실시간 문서 제시 공격 감지(PAD) 및 위변조 분석입니다. 한 번의 API 호출로 화면 재촬영, 인쇄 사본, 사진 교체, 디지털 편집을 감지합니다.
> Canonical docs: https://docs.verifik.co/verifik-ko/resources/document-liveness/

**문서 라이브니스는 제출된 신분증 이미지가 변조되지 않은 실제 문서에서 나온 것인지 확인합니다**. 화면을 촬영한 사진, 복사본이나 인쇄물, 사진을 덧붙인 실물 카드, 디지털로 편집된 템플릿이 아님을 검증합니다.

한 번의 `POST /v2/document-liveness` 요청에서 **네 가지 독립적인 위조 방지 파이프라인**을 원하는 대로 조합하고, 파이프라인별 민감도(`SOFT`, `REGULAR`, `HARD`)를 조정하며, 보정된 `0–1` 확률과 신뢰도 점수를 받을 수 있습니다. 추가 비용 없이 구조화된 AI **포렌식 분석** 보고서(`includeForensicReport: true`)도 선택적으로 첨부할 수 있습니다.

    **첫 검사를 실행할 준비가 되셨나요?**
    <code>POST /v2/document-liveness</code>로 base64 이미지 하나 또는 허용 목록의 URL을 전송하거나, Verifik MCP로 스키마를 안전하게 살펴보세요.

  [검사 생성 →](/verifik-ko/resources/create-a-document-liveness)

## 문서 라이브니스가 감지하는 항목

각 요청은 제출된 문서 이미지를 1~4개의 독립적인 감지 파이프라인으로 평가합니다. **활성화한 파이프라인에 대해서만** 비용을 지불합니다.

| 파이프라인 | 매개변수 | 공격 유형 | 감지기가 살펴보는 항목 |
| :--- | :--- | :--- | :--- |
| **화면 재촬영** | `validateScreenReplay` | 휴대폰, 태블릿, 노트북, 모니터에 표시된 문서를 촬영 | 무아레 간섭 무늬, RGB 서브픽셀 격자, LCD/OLED 백라이트 빛, 화면 주사 줄무늬, 모니터 베젤, 디스플레이 표면 반사 |
| **인쇄 사본** | `validatePrintedCopy` | 원본 카드 대신 컬러/흑백 복사본이나 가정에서 인쇄한 복제물을 제시 | 하프톤 망점, 종이 섬유 결, 잉크젯/토너 줄무늬, 코팅되지 않은 평평한 표면의 반사 특성, 카드 두께/가장자리 부재, 스캔 흔적 |
| **사진 교체** | `validatePortraitSubstitution` | 진짜 신분증의 얼굴 사진을 물리적으로 붙이거나 덧씌우거나 디지털로 교체 | 사진 테두리 주변의 이음새, 얼굴과 배경 간 노이즈/해상도/압축 불일치, 사진 경계에서 끊긴 워터마크/홀로그램, 조명 방향 불일치 |
| **디지털 조작** | `validateDigitalManipulation` | 텍스트 필드(이름, 생년월일, 신분증 번호, 만료일)를 편집하거나 합성 신분증 템플릿을 생성 | 글꼴/자간/기준선 불일치, 복사-이동/복제 얼룩, 변경된 텍스트 뒤 배경의 부자연스러운 매끄러움, 정렬 어긋남, 변조된 보안 배경 |

> **TIP: 단일 이미지로 여러 공격 검사**
활성화된 모든 파이프라인은 제출된 이미지 하나에 대해 **약 0.5~1.5초** 만에 함께 실행됩니다(`includeForensicReport: true`를 요청하면 **약 5~6.5초**). 동영상 녹화나 사용자의 능동적 동작은 필요하지 않습니다.

## 엔드투엔드 KYC 파이프라인에서의 역할

문서 라이브니스는 이후 단계의 정부 데이터베이스 조회나 수동 규정 준수 검토에 크레딧을 쓰기 **전에** 위조되거나 재촬영된 문서를 차단합니다:

```text
  [1. Capture ID Photo]
            │
            ▼
  [2. Document Liveness] ──► Rejects screen replays, printouts, swapped portraits & edits
            │                (optional Forensic Analysis for REVIEW / audit queues)
            ▼
  [3. SmartScan / OCR]   ──► Extracts structured fields (name, ID number, DOB, MRZ)
            │
            ▼
  [4. Face Liveness &    ──► Confirms live selfie (iBeta Level 2) matches ID portrait
      1:1 Comparison]
            │
            ▼
  [5. SmartCheck / Gov   ──► Validates extracted identity against official registries
      Registry Lookup]
```

- 진위 확인을 통과한 후 구조화된 OCR 추출을 위해 **[SmartScan](/verifik-ko/smart-scan)**과 함께 사용하거나, `POST /v2/document-liveness`에 `documentValidationId`를 전달하여 저장된 SmartScan 레코드에 문서 라이브니스를 직접 다시 실행하세요(`DocumentValidation.documentLiveness`를 연결 및 업데이트하고, 독립형 `document_liveness_completed` / `document_liveness_failed` 웹훅을 발생시킬 수 있음).
- **[얼굴 라이브니스](/verifik-ko/biometrics/liveness)** 및 **[얼굴 비교](/verifik-ko/biometrics/compare-with-liveness)**와 함께 사용하여 신분증을 든 사람이 진본 문서의 사진과 일치하는지 입증하세요.
- 또는 **[SmartEnroll](/verifik-ko/smartenroll)**로 전체 과정을 별도 개발 없이 바로 실행하세요. SmartEnroll 2단계에서 `projectFlow.documents.documentLiveness.enabled`를 켜면:
  - 실패한 검사는 HTTP `409 document_liveness_failed`를 반환하기 **전에** **`onboarding_document_liveness_failed`** 웹훅(포렌식 요약 포함)을 발생시킵니다.
  - 통과한 검사는 채워진 **`documentLiveness`** 요약을 `DocumentValidation` 레코드와 `onboarding_document_validation_created` 웹훅 페이로드에 첨부합니다.

## 심화 가이드

    - [점수, 보정 및 포렌식 분석](/verifik-ko/resources/document-liveness/scoring-and-forensics): 0~1 라이브니스 확률, SOFT/REGULAR/HARD 임계값, decisionConfidence, 선택형 forensicAnalysis 보고서를 알아보세요.

    - [촬영, 요금, 샌드박스 및 안정성](/verifik-ko/resources/document-liveness/capture-pricing-and-reliability): 이미지 요건(8 MB 제한), 품질 경고, 요금제별 가격(문서당 $0.04~$0.24), 샌드박스 모드, 25초 fail-fast 보장, 보관.

## API 참조

| 엔드포인트 | 메서드 | 용도 |
| :--- | :--- | :--- |
| `https://api.verifik.co/v2/document-liveness` | `POST` | 활성화된 1~4개 파이프라인으로 문서 라이브니스를 실행하고 선택적으로 포렌식 보고서를 받습니다 |
| `https://api.verifik.co/v2/document-liveness/{id}` | `GET` | 저장된 문서 라이브니스 레코드 하나를 조회합니다(이미지가 저장된 경우 사전 서명 URL 포함) |
| `https://api.verifik.co/v2/document-liveness` | `GET` | 테넌트의 문서 라이브니스 검증을 페이지로 나누어 나열하고 필터링합니다 |
| `https://api.verifik.co/v2/document-liveness/{id}` | `DELETE` | 문서 라이브니스 레코드를 삭제하고 저장된 이미지를 객체 스토리지에서 제거합니다 |

    - [Document Liveness 객체](/verifik-ko/resources/the-document-liveness-object): 점수, 확률, 보정, 품질 경고, 신뢰도, forensicAnalysis에 대한 필드별 전체 참조입니다.

    - [검증 생성](/verifik-ko/resources/create-a-document-liveness): cURL, Node.js, Python, PHP, Go 예제와 전체 오류 코드를 참고해 실제 또는 샌드박스 라이브니스 검사를 실행하세요.

    - [검증 조회](/verifik-ko/resources/retrieve-a-document-liveness): 24자리 ID로 개별 검증을 조회합니다. 테넌트 범위로 제한되며 유효 시간이 있는 사전 서명 이미지 URL이 제공됩니다.

    - [모든 검증 목록 조회](/verifik-ko/resources/list-all-document-liveness): 페이지 나누기, 상태/판정 필터, 선택적 관계 populate로 과거 검증을 조회합니다.

    - [검증 삭제](/verifik-ko/resources/delete-a-document-liveness): 레코드를 영구 삭제하고 저장된 문서 이미지를 비공개 스토리지에서 자동으로 제거합니다.

    - [Verifik MCP와 함께 사용](/verifik-ko/ai/mcp): 호출하기 전에 verifik_get_feature로 document-liveness 입력값과 계정별 요금제 가격을 안전하게 확인하세요.

## 실제 응답 예시

다음은 네 가지 파이프라인을 모두 활성화하고 `includeForensicReport: true`로 설정했을 때 `POST /v2/document-liveness`가 반환한 실제 `200 OK` 페이로드를 줄인 예시입니다:

```json
{
  "id": "DL9X2",
  "data": {
    "_id": "69001b0d3440483cbaae2d68",
    "isLive": true,
    "aggregatedScore": 0.7764,
    "chargesCount": 4,
    "screenReplayProbability": 0.9412,
    "printedCopyProbability": 0.7764,
    "portraitSubstitutionProbability": 0.9688,
    "digitalManipulationProbability": 0.9521,
    "aggregateWarnings": [],
    "decisionConfidence": {
      "screenReplay": 0.9412,
      "printedCopy": 0.8841,
      "portraitSubstitution": 0.9688,
      "digitalManipulation": 0.9521,
      "overall": 0.8841
    },
    "forensicAnalysis": {
      "summary": "Document surface exhibits natural physical card texture, consistent typography, and an intact portrait region with no signs of screen replay or digital tampering.",
      "suspiciousRegions": [],
      "visualIndicators": [
        "Natural paper/polycarbonate specular reflections",
        "Consistent typography and baseline alignment across fields"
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
