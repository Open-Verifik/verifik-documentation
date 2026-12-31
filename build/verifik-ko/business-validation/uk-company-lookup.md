# 영국 — 기업 조회

> 공식 기업 등록부를 통해 영국 법인, 이사, 상태, LEI, 공고를 조회하고 확인합니다.
> Canonical docs: https://docs.verifik.co/verifik-ko/business-validation/uk-company-lookup/

### Endpoint

**GET** `https://api.verifik.co/v2/gb/company`

회사 등록 번호 또는 등록된 법인명으로 영국 공식 기업 등록부를 조회합니다.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `companyNumber` | `string` | Conditional | — | 8자리 영숫자 영국 회사 등록 번호(예: 00048839, SC123456, NI123456). companyName을 생략하면 필수입니다. |
| `companyName` | `string` | Conditional | — | 등록된 법인명(예: BARCLAYS PLC). companyNumber를 생략하면 필수입니다. |

### Example Query

```json
{
  "companyNumber": "00048839"
}
```

### Sample Responses

#### 200 (Company Found)

```json
{
  "data": {
    "companyNumber": "00048839",
    "businessName": "BARCLAYS PLC",
    "lei": "213800LBQA1Y9L22JB70",
    "status": "ACTIVE",
    "creationDate": "1896-07-20T00:00:00Z",
    "jurisdiction": "GB",
    "legalAddress": {
      "addressLine1": "1 Churchill Place",
      "locality": "London",
      "postalCode": "E14 5HP",
      "country": "United Kingdom"
    },
    "publicNotices": [
      {
        "date": "2024-05-10",
        "type": "ANNUAL_RETURN",
        "description": "Confirmation statement with updates"
      }
    ]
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
  "message": "Either companyNumber or companyName must be provided."
}
```

#### 404 (Not Found)

```json
{
  "code": "NotFound",
  "message": "No British corporate record found for the provided query."
}
```

#### 500 (Internal Server Error)

```json
{
  "code": "InternalServerError",
  "message": "The official corporate registry service is temporarily unavailable. Please retry shortly."
}
```

**영국 회사 조회 API**는 영국(Great Britain)의 공식 기업 등록부를 통해 잉글랜드, 웨일스, 스코틀랜드, 북아일랜드에서 설립된 기업을 확인합니다.

법적 상태, 8자리 회사 번호, Legal Entity Identifier(LEI), 설립일, 등록 사무소 주소, 공식 규제 신고 내역을 실시간으로 가져와 KYB 확인과 공급업체 스크리닝을 자동화하세요.

---

## API 참조

### 참고

- **회사 번호 정규화:** 표준 잉글랜드 회사 번호는 앞자리 0을 유지한 8자리 숫자입니다(예: `00048839`). 스코틀랜드 법인은 `SC`, 북아일랜드 회사는 `NI`, Limited Liability Partnership은 `OC`로 시작합니다.
- **글로벌 LEI 연동:** 가능한 경우 응답에는 MiFID II 및 EMIR에 따른 금융 보고 준수를 위해 해당 법인과 연결된 20자리 ISO 17442 Legal Entity Identifier(`lei`)가 함께 제공됩니다.
- **기업 신고 내역:** `publicNotices` 목록에는 공식 기업 등록부에 기록된 최신 확인 진술서, 회계 신고, 상태 변경이 포함됩니다.

---

## 샌드박스 테스트

샌드박스 모드에서 다음 테스트 매개변수를 사용하면 운영 크레딧을 소모하지 않고 각 응답 시나리오를 시뮬레이션할 수 있습니다:

| 시나리오 | 전달할 매개변수 | 예상 HTTP 상태 및 결과 |
| :--- | :--- | :--- |
| **활동 중인 영국 PLC(회사 번호 기준)** | `companyNumber: "00048839"` | `200 OK` — `businessName: "BARCLAYS PLC"`, `lei: "213800LBQA1Y9L22JB70"`, `status: "ACTIVE"`, 런던 주소 및 법정 공고 |
| **활동 중인 영국 PLC(이름 기준)** | `companyName: "BARCLAYS PLC"` | `200 OK` — `businessName: "BARCLAYS PLC"`, `companyNumber: "00048839"` |
| **찾을 수 없음** | `companyNumber: "99999999"` | `404 Not Found` — `code: "NotFound"` |
| **매개변수 누락** | `companyNumber`와 `companyName` 모두 생략 | `409 Conflict` — `code: "MissingParameter"` |

일반 텍스트 Markdown 레퍼런스

### 엔드포인트

```
GET https://api.verifik.co/v2/gb/company
```

- 쿼리 매개변수: `companyNumber`, `companyName`
