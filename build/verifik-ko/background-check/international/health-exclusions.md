# 미국 의료 부문 배제 명단(HHS OIG LEIE)

> 미국 HHS Office of Inspector General의 List of Excluded Individuals and Entities(LEIE)에서 의료 제공자와 기관을 조회합니다.
> Canonical docs: https://docs.verifik.co/verifik-ko/background-check/international/health-exclusions/

### Endpoint

**GET** `https://api.verifik.co/v2/health-exclusions`

미국 HHS Office of Inspector General의 List of Excluded Individuals and Entities(LEIE)에서 의료 제공자와 기관을 조회합니다.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `fullName` | `string` | Conditional | — | 검색할 의료 제공자의 전체 이름 또는 회사명. 문서 매개변수를 제공하지 않으면 필수입니다. Example: `MARIA ELENA LOPEZ GARCIA`. |
| `documentNumber` | `string` | Conditional | — | National Provider Identifier(NPI), 납세자 번호 또는 신분증 번호. fullName을 제공하지 않으면 필수입니다. |
| `documentType` | `string` | No | `CC` | 문서 유형(예: NPI, EIN, PAS, CC). 기본값: CC. |

### Example Query

```json
{
  "fullName": "MARIA ELENA LOPEZ GARCIA"
}
```

### Sample Responses

#### 200 (Exclusion Record Found)

```json
{
  "data": {
    "fullName": "MARIA ELENA LOPEZ GARCIA",
    "firstName": "MARIA",
    "lastName": "LOPEZ GARCIA",
    "foundInHealthExclusions": true,
    "details": {
      "id": "us-hhs-10000001",
      "name": "MARIA ELENA LOPEZ GARCIA",
      "schema": "Person",
      "aliases": "LOPEZ GARCIA, MARIA ELENA",
      "birthDate": "1980-05-15",
      "addresses": "123 Federal Way, Miami, FL 33101",
      "identifiers": "NPI:10000001",
      "sanctions": "1128(a)(1) - Conviction of program-related crimes",
      "firstSeen": "2016-07-20",
      "lastSeen": "2024-01-01"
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
    "foundInHealthExclusions": false,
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

**List of Excluded Individuals and Entities(LEIE)** 는 Social Security Act 제1128조 및 제1156조에 따라 **U.S. Department of Health and Human Services Office of Inspector General(HHS OIG)** 이 관리합니다.

LEIE에 등재된 의료인, 의원, 약국, 청구 대행사는 Medicare, Medicaid, TRICARE를 포함한 연방 의료 프로그램에 참여하거나 지급금을 받을 수 없습니다. 제외 대상자를 고용하거나 계약하면 의료 기관은 의무적인 민사 금전 제재(Civil Monetary Penalties, CMP)를 받을 수 있습니다.

---

## API 참조

### 사용 사례

- **의료 제공자 자격 심사:** 의사, 간호사, 전문의, 행정 직원을 온보딩 전과 재직 중 정기적으로 스크리닝하세요.
- **공급업체 스크리닝:** 의료기기 공급업체, 약국, 청구 대행사가 연방 의료 프로그램에 비용을 청구할 자격이 있는지 확인하세요.
- **규제상 CMP 제재 예방:** 연방 제외 대상 의료 기관과 계약하여 발생하는 법적 제재를 방지하세요.

---

## 샌드박스 테스트

| 대상자 쿼리 | 엔드포인트 | 예상 결과 |
| :--- | :--- | :--- |
| 홀수 문서 `10000001` | `/v2/health-exclusions` | 제외 기록 발견(`foundInHealthExclusions: true`). |
| 짝수 문서 `10000002` | `/v2/health-exclusions` | 일치 기록 없음(`foundInHealthExclusions: false`). |

일반 텍스트 Markdown 레퍼런스

### 엔드포인트

```
GET https://api.verifik.co/v2/health-exclusions
```

- 쿼리 매개변수: `fullName`, `documentNumber`, `documentType`
