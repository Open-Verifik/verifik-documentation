# 미국 — 운전면허증 바코드 교차 확인

> 디코딩한 AAMVA PDF417 바코드 데이터를 카드 앞면 OCR 또는 사용자가 신고한 신원 속성과 교차 확인하여 미국 운전면허증을 인증합니다.
> Canonical docs: https://docs.verifik.co/verifik-ko/identity-validation/united-states/driver-license-cross-check/

### Endpoint

**POST** `https://api.verifik.co/v2/usa/driver-license/cross-check`

사용자가 제공하거나 앞면 OCR로 얻은 신원 필드를 뒷면 AAMVA 바코드의 암호화 및 구조화된 페이로드와 대조합니다.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `licenseNumber` | `string` | Yes | — | 카드 앞면에 인쇄된 면허 또는 문서 번호(예: D1234567). |
| `firstName` | `string` | Yes | — | 대상자의 이름(예: JOHN). |
| `lastName` | `string` | Yes | — | 대상자의 성(예: DOE). |
| `backImage` | `string` | Conditional | — | 뒷면 바코드의 Base64 인코딩 이미지 또는 공개 HTTPS URL. rawBarcode를 생략하면 필수입니다. Example: `https://cdn.example.com/id-back-california.jpg`. |
| `rawBarcode` | `string` | Conditional | — | 원시 ANSI/AAMVA PDF417 바코드 텍스트 페이로드. backImage를 생략하면 필수입니다. |
| `dateOfBirth` | `string` | No | — | YYYY-MM-DD 형식의 생년월일(예: 1990-01-15). |
| `state` | `string` | No | — | 예상되는 미국 주의 2자리 약어(예: CA). |

### Example Request Body

```json
{
  "licenseNumber": "D1234567",
  "firstName": "JOHN",
  "lastName": "DOE",
  "dateOfBirth": "1990-01-15",
  "state": "CA",
  "backImage": "https://cdn.example.com/id-back-california.jpg"
}
```

### Sample Responses

#### 200 (Verified Match / Confirmed)

```json
{
  "data": {
    "verdict": "confirmed",
    "isAuthentic": true,
    "matchScore": 1,
    "fieldScores": {
      "licenseNumber": 1,
      "firstName": 1,
      "lastName": 1,
      "dateOfBirth": 1,
      "state": 1
    },
    "discrepancies": [],
    "barcodeData": {
      "iin": "636014",
      "issuerName": "California",
      "licenseNumber": "D1234567",
      "firstName": "JOHN",
      "lastName": "DOE",
      "dateOfBirth": "1990-01-15",
      "expirationDate": "2028-01-15",
      "isExpired": false,
      "isRealIdCompliant": true
    }
  },
  "signature": {
    "dateTime": "October 31, 2026 12:00 AM",
    "message": "Certified by Verifik.co"
  }
}
```

#### 200 (Discrepancy / Tampering Suspected)

```json
{
  "data": {
    "verdict": "discrepancy",
    "isAuthentic": false,
    "matchScore": 0.65,
    "fieldScores": {
      "licenseNumber": 1,
      "firstName": 0.3,
      "lastName": 1,
      "dateOfBirth": 0,
      "state": 1
    },
    "discrepancies": [
      {
        "field": "dateOfBirth",
        "expected": "1990-01-15",
        "barcodeValue": "1985-06-20",
        "message": "Date of birth in barcode does not match input value."
      },
      {
        "field": "firstName",
        "expected": "JOHN",
        "barcodeValue": "JONATHAN",
        "message": "First name variation exceeds similarity threshold."
      }
    ],
    "barcodeData": {
      "iin": "636014",
      "issuerName": "California",
      "licenseNumber": "D1234567",
      "firstName": "JONATHAN",
      "lastName": "DOE",
      "dateOfBirth": "1985-06-20",
      "expirationDate": "2028-01-15",
      "isExpired": false,
      "isRealIdCompliant": true
    }
  },
  "signature": {
    "dateTime": "October 31, 2026 12:00 AM",
    "message": "Certified by Verifik.co"
  }
}
```

