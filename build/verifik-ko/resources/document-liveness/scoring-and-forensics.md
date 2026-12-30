# 점수, 보정 및 포렌식 분석

> 문서 라이브니스의 확률, SOFT/REGULAR/HARD 임계값, aggregatedScore, decisionConfidence, 선택형 AI forensicAnalysis 보고서를 자세히 설명합니다.
> Canonical docs: https://docs.verifik.co/verifik-ko/resources/document-liveness/scoring-and-forensics/

문서 라이브니스는 **보정된 진위 확률**을 **판정 임계값** 및 **정성적 포렌식 설명**과 분리하여, 리스크 팀이 사용자 불편과 사기 방지 사이의 균형을 완전히 제어할 수 있게 합니다.

---

## 1. 확률 및 점수의 의미

활성화된 모든 파이프라인은 `0.0000`에서 `1.0000` 사이의 **라이브니스 확률**을 산출합니다:

- **`1.0000`** → 해당 검사에서 변조되지 않은 실제 문서라는 강력한 증거.
- **`0.0000`** → 해당 검사에서 제시 공격 또는 위변조라는 강력한 증거.
- `rawResponse.pipeline_results[]` 안에서 각 파이프라인은 정확한 보수 값인 `fraud_probability`(`1 - liveness_probability`)도 보고합니다.

### 각 파이프라인의 통과 및 실패 기준

활성화된 각 파이프라인 `p`에 대해:

```text
pipeline_is_live(p) = (liveness_probability(p) >= threshold(calibration(p)))
```

### 전체 `isLive`와 `aggregatedScore` 계산 방식

문서 라이브니스는 활성화된 모든 파이프라인에 **가장 약한 고리 집계** 방식을 사용합니다:

1. **`aggregatedScore`**는 활성화된 모든 파이프라인의 `liveness_probability` 중 **최솟값**(`Math.min(...)`)이며, 소수점 넷째 자리까지 반올림합니다.
2. **`isLive`**는 **활성화된 모든 파이프라인이 각자의 보정 임계값을 통과한 경우에만** `true`입니다.

> **INFO: 왜 가장 약한 항목을 기준으로 집계하나요?**
인쇄 사본이 아님이 분명하고(`0.97`) 디지털 텍스트 편집도 없지만(`0.95`) iPhone 화면을 촬영한 문서(`0.14`)는 여전히 사기입니다. 최솟값을 사용하면 실패한 공격 검사 하나가 통과한 검사들과의 평균으로 묻히는 일이 없습니다.

---

## 2. 보정 수준(`SOFT`, `REGULAR`, `HARD`)

네 가지 파이프라인은 각각 독립적인 보정 매개변수(`screenReplayCalibration`, `printedCopyCalibration`, `portraitSubstitutionCalibration`, `digitalManipulationCalibration`)를 받습니다:

| 보정 | 최소 라이브니스 점수(`isLive = true`) | 사기 허용 수준 | 권장 사용 사례 |
| :--- | :--- | :--- | :--- |
| **`SOFT`** | `>= 0.35` | 더 높은 편의성, 가장 낮은 오거부율 | 전환율이 중요한 소비자 온보딩, 저조도에서 노이즈가 많은 모바일 카메라, 경계 점수를 수동 검토하는 플로우 |
| **`REGULAR`** *(기본값)* | `>= 0.50` | 전환율과 사기 적발률의 균형 | 일반 KYC, 마켓플레이스, 긱 이코노미, 표준 규제 대상 온보딩 |
| **`HARD`** | `>= 0.70` | 가장 엄격한 사기 방지 기준 | 은행, 암호화폐/핀테크 지급, 고액 대출, 엄격한 규정 준수 프로그램 |

### 파이프라인별 보정 조합

모든 공격 유형에 같은 임계값을 적용할 필요는 없습니다. 프로덕션에서는 디지털/사진 위변조 검사는 강화하고 촬영 조건에 민감한 검사는 균형 있게 유지하는 방식이 일반적입니다:

```json
{
  "image": "<base64-or-allowlisted-url>",
  "validateScreenReplay": true,
  "validatePrintedCopy": true,
  "validatePortraitSubstitution": true,
  "validateDigitalManipulation": true,
  "screenReplayCalibration": "REGULAR",
  "printedCopyCalibration": "SOFT",
  "portraitSubstitutionCalibration": "HARD",
  "digitalManipulationCalibration": "HARD"
}
```

> **NOTE: 하위 호환 별칭**
`screenReplayCalibration`(표준)과 이전 철자인 `sreenReplayCalibration`이 모두 허용됩니다. 둘 다 전송하면 `screenReplayCalibration`이 우선합니다.

---

## 3. 보정된 신뢰도(`decisionConfidence`)

진위 확률과 함께 응답에는 `decisionConfidence`가 포함됩니다:

```json
"decisionConfidence": {
  "screenReplay": 0.9412,
  "printedCopy": 0.8841,
  "portraitSubstitution": 0.9688,
  "digitalManipulation": 0.9521,
  "overall": 0.8841
}
```

