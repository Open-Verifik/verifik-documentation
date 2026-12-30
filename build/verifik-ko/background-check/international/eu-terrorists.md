# EU 테러리스트 제재(CP931)

> 테러 대응에 관한 유럽연합 공동 입장 2001/931/CFSP에 따라 지정된 개인과 단체를 조회합니다.
> Canonical docs: https://docs.verifik.co/verifik-ko/background-check/international/eu-terrorists/

### Endpoint

**GET** `https://api.verifik.co/v2/eu-terrorists`

테러 대응에 관한 유럽연합 공동 입장 2001/931/CFSP에 따라 지정된 개인과 단체를 조회합니다.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `fullName` | `string` | Conditional | — | 검색할 개인 또는 단체의 전체 이름. 문서 매개변수를 제공하지 않으면 필수입니다. Example: `MARIA ELENA LOPEZ GARCIA`. |
| `documentNumber` | `string` | Conditional | — | 문서 번호. fullName이 제공되지 않으면 필수입니다. |
| `documentType` | `string` | No | `CC` | 문서 유형 (예: PAS, CC, DNI). 기본값: CC. |

### Example Query

```json
{
  "fullName": "MARIA ELENA LOPEZ GARCIA"
}
```

### Sample Responses

#### 200 (Designation Found)

```json
{
  "data": {
    "fullName": "MARIA ELENA LOPEZ GARCIA",
    "firstName": "MARIA",
    "lastName": "LOPEZ GARCIA",
    "foundInEUTerrorists": true,
    "details": {
      "id": "NK-EU-TERR-001",
      "name": "MARIA ELENA LOPEZ GARCIA",
      "schema": "Person",
      "aliases": "TERRORIST ALIAS 1;TERRORIST ALIAS 2",
      "birthDate": "1975-01-01",
      "countries": "eu",
      "identifiers": "EU99887766",
      "programs": "EU-TERR",
      "sanctions": "Common Position 2001/931/CFSP",
      "firstSeen": "2020-01-01T00:00:00",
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
    "foundInEUTerrorists": false,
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

테러 대응에 관한 유럽연합의 제한 조치는 모든 EU 개인, EU 회원국 법률에 따라 설립된 법인, 유럽연합 내에서 이루어지는 모든 사업에 법적 구속력을 가집니다.

**EU 공동 입장 2001/931/CFSP**와 이사회 규정 (EC) No 2580/2001은 테러 행위에 연루된 개인, 단체, 법인을 대상으로 자산 동결과 자금 제공 금지를 시행하는 구체적인 제한 조치를 규정합니다.

---

## API 참조

### 사용 사례

- **제재 및 CTF 규정 준수:** 유럽연합의 테러자금조달 방지 규정과 자산 동결 의무를 준수하세요.
- **국제 결제 스크리닝:** SEPA 및 SWIFT 송금을 실행하기 전에 수취인과 송금인 이름을 스크리닝하세요.
- **고객 온보딩:** 지정된 테러 단체나 연관된 개인의 온보딩을 방지하세요.

---

## 샌드박스 테스트

| 대상자 쿼리 | 엔드포인트 | 예상 결과 |
| :--- | :--- | :--- |
| 홀수 문서 `10000001` | `/v2/eu-terrorists` | 지정 기록 발견(`foundInEUTerrorists: true`). |
| 짝수 문서 `10000002` | `/v2/eu-terrorists` | 일치 기록 없음(`foundInEUTerrorists: false`). |

일반 텍스트 Markdown 레퍼런스

### 엔드포인트

```
GET https://api.verifik.co/v2/eu-terrorists
```

- 쿼리 매개변수: `fullName`, `documentNumber`, `documentType`
