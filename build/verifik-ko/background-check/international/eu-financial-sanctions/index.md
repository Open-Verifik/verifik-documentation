# EU 통합 금융 제재(FSF)

> EEAS와 DG FISMA가 관리하는 유럽연합 통합 금융 제재 파일(FSF)에서 개인과 단체를 조회합니다.
> Canonical docs: https://docs.verifik.co/verifik-ko/background-check/international/eu-financial-sanctions/

### Endpoint

**GET** `https://api.verifik.co/v2/eu-financial-sanctions`

EEAS와 DG FISMA가 관리하는 유럽연합 통합 금융 제재 파일(FSF)에서 개인과 단체를 조회합니다.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `fullName` | `string` | Conditional | — | 검색할 전체 이름 또는 회사명. 문서 매개변수를 제공하지 않으면 필수입니다. Example: `MARIA ELENA LOPEZ GARCIA`. |
| `documentNumber` | `string` | Conditional | — | 문서 번호. fullName이 제공되지 않으면 필수입니다. |
| `documentType` | `string` | No | `CC` | 문서 유형(예: PAS, CC, DNI, NIT). 기본값: CC. |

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
    "foundInEUFinancialSanctions": true,
    "details": {
      "id": "NK-EU-FSF-001",
      "name": "MARIA ELENA LOPEZ GARCIA",
      "schema": "Person",
      "aliases": "EU SANCTIONS ALIAS",
      "birthDate": "1980-05-12",
      "countries": "eu",
      "addresses": "Rue de la Loi 175, 1048 Brussels, Belgium",
      "identifiers": "FSF-12345",
      "programs": "EU-GLOBAL",
      "sanctions": "Council Regulation (EU) 2020/1998",
      "firstSeen": "2020-12-07T00:00:00",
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
    "foundInEUFinancialSanctions": false,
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

**유럽연합 통합 금융 제재 데이터베이스(FSF)** 는 **유럽대외관계청(EEAS)** 과 금융안정·금융서비스·자본시장동맹 총국(**DG FISMA**)이 관리하는 공식 데이터베이스입니다.

자산 동결, 자금 또는 경제적 자원 제공 금지, 부문별 제한 등 이사회 규정에 따라 EU 금융 제재를 받는 모든 개인, 단체, 법인을 포함합니다.

---

## API 참조

### 사용 사례

- **의무적인 EU 제재 스크리닝:** 금융기관 전반에서 유럽연합의 자산 동결 명령과 무역 제한을 준수하세요.
- **무역 및 수출 실사:** 거래 파트너, 수하인, 구매자를 스크리닝하여 EU 제재 대상과의 금지된 거래를 방지하세요.
- **공급업체 및 기업 KYC:** 실소유자와 법인을 유럽의 제한 조치와 대조하세요.

---

## 샌드박스 테스트

| 대상자 쿼리 | 엔드포인트 | 예상 결과 |
| :--- | :--- | :--- |
| 홀수 문서 `10000001` | `/v2/eu-financial-sanctions` | 제재 기록 발견(`foundInEUFinancialSanctions: true`). |
| 짝수 문서 `10000002` | `/v2/eu-financial-sanctions` | 일치 기록 없음(`foundInEUFinancialSanctions: false`). |

일반 텍스트 Markdown 레퍼런스

### 엔드포인트

```
GET https://api.verifik.co/v2/eu-financial-sanctions
```

- 쿼리 매개변수: `fullName`, `documentNumber`, `documentType`
