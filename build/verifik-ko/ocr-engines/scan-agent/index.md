# Scan Agent

> 여러 면의 문서를 구조화하여 추출하는 SmartScan OCR 에이전트 엔드포인트(POST /v2/ocr/scan-agent)로, 콜롬비아 cédula PDF417 바코드 검증을 선택적으로 지원합니다.
> Canonical docs: https://docs.verifik.co/verifik-ko/ocr-engines/scan-agent/

### Endpoint

**POST** `https://api.verifik.co/v2/ocr/scan-agent`

단면 또는 양면 신분증을 위한 SmartScan AI 문서 추출 에이전트입니다. 프로젝트 플로우 규칙이나 사용자 지정 템플릿으로 구조화된 필드를 추출하고, validationMethod를 SCAN_AGENT로 설정하며, 콜롬비아 cédula PDF417 바코드 교차 확인을 선택적으로 실행합니다.

- 앞면 및 뒷면 촬영
- 콜롬비아 PDF417 바코드(선택 사항)
- 데이터 보관 정책 적용

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `image` | `string` | Conditional | — | 원시 Base64, `data:image/...;base64,...` 데이터 URI 또는 HTTPS URL 형식의 문서 앞면 이미지. Example: `data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQ...`. |
| `backImage` | `string` | No | — | 선택 사항인 문서 뒷면 이미지(콜롬비아 cédula PDF417 바코드 디코딩에는 필수). Example: `data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQ...`. |
| `documentType` | `string` | No | — | 선택적 문서 유형 힌트(예: `CC`, `DNI`, `INE`, `PA`). |
| `template` | `string` | No | — | 추출 스키마와 필드를 고정하는 선택적 Scan Template ObjectId(16진수 24자). |
| `project` | `string` | No | — | 이 추출과 연결된 선택적 Project ObjectId(16진수 24자). |
| `projectFlow` | `string` | No | — | 플로우 수준의 추출 및 바코드 규칙을 제공하는 선택적 ProjectFlow ObjectId(16진수 24자). |
| `documentValidationId` | `string` | No | — | 추출 결과를 연결할 선택적 `DocumentValidation` ObjectId(16진수 24자). |
| `colombianBarcodeValidation` | `boolean` | No | `false` | When `true`, runs Colombian cédula PDF417 barcode anti-fraud validation on `backImage` and attaches results under `OCRExtraction.barcodeValidation`. If omitted, the `projectFlow` setting applies. |
| `barcodeReadAttempts` | `integer` | No | — | `colombianBarcodeValidation`이 활성화된 경우의 선택적 바코드 디코딩 재시도 횟수(`1`–`20`). |

레거시 별칭 `POST /v2/ocr/scan-gpt`는 동일한 `SCAN_AGENT` 추출 계열을 사용합니다(`image` 필수, `documentType`, `backImage`, `template` 선택). 새로운 연동에서는 `POST /v2/ocr/scan-agent`를 사용해야 합니다.

### Example Request Body

```json
{
  "image": "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQ...",
  "backImage": "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQ...",
  "documentType": "CC",
  "colombianBarcodeValidation": true
}
```

### Sample Responses

#### 200 OK (with Barcode)

콜롬비아 PDF417 바코드 교차 확인이 완료된 구조화 추출.

```json
{
  "data": {
    "validationMethod": "SCAN_AGENT",
    "OCRExtraction": {
      "documentType": "CC",
      "documentNumber": "1234567890",
      "firstName": "MARIA",
      "lastName": "LOPEZ GARCIA",
      "barcodeValidation": {
        "verdict": "confirmed",
        "attempts": 1,
        "barcode": {
          "documentNumber": "1234567890",
          "primerNombre": "MARIA",
          "segundoNombre": "ELENA",
          "primerApellido": "LOPEZ",
          "segundoApellido": "GARCIA",
          "gender": "F",
          "dateOfBirth": "15/03/1992",
          "bloodType": "O+",
          "fullName": "MARIA ELENA LOPEZ GARCIA"
        },
        "matchScores": {
          "documentNumber": 1,
          "firstName": 0.98,
          "lastName": 0.97
        },
        "disagreements": []
      }
    }
  },
  "signature": {
    "message": "Certified by Verifik.co",
    "dateTime": "October 21, 2026 3:00 PM"
  },
  "id": "SA12B"
}
```

#### 401 Unauthorized

Bearer 토큰이 없거나 유효하지 않습니다.

```json
{
  "code": "UNAUTHORIZED",
  "message": "Authentication required"
}
```

#### 409 MissingParameter

필수 필드가 잘못되었거나 누락되었습니다.

