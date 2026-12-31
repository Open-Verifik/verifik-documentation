# 콜롬비아 — Cédula 바코드(PDF417)

> POST /v2/co/cedula/barcode를 통해 뒷면 이미지에서 콜롬비아 cédula 뒷면의 PDF417 바코드를 디코딩하고, 선택적으로 교차 확인합니다.
> Canonical docs: https://docs.verifik.co/verifik-ko/identity-validation/colombia/colombian-cedula-barcode/

### Endpoint

**POST** `https://api.verifik.co/v2/co/cedula/barcode`

앱 호스트에서도 동일한 경로를 사용합니다: POST https://verifik.app/v2/co/cedula/barcode.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `backImage` | `string` | Yes | — | cédula 뒷면의 base64(data: 접두사 포함 또는 미포함) 또는 이미지의 공개 HTTPS URL. 바코드가 잘 보이고 초점이 맞아야 합니다. Example: `https://example.com/sample-cedula-back.jpg`. |
| `documentType` | `string` | No | `s` | 문서 유형. 기본값은 CC입니다. |
| `documentNumber` | `string` | No | — | 교차 확인: 바코드 데이터와 비교할 NUIP / 문서 번호. |
| `firstName` | `string` | No | — | 교차 확인: 비교할 이름. |
| `lastName` | `string` | No | — | 교차 확인: 비교할 성. |
| `gender` | `string` | No | — | 교차 확인: 비교할 성별 코드 또는 라벨. |
| `dateOfBirth` | `string` | No | — | 교차 확인: 비교할 생년월일(해당 개인에 대해 저장한 형식과 동일하게 사용, 예: DD/MM/YYYY). |
| `bloodType` | `string` | No | — | 교차 확인: 비교할 혈액형. |
| `crossCheck` | `object` | No | — | 최상위 교차 확인 필드의 대안입니다. 동일한 키를 사용합니다: documentNumber, firstName, lastName, gender, dateOfBirth, bloodType. 둘 다 보내면 API가 병합하며, 본문에 명시된 필드가 우선합니다. |
| `barcodeReadAttempts` | `number` | No | `retry` | 이미지 판독이 어려울 때(빛 반사, 흐림) 내부 판독 시도 횟수의 선택적 상한. 생략하면 서비스의 기본 재시도 횟수를 사용합니다. |

### Example Request Body

```json
{
  "backImage": "https://example.com/sample-cedula-back.jpg",
  "documentType": "CC",
  "crossCheck": {
    "documentNumber": "1234567890",
    "firstName": "MARIA",
    "lastName": "LOPEZ GARCIA",
    "gender": "F",
    "dateOfBirth": "15/03/1992",
    "bloodType": "O+"
  }
}
```

### Sample Responses

#### 200 (decoded)

```json
{
  "data": {
    "verdict": "decoded",
    "attempts": 1,
    "decoded": {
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
    }
  },
  "signature": {
    "message": "Certified by Verifik.co",
    "dateTime": "October 21, 2026 2:30 PM"
  },
  "id": "BC9A2"
}
```

#### 200 (cross-check confirmed)

```json
{
  "data": {
    "verdict": "confirmed",
    "attempts": 2,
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
      "lastName": 0.97,
      "gender": 1,
      "dateOfBirth": 1,
      "bloodType": 1
    },
    "disagreements": []
  },
  "signature": {
    "message": "Certified by Verifik.co",
    "dateTime": "October 21, 2026 2:31 PM"
  },
  "id": "BC9A3"
}
```

#### 200 (cross-check mismatch)

```json
{
  "data": {
    "verdict": "mismatch",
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
      "lastName": 0.42
    },
    "disagreements": [
      "lastName"
    ]
  },
  "signature": {
    "message": "Certified by Verifik.co",
    "dateTime": "October 21, 2026 2:32 PM"
  },
  "id": "BC9A4"
}
```

#### 200 (unreadable)

```json
{
  "data": {
    "verdict": "unreadable",
    "attempts": 3,
    "reason": "Barcode could not be read from the supplied image."
  },
  "signature": {
    "message": "Certified by Verifik.co",
    "dateTime": "October 21, 2026 2:33 PM"
  },
  "id": "BC9A5"
}
```

#### 409

```json
{
  "code": "MissingParameter",
  "message": "backImage is required"
}
```

콜롬비아 *cédula de ciudadanía*(CC) **뒷면**에 인쇄된 **PDF417 바코드**를 읽습니다. 카드 뒷면 이미지를 이미 확보했고 바코드에서 기계 판독 가능한 신원 필드를 얻으려는 경우 이 엔드포인트를 사용하세요. 다른 곳(OCR, 사용자 입력 또는 이전의 `/v2/co/cedula` 조회)에서 수집한 값과 선택적으로 유사 일치 비교를 할 수 있습니다.

