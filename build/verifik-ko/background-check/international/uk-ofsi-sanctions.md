# 영국 OFSI 통합 제재 명단

> 브렉시트 이후 SAMLA 제재 준수를 위해 영국 Office of Financial Sanctions Implementation(OFSI) 및 FCDO 통합 명단을 조회합니다.
> Canonical docs: https://docs.verifik.co/verifik-ko/background-check/international/uk-ofsi-sanctions/

### Endpoint

**GET** `https://api.verifik.co/v2/ofsi`

브렉시트 이후 SAMLA 제재 준수를 위해 영국 Office of Financial Sanctions Implementation(OFSI) 및 FCDO 통합 명단을 조회합니다.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `fullName` | `string` | Conditional | — | 대상자 또는 기업 이름(예: ROMAN ABRAMOVICH). Example: `ROMAN ARKADYEVICH ABRAMOVICH`. |
| `documentNumber` | `string` | Conditional | — | 여권, 국가 신분증 또는 회사 등록 번호. |
| `documentType` | `string` | No | — | 문서 유형(예: PAS, CC). |

### Example Query

```json
{
  "fullName": "ROMAN ARKADYEVICH ABRAMOVICH"
}
```

### Sample Responses

#### 200 (Designated Target Detected)

```json
{
  "data": {
    "fullName": "ROMAN ARKADYEVICH ABRAMOVICH",
    "firstName": "ROMAN",
    "lastName": "ABRAMOVICH",
    "foundInOFSI": true,
    "details": {
      "groupID": "14212",
      "name": "Roman Arkadyevich ABRAMOVICH",
      "nameNonLatinScript": "Роман Аркадьевич Абрамович",
      "regimeName": "Russia (Sanctions) (EU Exit) Regulations 2019",
      "sanctionsImposed": [
        "Asset freeze",
        "Disqualification from acting as a company director",
        "Trust services sanctions",
        "Travel ban"
      ],
      "individualOrEntity": "Individual",
      "dob": "1966-10-24",
      "nationality": "Russia, Israel, Portugal",
      "passportNumber": "4509******",
      "lastUpdated": "2026-04-12"
    }
  },
  "signature": {
    "dateTime": "2026-10-30 21:00:00",
    "message": "Certified by Verifik.co"
  }
}
```

#### 200 (Clean / Not Found)

```json
{
  "data": {
    "fullName": "DAVID WILLIAMS",
    "firstName": "DAVID",
    "lastName": "WILLIAMS",
    "foundInOFSI": false,
    "details": {}
  },
  "signature": {
    "dateTime": "2026-10-30 21:00:00",
    "message": "Certified by Verifik.co"
  }
}
```

#### 409 (Missing Parameters)

```json
{
  "code": "MissingParameter",
  "message": "Either fullName or documentNumber must be provided"
}
```

**HM Treasury** 산하의 **Office of Financial Sanctions Implementation(OFSI)** 은 **Sanctions and Anti-Money Laundering Act 2018(SAMLA)** 에 따라 영국에서 금융 제재를 이행하고 집행하는 법정 기관입니다.

영국의 금융 제재는 영국 영토와 영해 내의 모든 사람, 그리고 전 세계 어디에 있든 모든 영국인(영국 국민 및 영국에서 설립된 법인)에게 적용됩니다. 금융 제재 위반은 중대한 형사 범죄로, 최대 7년의 징역과 최대 £1 million(100만 파운드) 또는 위반 금액의 50%에 해당하는 민사 금전 제재를 받을 수 있습니다.

---

## 대상 영국 제재 체제

OFSI 통합 명단에는 여러 지정학적 및 주제별 제재 체제에 따라 지정된 8,900개 이상의 개인, 기업, 선박, 항공기가 포함됩니다:

- **지역별 제재:** 러시아, 벨라루스, 이란, 북한(DPRK), 시리아, 베네수엘라, 미얀마.
- **주제별 제재 체제:** 글로벌 반부패, 글로벌 인권(*Magnitsky 방식*), 대테러, 사이버, 화학무기, 허위 정보.

---

## API 참조

### 사용 사례

- **영국 및 파운드화 금융 거래:** GBP로 이루어지거나 영국 청산소를 거치는 결제, 대출, 에스크로 예치금이 지정 대상자와 관련되지 않도록 하세요.
- **기업 및 자산 자문:** 영국의 신탁 서비스 금지 규정을 준수하도록 실소유자와 신탁 수익자를 스크리닝하세요.
- **해상 및 항공 보험:** OFSI 지정 명단에 있는 선박과 항공기의 보험 인수를 방지하세요.

---

## 샌드박스 테스트

| 대상자 쿼리 | 예상 결과 |
| :--- | :--- |
| `ROMAN ABRAMOVICH` | 지정 대상자 일치(`foundInOFSI: true`, 자산 동결 및 이사 자격 박탈). |
| `DAVID WILLIAMS` | 일치 기록 없음(`foundInOFSI: false`). |

일반 텍스트 Markdown 레퍼런스

### 엔드포인트

```
GET https://api.verifik.co/v2/ofsi
```

- 쿼리 매개변수: `fullName`, `documentNumber`, `documentType`