```json
{
  "code": "MissingParameter",
  "message": "\"image\" is required"
}
```

**Scan Agent**는 학습된 프로젝트 플로우와 직접 API 연동에서 신분증의 구조화된 필드를 추출할 때 사용하는 SmartScan OCR 진입점입니다. [Scan Prompt](/verifik-ko/ocr-engines/scan-prompt)(유연한 프롬프트)와 [Scan Studio](/verifik-ko/ocr-engines/scan-studio)(학습된 v3 모델)를 보완합니다.

## 콜롬비아 바코드 검증 {#colombian-barcode-validation}

콜롬비아 **CC** 플로우에서 바코드 교차 확인은 **자동화된 사기 방지 장치** 역할을 합니다. 사기범이 앞면 텍스트를 위조한 카드(이름 또는 문서 번호 변경)를 제시하면 바코드 검증이 불일치를 자동으로 표시하고(**`verdict: "mismatch"`**) 해당 등록을 수동 검토 대상(`NEEDS_MANUAL_VERIFICATION`)으로 지정합니다. 바코드 자체가 변조되거나 손상된 경우에는 디코딩에 실패합니다(**`verdict: "unreadable"`**).

다음 중 한 곳에서 바코드 검증을 활성화하세요:

1. **프로젝트 플로우** — Verifik 클라이언트 패널의 SmartScan / SmartEnroll 프로젝트 플로우 설정에서 **`colombianBarcodeValidation`** 을 켜세요.
2. **요청 본문** — `POST /v2/ocr/scan-agent`에 **`colombianBarcodeValidation: true`** 를 전달하면 해당 호출에서 판독을 강제합니다(테스트나 일회성 API 연동에 유용).

활성화되어 있고 사용 가능한 **뒷면** 이미지가 있으면 OCR 추출 결과에 독립형 바코드 API와 동일한 판정 및 필드를 담은 **`barcodeValidation`** 이 포함됩니다(`decoded` / `unreadable`, 또는 플로우에서 교차 확인 입력값을 제공하는 경우 `confirmed` / `mismatch` / `unreadable`).

독립형 API 참조, 사기 예방 가이드, 청구 규칙: [콜롬비아 — Cédula 바코드(PDF417)](/verifik-ko/identity-validation/colombia/colombian-cedula-barcode).

## 데이터 보관

프로젝트에 연결되지 않은 스캔에는 계정의 [데이터 보존](/verifik-ko/getting-started/data-retention) 정책이 적용됩니다. 기본 정책은 `store`입니다.

| | 즉시 응답 | 저장된 스캔 레코드 |
| --- | --- | --- |
| `url`, `backUrl` | 1시간 후 만료되는 `https` 링크입니다. `data:` URI로는 제공되지 않습니다. | 참조된 이미지 파일은 선택한 정책이 보존하는 기간 동안에만 유지됩니다. |
| 추출된 필드 | 문서에서 읽은 그대로의 전체 값. | 저장된 기록에서는 마스킹됩니다. 삭제 처리 후 보존되는 개인 필드에는 마지막 4자만 남습니다. |

앱 등록에 연결된 SmartEnroll 스캔에는 계정, 프로젝트, 플로우 정책이 적용됩니다. 하위 설정으로 더 엄격한 상위 정책을 완화할 수 없습니다. 정책 변경은 새로 생성된 스캔에 적용되며, 이전 행은 생성 시 지정된 보존 설정을 유지합니다.

## 참고

- 바코드 검증에는 선명한 **뒷면** 이미지가 필요합니다. 앞면만 업로드하면 바코드 단계가 건너뛰어지거나 **`unreadable`** 로 표시됩니다.
- 크레딧 사용량은 **SmartScan / smartENROLL** 기능 설정(클라이언트 패널 또는 Postman)을 따릅니다. [Smart Scan 개요](/verifik-ko/smart-scan)를 참조하세요.
- 프로젝트에서 활성화한 경우 호스팅 문서 촬영에서도 바코드 검증을 실행할 수 있습니다. [앱 등록 문서 검증](/verifik-ko/resources/document-validations/create-an-app-registration-document-validation#colombian-cedula-barcode)을 참조하세요.

일반 텍스트 Markdown 레퍼런스

### 엔드포인트

```
POST https://api.verifik.co/v2/ocr/scan-agent
```

- 헤더: `Content-Type: application/json`, `Authorization: Bearer <token>`
- 본문 매개변수: `image`, `backImage`, `documentType`, `template`, `project`, `projectFlow`, `documentValidationId`, `colombianBarcodeValidation`, `barcodeReadAttempts`.