이는 Registraduría나 Procuraduría의 신원 조회가 **아닙니다**. 문서 번호로 공식 이름을 확인하려면 [콜롬비아 시민](/verifik-ko/identity-validation/colombia/colombian-citizen)(`GET/POST /v2/co/cedula`)을 사용하세요. SmartScan 플로우 내의 바코드 검증은 [Scan Agent — 콜롬비아 바코드](/verifik-ko/ocr-engines/scan-agent#colombian-barcode-validation)를 참고하세요.

:::important 사기 방지 및 문서 변조 탐지
이 엔드포인트는 **핵심적인 사기 방지 메커니즘**으로 특별히 설계되었습니다. 실제 사기 상황에서 범죄자는 흔히 cédula 앞면의 인쇄 텍스트나 사진을 변조하지만, 뒷면의 독자적인 2D PDF417 바코드는 위조하지 못합니다. 바코드를 앞면 OCR과 교차 확인하면 물리적 변조가 즉시 드러납니다(**`verdict: "mismatch"`**). 또한 바코드 자체를 변조하거나 번지게 하면 Reed-Solomon 오류 정정 코드워드가 손상되어 판독이 완전히 실패합니다(**`verdict: "unreadable"`**).

## 사기 방지: 변조된 Cédula 탐지 방법

콜롬비아 신원 사기에서 사기범이 유효한 2D 바코드를 처음부터 위조하는 경우는 드뭅니다. 대신 그래픽 소프트웨어나 물리적 변조를 통해 도난 또는 합성 카드 앞면의 인쇄 텍스트나 사진을 조작하는 것이 일반적입니다(예: 문서 번호 변경, 소지자 이름 교체).

### 두 가지 주요 공격 경로와 실패하는 이유

1. **앞면 변조(이름 또는 NUIP 변경)**
   - 사기범은 앞면 텍스트를 수정하지만 뒷면의 **PDF417 바코드는 그대로 남아** *Registraduría Nacional del Estado Civil*이 인코딩한 정당한 시민 데이터를 유지합니다.
   - `crossCheck`를 통해 앞면 OCR 값을 제공하거나 SmartScan / SmartEnroll에서 바코드 검증을 활성화하면, Verifik이 앞면 값을 디코딩된 바코드와 교차 대조합니다.
   - 불일치가 하나라도 있으면 **`verdict: "mismatch"`** 가 반환되고, 변조된 필드가 **`disagreements`** 에 정확히 표시됩니다(예: `["documentNumber", "firstName"]`). SmartEnroll과 호스팅 등록 플로우에서는 자동 온보딩이 즉시 중단되고 해당 기록이 수동 검증 대상(`NEEDS_MANUAL_VERIFICATION`)으로 표시됩니다.

2. **바코드 변조 또는 합성 바코드 삽입**
   - 사기범이 신원을 숨기거나 위조된 앞면에 맞추려고 바코드 매트릭스를 물리적으로 변형하거나 번지게 하거나 이어 붙이면 **PDF417 Reed-Solomon 오류 정정** 코드워드가 실패합니다.
   - 디코딩 엔진이 심볼을 복원하지 못하고 **`verdict: "unreadable"`** 와 `reason: "barcode_not_detected"`를 반환합니다.
   - 사기범이 임의의 바코드를 생성하려 해도 Verifik 파서가 Registraduría의 공식 바이트 구조를 검증합니다. 유효하지 않은 형식은 거부되거나 앞면 필드와 교차 확인할 때 `mismatch`로 처리됩니다.

> **TIP: 사기 방지 모범 사례**
자동 온보딩과 KYC 위험 평가에서는 항상 콜롬비아 Cédula의 **앞면**과 **뒷면** 이미지를 모두 촬영하세요. `verdict: "mismatch"` 결과는 변조, 위조 또는 사기 문서임을 나타내는 명확한 징후로 취급해야 합니다.

### 과금

- **HTTP 200** 응답은 `data.verdict`가 **`unreadable`** 인 경우를 포함하여 **과금됩니다**(서비스가 과금 대상 바코드 판독을 시도했기 때문입니다).
- **HTTP 409** 검증 오류(`backImage` 누락, 잘못된 페이로드 등)는 [청구 및 크레딧 사용 정책](/verifik-ko/legal/billing-policy)에 따라 과금되지 **않습니다**.
- 크레딧 사용량은 **설정된 기능별 요금**에 따라 달라집니다(클라이언트 패널, Postman 컬렉션 또는 계정 담당자에게서 확인). 이 페이지에는 고정 가격을 표시하지 않습니다.

### 참고

- PDF417 바코드가 완전히 보이는 **뒷면** 이미지를 사용하세요. 앞면만 촬영한 이미지는 **`unreadable`** 을 반환합니다.
- `backImage`는 다른 Verifik 비전 엔드포인트(예: [얼굴 감지](/verifik-biometrics-apis/liveness/face-detection))와 동일하게 **base64** 또는 **HTTPS URL** 형식을 받습니다.
- 교차 확인은 제공한 값을 바코드 페이로드와 비교할 뿐이며, 사용자를 대신해 `/v2/co/cedula`나 Registraduría를 호출하지 **않습니다**.
- 관련 문서: [콜롬비아 신분증 가이드](/verifik-ko/identity-validation/colombia/colombia-identity-documents-guide) · [SmartScan Scan Agent](/verifik-ko/ocr-engines/scan-agent) · [앱 등록 문서 검증](/verifik-ko/resources/document-validations/create-an-app-registration-document-validation).

일반 텍스트 Markdown 레퍼런스

### 엔드포인트

```
POST https://api.verifik.co/v2/co/cedula/barcode
```

- 본문 매개변수: `backImage`, `documentType`, `documentNumber`, `firstName`, `lastName`, `gender`, `dateOfBirth`, `bloodType`, `crossCheck`, `barcodeReadAttempts`
