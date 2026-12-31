# 글로벌 — 법인 식별 기호(GLEIF LEI)

> 20자리 ISO 17442 LEI 등록부를 통해 전 세계 법인, 모회사 관계, 국제 규제 식별자를 확인합니다.
> Canonical docs: https://docs.verifik.co/verifik-ko/business-validation/world-gleif-lei/

### Endpoint

**GET** `https://api.verifik.co/v2/world/lei`

20자리 ISO 17442 LEI 코드, 현지 사업자 등록 번호, 법인명 또는 관할권으로 국제적으로 검증된 법인을 조회합니다.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `lei` | `string` | Conditional | — | 20자리 영숫자 ISO 17442 Legal Entity Identifier(예: 5493006MHB84DD0ZWV18). 다른 기준을 제공하지 않으면 필수입니다. |
| `companyName` | `string` | Conditional | — | 검색할 법적 기업명(예: ALPHABET INC.). |
| `registrationNumber` | `string` | No | — | 현지 기업 등록부 또는 상공회의소 번호(예: 5786925). |
| `countryCode` | `string` | No | — | 관할권의 두 글자 ISO 3166-1 alpha-2 국가 코드(예: US, GB, DE). |

### Example Query

```json
{
  "lei": "5493006MHB84DD0ZWV18"
}
```

### Sample Responses

#### 200 (Active LEI Record)

```json
{
  "data": {
    "lei": "5493006MHB84DD0ZWV18",
    "businessName": "ALPHABET INC.",
    "status": "ACTIVE",
    "jurisdiction": "US-DE",
    "registrationNumber": "5786925",
    "legalAddress": {
      "addressLine1": "1600 Amphitheatre Parkway",
      "city": "Mountain View",
      "region": "CA",
      "postalCode": "94043",
      "country": "US"
    },
    "headquartersAddress": {
      "addressLine1": "1600 Amphitheatre Parkway",
      "city": "Mountain View",
      "region": "CA",
      "postalCode": "94043",
      "country": "US"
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
  "message": "At least one search parameter (lei, companyName, or registrationNumber) must be supplied."
}
```

#### 404 (Not Found)

```json
{
  "code": "NotFound",
  "message": "No entity found matching the specified LEI identifier."
}
```

#### 500 (Internal Server Error)

```json
{
  "code": "InternalServerError",
  "message": "The official global corporate registry is temporarily unavailable. Please retry shortly."
}
```

**Global Legal Entity Identifier(LEI) API**는 국제 표준 **ISO 17442**에 따라 Global Legal Entity Identifier Foundation(GLEIF)이 관리하는 전 세계 기업 등록부를 조회합니다.

200개 이상의 관할권에서 국제 금융 거래 상대방, 다국적 기업, 자회사, 기관 거래 법인을 확인하여 Dodd-Frank, EMIR, MiFID II, 바젤 III 등 전 세계 금융 의무 규정을 충족하세요.

---

## API 참조

### 참고

- **ISO 17442 구조:** LEI 코드는 20자리 영숫자 문자열로, Local Operating Unit(LOU)을 식별하는 4자, 예약 문자 2자(`00`), 법인 식별자 12자, 검증 숫자 2자리(모듈로 97)로 구성됩니다.
- **관할권 ISO 코드:** `jurisdiction` 문자열은 해당되는 경우 ISO 3166-2 하위 행정구역 코드를 사용합니다(예: 미국 델라웨어주는 `US-DE`).
- **연간 갱신 감사:** Legal Entity Identifier는 등록자가 매년 갱신해야 합니다. `status` 필드는 공식 글로벌 기업 등록부에서의 현재 유효 상태를 나타냅니다.

---

## 샌드박스 테스트

샌드박스 모드에서 다음 테스트 매개변수를 사용하면 운영 크레딧을 소모하지 않고 각 응답 시나리오를 시뮬레이션할 수 있습니다:

| 시나리오 | 전달할 매개변수 | 예상 HTTP 상태 및 결과 |
| :--- | :--- | :--- |
| **활성 법인(20자리 LEI 기준)** | `lei: "5493006MHB84DD0ZWV18"` | `200 OK` — `businessName: "ALPHABET INC."`, `status: "ACTIVE"`, `jurisdiction: "US-DE"`, `registrationNumber: "5786925"` |
| **활성 법인(회사명 기준)** | `companyName: "ALPHABET INC."` | `200 OK` — `lei: "5493006MHB84DD0ZWV18"`, `businessName: "ALPHABET INC."` |
| **찾을 수 없음** | `lei: "00000000000000000000"` | `404 Not Found` — `code: "NotFound"` |
| **매개변수 누락** | `lei`, `registrationNumber`, `companyName` 모두 생략 | `409 Conflict` — `code: "MissingParameter"` |

일반 텍스트 Markdown 레퍼런스

### 엔드포인트

```
GET https://api.verifik.co/v2/world/lei
```

- 쿼리 매개변수: `lei`, `companyName`, `registrationNumber`, `countryCode`