- 파이프라인별 신뢰도(`0–1`)는 해당 검사에서 시각적 증거가 얼마나 결정적이었는지를 나타냅니다(특징이 명확하고 모호하지 않으면 높고, 움직임 흐림이 심하거나 빛 반사가 극심하거나 아주 작은 저해상도 이미지이면 낮음).
- `decisionConfidence.overall`은 활성화된 모든 파이프라인 신뢰도 중 최솟값입니다.

### 신뢰도를 활용해 사각지대 없애기

중요도가 높은 플로우에서는 불리언 값 `isLive`에만 의존하지 마세요. `isLive`, `aggregatedScore`, `decisionConfidence.overall`을 결합해 세 갈래 라우팅 정책을 구성하세요:

| 조건 | 권장 조치 |
| :--- | :--- |
| `isLive === true` **그리고** `decisionConfidence.overall >= 0.75` **그리고** 심각한 경고 없음 | **자동 승인** — OCR / 얼굴 매칭 / 등록 정보 조회로 진행 |
| `isLive === true` **그리고** (`decisionConfidence.overall < 0.75` **또는** `aggregatedScore`가 임계값의 `+0.10` 이내) | **수동 검토 또는 재촬영 요청** — 사용자에게 더 선명한 사진을 요청하거나 검토자 대기열로 전달 |
| `isLive === false` **그리고** `aggregatedScore < 0.30` | **자동 거부** — 명백한 제시 공격 또는 위조 |
| `isLive === false` **그리고** `aggregatedScore >= 0.30` | **재촬영 또는 검토** — 경계선상의 거부. `forensicAnalysis`를 확인하거나 재촬영을 1회 허용 |

---

## 4. AI 포렌식 분석(선택 사항, `includeForensicReport: true`)

`"includeForensicReport": true`로 설정하면 문서가 통과하거나 실패한 *이유*를 설명하는, 검토자가 바로 활용할 수 있는 구조화된 **`forensicAnalysis`** 객체가 첨부됩니다:

```json
"forensicAnalysis": {
  "summary": "The submitted image displays a horizontal moire interference grid and specular bezel reflection along the upper edge consistent with photographing a backlit LCD display.",
  "suspiciousRegions": [
    {
      "region": "Upper-right border and display frame",
      "finding": "Visible dark monitor bezel and backlit edge bloom",
      "severity": "HIGH"
    },
    {
      "region": "Central background field",
      "finding": "Repeating diagonal RGB moire grid across light card surfaces",
      "severity": "HIGH"
    }
  ],
  "visualIndicators": [
    "LCD subpixel moire grid",
    "Screen bezel visible along upper edge",
    "Uniform planar backlight glare"
  ],
  "recommendation": "REJECT"
}
```

### 포렌식 보고서 필드

| 필드 | 유형 | 설명 |
| :--- | :--- | :--- |
| `summary` | `string` | 시각적 증거를 요약한 간결한 포렌식 설명(카드의 민감한 개인 식별 정보는 절대 반복하지 않음) |
| `suspiciousRegions` | `Array<{ region, finding, severity }>` | 이상 징후가 있는 문서의 특정 영역이며 각각 `LOW`, `MEDIUM`, `HIGH`로 표시됨 |
| `visualIndicators` | `string[]` | 이미지에서 관찰된 포렌식 단서의 짧은 글머리 목록 |
| `recommendation` | `"APPROVE" \| "REVIEW" \| "REJECT"` | 파이프라인 판정에 맞춘 검토자용 처리 권고 |

### 비용, 개인정보 보호, 지연 시간 및 부분 실패 시 동작

- **비용**: 별도 요금이 없으며, 활성화한 파이프라인에 대해서만 지불합니다.
- **개인정보 보호**: 문서 이미지나 포렌식 프롬프트를 서버에 전혀 보관하지 않고 처리합니다.
- **지연 시간**: 표준 검사는 **약 0.5~1.5초**에 완료됩니다. `includeForensicReport: true`를 추가하면 두 번째 검사 단계가 순차적으로 실행되어 총 지연 시간이 **약 5~6.5초**가 됩니다.
  - 모바일 UX에서 `< 3s`의 엄격한 촬영 시간 제한을 적용한다면 촬영 중에는 `includeForensicReport: false`로 실행하고, 포렌식 보고서를 요청할 때는 클라이언트 시간 제한을 `>= 15s`로 설정하세요.
- **중단 없는 부분 실패 처리**: 라이브니스 판정은 성공했지만 선택적 포렌식 단계에서 일시적 오류가 발생하면(전체 25초 제한을 넘지 않은 경우) API는 모든 파이프라인 점수를 그대로 유지한 채 **`200 OK`를 반환하며**, `forensicAnalysis: null`로 설정하고 `aggregateWarnings`에 `"FORENSIC_REPORT_UNAVAILABLE"`을 추가합니다.

---

## 다음 단계

- 서비스를 시작하기 전에 [촬영 지침, 가격, 샌드박스 및 안정성](/verifik-ko/resources/document-liveness/capture-pricing-and-reliability)을 검토하세요.
- 전체 필드 참조는 [Document Liveness 객체](/verifik-ko/resources/the-document-liveness-object)에서 확인하세요.
- [문서 라이브니스 검증 생성](/verifik-ko/resources/create-a-document-liveness)에서 테스트 요청을 전송하세요.
