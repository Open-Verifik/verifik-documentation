# 미국 — 운전면허증 바코드(AAMVA PDF417)

> 원시 바코드 문자열 또는 문서 뒷면 이미지에서 AAMVA 표준을 따르는 미국 운전면허증 PDF417 바코드를 파싱하고 검증합니다.
> Canonical docs: https://docs.verifik.co/verifik-ko/identity-validation/united-states/driver-license-barcode/

### Endpoint

**POST** `https://api.verifik.co/v2/usa/driver-license/barcode`

미국 운전면허증 뒷면 바코드의 페이로드 또는 이미지에서 구조화된 신원 데이터를 파싱하고 추출합니다.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `rawBarcode` | `string` | Conditional | — | 하드웨어 2D 바코드 스캐너 또는 클라이언트 SDK로 얻은 원시 ANSI/AAMVA PDF417 텍스트 문자열. backImage를 생략하면 필수입니다. |
| `backImage` | `string` | Conditional | — | 운전면허증 뒷면의 Base64 인코딩 이미지 문자열 또는 공개 HTTPS URL. rawBarcode를 생략하면 필수입니다. Example: `https://cdn.example.com/id-back-california.jpg`. |
| `licenseNumber` | `string` | No | — | 파싱 시 일치 여부를 확인하기 위한 예상 운전면허 번호. |
| `state` | `string` | No | — | 예상되는 미국 주의 2자리 우편 약어(예: CA, FL, NY, TX). |

### Example Request Body

```json
{
  "backImage": "https://cdn.example.com/id-back-california.jpg",
  "state": "CA"
}
```

### Sample Responses

#### 200 (Barcode Decoded Successfully)

```json
{
  "data": {
    "iin": "636014",
    "issuerName": "California",
    "state": "CA",
    "licenseNumber": "D1234567",
    "firstName": "JOHN",
    "middleName": "QUINCY",
    "lastName": "PUBLIC",
    "dateOfBirth": "1990-01-15",
    "age": 36,
    "expirationDate": "2028-01-15",
    "issueDate": "2023-01-15",
    "isExpired": false,
    "isRealIdCompliant": true,
    "address": {
      "street": "123 EL CAMINO REAL",
      "city": "SACRAMENTO",
      "state": "CA",
      "postalCode": "95814"
    },
    "licenseClass": "C",
    "endorsements": "NONE",
    "restrictions": "NONE",
    "sex": "M",
    "height": "5-10",
    "eyeColor": "BRO",
    "rawAamva": {
      "DCA": "C",
      "DCB": "NONE",
      "DCD": "NONE",
      "DBA": "20280115",
      "DCS": "PUBLIC",
      "DAC": "JOHN",
      "DAD": "QUINCY",
      "DBD": "20230115",
      "DBB": "19900115",
      "DBC": "1",
      "DAY": "BRO",
      "DAU": "070 in",
      "DAG": "123 EL CAMINO REAL",
      "DAI": "SACRAMENTO",
      "DAJ": "CA",
      "DAK": "958140000",
      "DAQ": "D1234567"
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
  "message": "Either rawBarcode or backImage must be provided."
}
```

#### 422 (Unprocessable Entity)

```json
{
  "code": "UnreadableBarcode",
  "message": "Could not detect or decode a valid AAMVA PDF417 barcode from the provided image. Please ensure sufficient lighting and focus."
}
```

#### 500 (Internal Server Error)

```json
{
  "code": "InternalServerError",
  "message": "An error occurred while processing the barcode data. Please retry."
}
```

**미국 운전면허증 바코드 API**는 미국 50개 주, 컬럼비아 특별구 및 미국령에서 발급한 운전면허증과 신분증 뒷면에 있는 PDF417 2차원 바코드를 디코딩, 표준화 및 검증합니다.

American Association of Motor Vehicle Administrators(**AAMVA**)의 Card Design Standard(CDS)를 준수하도록 설계된 이 API는 스캐너 원시 출력 또는 카메라 촬영 이미지에서 인적 사항, 문서 식별자, 만료일, REAL ID 준수 표시, 기계 판독용 데이터 하위 파일을 추출합니다.

---

## API 참조

### 참고

- **AAMVA 발급자 식별 번호(IIN):** 6자리 숫자 접두사는 공식 차량 관리 표준에 따라 발급 관할 지역을 나타냅니다(예: `636014`는 캘리포니아, `636010`은 플로리다, `636001`은 뉴욕).
- **REAL ID 확인:** `isRealIdCompliant: true`로 표시된 문서는 국내선 탑승 및 연방 건물 출입에 관한 REAL ID Act의 연방 법정 기준을 충족합니다.
- **나이 및 만료 계산:** 엔드포인트는 디코딩된 생년월일로 대상자의 나이를 자동 계산하고 현재 UTC 날짜를 기준으로 `isExpired` 불리언 상태를 실시간으로 산출합니다.

---

## 샌드박스 테스트

샌드박스 모드에서 다음 테스트 매개변수를 사용하면 운영 크레딧을 소모하지 않고 각 응답 시나리오를 시뮬레이션할 수 있습니다:

| 시나리오 | 전달할 매개변수 | 예상 HTTP 상태 및 결과 |
| :--- | :--- | :--- |
| **유효한 캘리포니아 REAL ID 바코드** | `licenseNumber: "D1234567"`, `state: "CA"`(또는 샘플 `rawBarcode`) | `200 OK` — `verdict: "decoded"`, `firstName: "JOHN"`, `lastName: "DOE"`, `iin: "636014"`, `issuerName: "California"`, `isRealIdCompliant: true` |
| **판독 불가 / 유효하지 않은 바코드** | `licenseNumber: "UNREADABLE"` or `rawBarcode: "INVALID"` | `404 Not Found` — `code: "NotFound"`, `message: "unreadable_barcode"` |
| **매개변수 누락** | `rawBarcode`, `backImage`, `licenseNumber` 생략 | `409 Conflict` — `code: "MissingParameter"` |

일반 텍스트 Markdown 레퍼런스

### 엔드포인트

```
POST https://api.verifik.co/v2/usa/driver-license/barcode
```

- 본문 매개변수: `rawBarcode`, `backImage`, `licenseNumber`, `state`
