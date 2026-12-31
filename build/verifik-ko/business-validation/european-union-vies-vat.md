# 유럽연합 — VIES VAT 검증

> 공식 유럽 VAT 정보 교환 시스템(VIES)에서 유럽연합 VAT 식별 번호를 실시간으로 검증합니다.
> Canonical docs: https://docs.verifik.co/verifik-ko/business-validation/european-union-vies-vat/

### Endpoint

**GET** `https://api.verifik.co/v2/eu/vat`

유럽 세무 당국의 공식 등록부를 조회하여 EU VAT 식별 번호의 유효성과 활성 등록 상태를 확인합니다.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `countryCode` | `string` | Yes | — | 회원국의 2자리 ISO 국가 코드(예: IE, FR, ES, DE, IT, NL, XI). |
| `vatNumber` | `string` | Yes | — | 국가 코드 접두사를 제외한 VAT 식별 번호(예: 6388047V). |

### Example Query

```json
{
  "countryCode": "IE",
  "vatNumber": "6388047V"
}
```

### Sample Responses

#### 200 (Active VAT Number)

```json
{
  "data": {
    "valid": true,
    "countryCode": "IE",
    "vatNumber": "6388047V",
    "fullVatNumber": "IE6388047V",
    "businessName": "GOOGLE IRELAND LIMITED",
    "address": "3RD FLOOR, GORDON HOUSE, BARROW STREET, DUBLIN 4",
    "status": "ACTIVE"
  },
  "signature": {
    "dateTime": "October 31, 2026 12:00 AM",
    "message": "Certified by Verifik.co"
  }
}
```

#### 200 (Invalid / Inactive VAT Number)

```json
{
  "data": {
    "valid": false,
    "countryCode": "IE",
    "vatNumber": "0000000X",
    "fullVatNumber": "IE0000000X",
    "businessName": null,
    "address": null,
    "status": "INACTIVE"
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
  "code": "InvalidParameter",
  "message": "countryCode must be a valid 2-letter ISO EU country code (e.g., IE, FR, ES, DE, IT)."
}
```

#### 500 (Internal Server Error)

```json
{
  "code": "InternalServerError",
  "message": "The official European authority service is temporarily unavailable. Please retry shortly."
}
```

**유럽연합 VIES VAT 검증 API**는 27개 유럽연합 회원국 전체와 북아일랜드(`XI`)에 등록된 기업의 부가가치세(VAT) 식별 번호를 실시간으로 확인합니다.

이 엔드포인트는 공식 유럽 VAT 정보 교환 시스템을 조회하여 VAT 번호가 법적으로 유효한지 확인하고, 등록된 상호를 검증하며, 표준화된 회사 주소를 가져와 EU 역내 B2B 송장 발행, Know Your Business(KYB) 규정 준수, 조세 사기 예방을 지원합니다.

---

## API 참조

### 참고

- **EU 역내 면세:** EU 회원국 간 국제 거래에 0% VAT 역과세를 적용하려면 공식 유럽 당국을 통한 VAT 등록 검증이 의무적입니다.
- **국가 접두사 처리:** `countryCode`는 ISO 코드(예: `IE`)로, `vatNumber`는 국가 접두사 없이(예: `6388047V`) 제공하세요. API가 `fullVatNumber`를 자동으로 구성합니다.
- **북아일랜드 의정서:** EU 단일 시장 체제에서 상품을 거래하는 북아일랜드 기업은 특별 지역 코드 `XI`를 사용합니다.
- **국가별 데이터 보호:** 일부 회원국(독일, 스페인 등)에서는 별도의 양자 간 동의가 등록되어 있지 않으면 당국이 기업명과 주소를 공개하지 않을 수 있습니다.

---

## 샌드박스 테스트

샌드박스 모드에서 다음 테스트 매개변수를 사용하면 운영 크레딧을 소모하지 않고 각 응답 시나리오를 시뮬레이션할 수 있습니다:

| 시나리오 | 전달할 매개변수 | 예상 HTTP 상태 및 결과 |
| :--- | :--- | :--- |
| **유효한 EU VAT(아일랜드)** | `countryCode: "IE"`, `vatNumber: "6388047V"` | `200 OK` — `valid: true`, `businessName: "GOOGLE IRELAND LIMITED"`, `fullVatNumber: "IE6388047V"` |
| **유효한 EU VAT(프랑스)** | `countryCode: "FR"`, `vatNumber: "81775670417"` | `200 OK` — `valid: true`, `businessName: "SE LVMH MOET HENNESSY LOUIS VUITTON"`, `fullVatNumber: "FR81775670417"` |
| **찾을 수 없음 / 유효하지 않은 VAT** | `countryCode: "IE"`, `vatNumber: "999999999"` | `404 Not Found` — `code: "NotFound"`, VAT 기록을 찾을 수 없음 |
| **누락된 / 유효하지 않은 매개변수** | `countryCode` 또는 `vatNumber` 생략 | `409 Conflict` — `code: "MissingParameter"` |

일반 텍스트 Markdown 레퍼런스

### 엔드포인트

```
GET https://api.verifik.co/v2/eu/vat
```

- 쿼리 매개변수: `countryCode`, `vatNumber`
