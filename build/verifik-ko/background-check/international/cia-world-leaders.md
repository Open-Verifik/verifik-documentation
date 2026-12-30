# CIA World Leaders — 국가원수 및 각료

> 정치적 주요 인물(PEP) 규정 준수를 위해 공식 Chiefs of State 디렉터리에서 전 세계 외국 국가원수, 각료, 중앙은행 총재를 조회합니다.
> Canonical docs: https://docs.verifik.co/verifik-ko/background-check/international/cia-world-leaders/

### Endpoint

**GET** `https://api.verifik.co/v2/cia-world-leaders`

정치적 주요 인물(PEP) 규정 준수를 위해 공식 Chiefs of State 디렉터리에서 전 세계 외국 국가원수, 각료, 중앙은행 총재를 조회합니다.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `fullName` | `string` | Conditional | — | 검색할 대상의 전체 이름(예: GUSTAVO PETRO). |
| `documentNumber` | `string` | Conditional | — | 문서 번호. documentType과 함께 제공하면 Verifik이 스크리닝 전에 시민의 이름을 확인합니다. |
| `documentType` | `string` | No | — | 문서 유형(예: CC, PAS). |
| `country` | `string` | No | — | 국가명 또는 ISO-2 코드로 필터링(예: Colombia, CO). |

### Example Query

```json
{
  "fullName": "GUSTAVO PETRO",
  "country": "Colombia"
}
```

### Sample Responses

#### 200 (PEP Detected)

```json
{
  "data": {
    "fullName": "GUSTAVO FRANCISCO PETRO URREGO",
    "firstName": "GUSTAVO FRANCISCO",
    "lastName": "PETRO URREGO",
    "foundInWorldLeaders": true,
    "totalMatches": 1,
    "details": [
      {
        "name": "Gustavo PETRO Urrego",
        "country": "Colombia",
        "title": "President",
        "department": "Office of the President",
        "updatedAt": "2026-08-15"
      }
    ]
  },
  "signature": {
    "dateTime": "2026-10-30 20:35:00",
    "message": "Certified by Verifik.co"
  }
}
```

#### 200 (Not Found / Clean)

```json
{
  "data": {
    "fullName": "JOHN DOE",
    "firstName": "JOHN",
    "lastName": "DOE",
    "foundInWorldLeaders": false,
    "totalMatches": 0,
    "details": []
  },
  "signature": {
    "dateTime": "2026-10-30 20:35:00",
    "message": "Certified by Verifik.co"
  }
}
```

#### 409 (Missing Parameter)

```json
{
  "code": "MissingParameter",
  "message": "Either fullName or documentNumber must be provided"
}
```

**FATF 권고 12**에 따라 금융기관, 핀테크, 규제 대상 기관은 외국의 **정치적 주요 인물(PEP)**, 그 직계 가족 및 밀접한 관계자를 식별해야 합니다.

**Central Intelligence Agency(CIA)의 Chiefs of State and Cabinet Members of Foreign Governments** 디렉터리는 190개국 이상의 고위 정부 지도부에 대한 권위 있는 글로벌 정보를 제공하며, 국가원수, 총리, 각료, 중앙은행 총재, 외교 지도자를 수록합니다.

---

## API 참조

### 사용 사례

- **외국 PEP 스크리닝:** 고객 온보딩 시 고위험 정부 인사를 식별하여 강화된 실사(EDD) 조치를 적용하세요.
- **국제 금융 및 자산 관리:** 국제 거래에서 국부 자산 관리자, 재무장관, 중앙은행 지도부를 탐지하세요.
- **반부패 규정 준수(FCPA 및 UK Bribery Act):** 국영기업(SOE) 및 외국 공무원과 거래할 때의 위험을 줄이세요.

---

## 샌드박스 테스트

| 쿼리 값 | 국가 | 예상 결과 |
| :--- | :--- | :--- |
| `GUSTAVO PETRO` | `Colombia` | 외국 PEP 일치(`foundInWorldLeaders: true`, 직함: "President"). |
| `JOHN DOE` | 모두 | 일치 기록 없음(`foundInWorldLeaders: false`). |

일반 텍스트 Markdown 레퍼런스

### 엔드포인트

```
GET https://api.verifik.co/v2/cia-world-leaders
```

- 쿼리 매개변수: `fullName`, `documentNumber`, `documentType`, `country`