#### 400 (Bad Request)

```json
{
  "code": "MissingParameter",
  "message": "licenseNumber, firstName, lastName, and either backImage or rawBarcode are required."
}
```

#### 500 (Internal Server Error)

```json
{
  "code": "InternalServerError",
  "message": "An error occurred while cross-referencing document fields. Please retry."
}
```

**미국 운전면허증 교차 확인 API**는 신분증 앞면의 데이터와 뒷면에 인코딩된 AAMVA PDF417 2D 바코드를 수학적으로 대조하여 실물 문서 위조와 합성 신원 조작을 방지합니다.

신원 사기에서는 범죄자가 앞면의 텍스트나 사진만 변경하고 뒷면 바코드는 그대로 두거나, 일치하지 않는 바코드를 위조하는 경우가 많습니다. 이 서비스는 면허 번호, 전체 이름, 생년월일, 발급 관할 지역, 만료일을 하위 필드별로 대조하여 결정론적 필드 일치 점수, 불일치 알림, 종합 진위 판정을 제공합니다.

---

## API 참조

### 참고

- **사기 및 변조 방어:** 공격자는 뒷면의 복잡한 2D 바코드를 다시 인코딩하지 않고 사진 편집 소프트웨어로 카드 앞면 정보(이름이나 연령 제한을 피하기 위한 출생 연도 등)만 변경하는 경우가 많습니다. 교차 확인은 이러한 앞면 단독 변조를 100% 잡아냅니다.
- **판정 분류:** `verdict` 속성은 모든 핵심 필드가 높은 신뢰도 임곗값을 충족하면 `"confirmed"`, 하나 이상의 주요 필드가 다르면 `"discrepancy"`, 뒷면 바코드 페이로드의 형식이 잘못되었거나 판독할 수 없으면 `"invalid_barcode"`가 됩니다.
- **결정론적 필드 점수:** `fieldScores`는 비교한 각 식별자에 대해 `0.0`(완전 불일치)부터 `1.0`(정규화 기준 완전 일치)까지의 세부 신뢰도 값을 제공합니다.

---

## 샌드박스 테스트

샌드박스 모드에서 다음 테스트 매개변수를 사용하면 운영 크레딧을 소모하지 않고 각 응답 시나리오를 시뮬레이션할 수 있습니다:

| 시나리오 | 전달할 매개변수 | 예상 HTTP 상태 및 결과 |
| :--- | :--- | :--- |
| **진본 일치 확인됨** | `licenseNumber: "D1234567"`, `firstName: "JOHN"`, `lastName: "DOE"`, `dateOfBirth: "1990-01-15"`, `state: "CA"` | `200 OK` — `verdict: "confirmed"`, `isAuthentic: true`, `matchScore: 1`, `discrepancies: []` |
| **변조 / 위조로 인한 불일치** | `licenseNumber: "TAMPERED999"`, `firstName: "JOHN"`, `lastName: "DOE"`, `state: "CA"` | `200 OK` — `verdict: "mismatch"`, `isAuthentic: false`, `discrepancies: ["licenseNumber"]` |
| **판독 불가 바코드** | `licenseNumber: "UNREADABLE"` | `404 Not Found` — `code: "NotFound"`, `message: "unreadable_barcode"` |
| **매개변수 누락** | 필수 앞면/바코드 필드 생략 | `409 Conflict` — `code: "MissingParameter"` |

일반 텍스트 Markdown 레퍼런스

### 엔드포인트

```
POST https://api.verifik.co/v2/usa/driver-license/cross-check
```

- 본문 매개변수: `licenseNumber`, `firstName`, `lastName`, `backImage`, `rawBarcode`, `dateOfBirth`, `state`
