# 미국 SEC 제재 및 집행 조치

> U.S. Securities and Exchange Commission의 집행 조치, 거래 정지, PAUSE 경보 목록에서 개인과 단체를 조회합니다.
> Canonical docs: https://docs.verifik.co/verifik-ko/background-check/international/sec-sanctions/

### Endpoint

**GET** `https://api.verifik.co/v2/sec`

*별칭 경로:* GET https://api.verifik.co/v2/sec-sanctions

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `fullName` | `string` | Conditional | — | 개인 이름(임원, 중개인, 자문가) 또는 등록 법인명. 문서 매개변수를 제공하지 않으면 필수입니다. Example: `MARIA ELENA LOPEZ GARCIA`. |
| `documentNumber` | `string` | Conditional | — | 납세자 식별 번호 또는 법인 등록 코드. fullName을 제공하지 않으면 필수입니다. |
| `documentType` | `string` | No | `CC` | 문서 유형(예: EIN, PAS, CC). 기본값: CC. |

### Example Query

```json
{
  "fullName": "MARIA ELENA LOPEZ GARCIA"
}
```

### Sample Responses

#### 200 (Enforcement Record Found)

```json
{
  "data": {
    "fullName": "MARIA ELENA LOPEZ GARCIA",
    "firstName": "MARIA",
    "lastName": "LOPEZ GARCIA",
    "foundInSEC": true,
    "details": {
      "id": "us-sec-10000001",
      "name": "MARIA ELENA LOPEZ GARCIA",
      "schema": "LegalEntity",
      "aliases": "LOPEZ GARCIA CAPITAL CORP",
      "addresses": "100 Wall Street, New York, NY",
      "phones": "+1-800-555-0199",
      "emails": "compliance@sample-sec-entity.com",
      "sanctions": "SEC PAUSE Alert and Enforcement Action",
      "dataset": "us_sec_pause",
      "firstSeen": "2019-02-14",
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
    "foundInSEC": false,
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

**U.S. Securities and Exchange Commission(SEC)** 은 투자자를 보호하고, 공정하고 질서 있으며 효율적인 시장을 유지하고, 자본 형성을 촉진하는 연방 규제 기관입니다.

SEC 집행 등록부는 민사 금지명령 소송, 행정 절차, 거래 정지, 그리고 미국에 등록 또는 인가되었다고 허위로 주장하는 단체를 식별하는 **PAUSE 목록**(*Public Alert: Unregistered Soliciting Entities*)을 추적합니다.

---

## API 참조

### 사용 사례

- **자본시장 실사:** 기관 온보딩 전에 증권 중개업자, 투자 자문가, 펀드 매니저를 스크리닝하세요.
- **투자자 보호:** SEC PAUSE 목록에 있는 미등록 단체의 투자 권유를 식별하세요.
- **M&A 임원 스크리닝:** 대상 회사의 임원과 이사에게 유효한 SEC 자격 박탈이나 저가주(penny stock) 거래 금지 처분이 없는지 확인하세요.

---

## 샌드박스 테스트

| 대상자 쿼리 | 엔드포인트 | 예상 결과 |
| :--- | :--- | :--- |
| 홀수 문서 `10000001` | `/v2/sec` | SEC 기록 발견(`foundInSEC: true`). |
| 짝수 문서 `10000002` | `/v2/sec` | 일치 기록 없음(`foundInSEC: false`). |

일반 텍스트 Markdown 레퍼런스

### 엔드포인트

```
GET https://api.verifik.co/v2/sec
```

- 쿼리 매개변수: `fullName`, `documentNumber`, `documentType`
