# 세계은행 입찰 참가 제한 기업 및 개인

> 부패, 사기 또는 담합 행위로 세계은행이 자금을 지원하는 계약에서 배제된 공급업체, 계약업체, 개인을 조회합니다.
> Canonical docs: https://docs.verifik.co/verifik-ko/background-check/international/world-bank/

### Endpoint

**GET** `https://api.verifik.co/v2/world-bank`

부패, 사기 또는 담합 행위로 세계은행이 자금을 지원하는 계약에서 배제된 공급업체, 계약업체, 개인을 조회합니다.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `fullName` | `string` | Conditional | — | 검색할 회사명 또는 개인 이름. 문서 매개변수를 제공하지 않으면 필수입니다. Example: `MARIA ELENA LOPEZ GARCIA`. |
| `documentNumber` | `string` | Conditional | — | 세무 등록 ID 또는 국가 신분 번호. fullName을 제공하지 않으면 필수입니다. |
| `documentType` | `string` | No | `CC` | 문서 유형(예: NIT, EIN, CC, PAS). 기본값: CC. |

### Example Query

```json
{
  "fullName": "MARIA ELENA LOPEZ GARCIA"
}
```

### Sample Responses

#### 200 (Debarment Record Found)

```json
{
  "data": {
    "fullName": "MARIA ELENA LOPEZ GARCIA",
    "firstName": "MARIA",
    "lastName": "LOPEZ GARCIA",
    "foundInWorldBank": true,
    "details": {
      "supplierId": 999999,
      "name": "MARIA ELENA LOPEZ GARCIA",
      "type": "F",
      "country": "United States",
      "address": "1818 H Street NW, Washington, DC 20433",
      "debarFromDate": "2022-01-01",
      "debarToDate": "2027-01-01",
      "debarReason": "Fraudulent Practices",
      "ineligibilityStatus": "Debarred"
    }
  },
  "signature": {
    "dateTime": "2026-10-30 20:50:00",
    "message": "Certified by Verifik.co"
  }
}
```

#### 200 (Clean / Not Found)

```json
{
  "data": {
    "fullName": "JOHN DOE",
    "firstName": "JOHN",
    "lastName": "DOE",
    "foundInWorldBank": false,
    "details": {}
  },
  "signature": {
    "dateTime": "2026-10-30 20:50:00",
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

**World Bank Listing of Ineligible Firms & Individuals**에는 제재를 받아 세계은행 자금 지원 계약을 수주할 자격이 없다고 선언된 기업과 개인이 포함됩니다. 참여 제한은 사기, 부패, 담합, 강압 또는 방해 행위에 대해 세계은행 그룹 제재 절차에 따라 결정됩니다.

2010년 **Agreement for Mutual Enforcement of Debarment Decisions(다자간 교차 참여 제한 협정)** 에 따라, 1년을 초과하는 참여 제한은 참여 다자개발은행(IDB, ADB, EBRD, AfDB)이 상호 시행합니다.

---

## API 참조

### 사용 사례

- **조달 및 입찰 규정 준수:** 계약 낙찰 전에 입찰에 참여한 엔지니어링 회사와 컨설턴트가 다자간 참여 제한 대상이 아닌지 확인하세요.
- **다자간 금융 규정 준수:** 참여가 제한된 단체와의 하도급을 금지하는 국제 개발 프로젝트 지침을 준수하세요.
- **기업 공급업체 온보딩:** 공공사업 및 인프라 프로젝트의 글로벌 공급업체와 컨소시엄 파트너를 스크리닝하세요.

---

## 샌드박스 테스트

| 대상자 쿼리 | 엔드포인트 | 예상 결과 |
| :--- | :--- | :--- |
| 홀수 문서 `10000001` | `/v2/world-bank` | 참여 제한 기록 발견(`foundInWorldBank: true`). |
| 짝수 문서 `10000002` | `/v2/world-bank` | 일치 기록 없음(`foundInWorldBank: false`). |

일반 텍스트 Markdown 레퍼런스

### 엔드포인트

```
GET https://api.verifik.co/v2/world-bank
```

- 쿼리 매개변수: `fullName`, `documentNumber`, `documentType`
