# 미주개발은행(IDB) 제재

> 부패, 사기, 강압 행위로 미주개발은행 그룹의 제재를 받은 기업과 개인을 조회합니다.
> Canonical docs: https://docs.verifik.co/verifik-ko/background-check/international/iadb-sanctions/

### Endpoint

**GET** `https://api.verifik.co/v2/iadb-sanctions`

부패, 사기, 강압 행위로 미주개발은행 그룹의 제재를 받은 기업과 개인을 조회합니다.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `fullName` | `string` | Conditional | — | 검색할 기업 또는 개인의 전체 이름. 문서 매개변수를 제공하지 않으면 필수입니다. Example: `MARIA ELENA LOPEZ GARCIA`. |
| `documentNumber` | `string` | Conditional | — | 법인 납세자 번호 또는 국가 신분 번호. fullName을 제공하지 않으면 필수입니다. |
| `documentType` | `string` | No | `CC` | 문서 유형(예: NIT, EIN, CC, PAS). 기본값: CC. |

### Example Query

```json
{
  "fullName": "MARIA ELENA LOPEZ GARCIA"
}
```

### Sample Responses

#### 200 (Sanctions Record Found)

```json
{
  "data": {
    "fullName": "MARIA ELENA LOPEZ GARCIA",
    "firstName": "MARIA",
    "lastName": "LOPEZ GARCIA",
    "foundInIADB": true,
    "details": {
      "id": "NK-IADB-001",
      "name": "MARIA ELENA LOPEZ GARCIA",
      "schema": "LegalEntity",
      "aliases": "IADB SANCTIONED ALIAS",
      "countries": "us",
      "sanctions": "Sanctioned for Prohibited Practices - Fraud",
      "programs": "IDB-SANCTIONS",
      "firstSeen": "2022-06-01T00:00:00",
      "lastSeen": "2026-10-30T00:00:00"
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
    "foundInIADB": false,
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

**미주개발은행(IDB / BID)** 제재 명단에는 IDB가 자금을 지원한 활동과 관련하여 사기, 부패, 담합, 강압 등 금지된 행위로 IDB 그룹 제재위원회의 제재를 받은 기업과 개인이 포함됩니다.

IDB 그룹이 부과하는 제재에는 공개 참여 제한, 조건부 참여 제한 유예, 견책이 포함되며, 2010년 교차 참여 제한 협정을 통해 참여 다자개발은행(MDB) 전체에서 전 세계적으로 시행됩니다.

---

## API 참조

### 사용 사례

- **라틴아메리카 인프라 실사:** 라틴아메리카와 카리브해 지역 인프라 프로젝트에 입찰하는 시공사와 엔지니어링 회사를 스크리닝하세요.
- **교차 참여 제한 확인:** 컨소시엄이나 합작 투자 계약을 체결하기 전에 다자은행 제재 준수 여부를 확인하세요.
- **공급업체 청렴 프로그램:** 기관의 반부패 지침에 따른 공급업체 규정 준수의 자동 감사 기록을 유지하세요.

---

## 샌드박스 테스트

| 대상자 쿼리 | 엔드포인트 | 예상 결과 |
| :--- | :--- | :--- |
| 홀수 문서 `10000001` | `/v2/iadb-sanctions` | 제재 기록 발견(`foundInIADB: true`). |
| 짝수 문서 `10000002` | `/v2/iadb-sanctions` | 일치 기록 없음(`foundInIADB: false`). |

일반 텍스트 Markdown 레퍼런스

### 엔드포인트

```
GET https://api.verifik.co/v2/iadb-sanctions
```

- 쿼리 매개변수: `fullName`, `documentNumber`, `documentType`
