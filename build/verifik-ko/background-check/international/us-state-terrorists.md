# 미국 국무부 테러 지정

> 미국 Department of State의 Foreign Terrorist Organizations(FTO), Terrorist Exclusion List(TEL) 및 Executive Order 13224 지정 대상에서 조회합니다.
> Canonical docs: https://docs.verifik.co/verifik-ko/background-check/international/us-state-terrorists/

### Endpoint

**GET** `https://api.verifik.co/v2/us-terrorists`

미국 Department of State의 Foreign Terrorist Organizations(FTO), Terrorist Exclusion List(TEL) 및 Executive Order 13224 지정 대상에서 조회합니다.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `fullName` | `string` | Conditional | — | 단체명, 그룹명 또는 개인 조직원의 전체 이름(예: AL-QA'IDA). Example: `AL-QAIDA`. |
| `documentNumber` | `string` | Conditional | — | 여권 번호 또는 국가 등록 번호. |
| `documentType` | `string` | No | — | 문서 유형(예: PAS, CC). |

### Example Query

```json
{
  "fullName": "AL-QAIDA"
}
```

### Sample Responses

#### 200 (Designation Detected)

```json
{
  "data": {
    "fullName": "AL-QA'IDA",
    "foundInUSTerrorists": true,
    "totalMatches": 1,
    "details": {
      "name": "Al-Qa'ida",
      "type": "Organization",
      "designationTypes": [
        "Foreign Terrorist Organization (FTO)",
        "Specially Designated Global Terrorist (SDGT)",
        "Terrorist Exclusion List (TEL)"
      ],
      "aliases": [
        "The Base",
        "Islamic Army",
        "Qa'idat al-Jihad",
        "AQ"
      ],
      "legalBasis": "INA Section 219 / E.O. 13224",
      "designationDate": "1999-10-08",
      "remarks": "Designated for transnational terrorist acts and extremist militancy."
    }
  },
  "signature": {
    "dateTime": "2026-10-30 20:55:00",
    "message": "Certified by Verifik.co"
  }
}
```

#### 200 (Clean / Not Designated)

```json
{
  "data": {
    "fullName": "GLOBAL TRADING LLC",
    "foundInUSTerrorists": false,
    "totalMatches": 0,
    "details": {}
  },
  "signature": {
    "dateTime": "2026-10-30 20:55:00",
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

**U.S. Department of State**는 Department of Justice 및 Department of the Treasury와 협력하여 다음 법적 권한에 따라 국제 테러에 연루된 개인, 단체, 자선단체를 지정합니다:

1. **Foreign Terrorist Organizations(FTO)**: **Immigration and Nationality Act(INA) 제219조**에 따라 지정됩니다. 연방법(18 U.S.C. § 2339B)에 따라 누구든지 고의로 FTO에 물질적 지원이나 자원을 제공하는 것은 불법입니다.
2. **Specially Designated Global Terrorists(SDGT)**: **Executive Order 13224**에 따라 지정되며, 미국 관할권 내의 모든 재산과 재산상 이익이 동결됩니다.
3. **Terrorist Exclusion List(TEL)**: **USA PATRIOT Act** 제411조에 따라 만들어졌으며, 연관된 개인의 미국 입국을 금지합니다.

---

## API 참조

### 사용 사례

- **법정 CFT 규정 준수:** 연방 테러자금조달 방지 의무를 이행하고 18 U.S.C. § 2339B에 따른 무거운 형사 책임을 피하세요.
- **국제 결제 및 송금:** 지정된 테러 네트워크, 위장 조직, 불법 자선단체로의 불법 자금 흐름을 차단하세요.
- **방위, 항공우주 및 해운:** 물류 및 선박 용선 과정에서 지정된 조직에 화물 공간을 임대하지 않도록 하세요.

---

## 샌드박스 테스트

| 대상자 쿼리 | 예상 결과 |
| :--- | :--- |
| `AL-QAIDA` | 테러 조직 일치(`foundInUSTerrorists: true`, FTO / SDGT). |
| `GLOBAL TRADING LLC` | 일치 기록 없음(`foundInUSTerrorists: false`). |

일반 텍스트 Markdown 레퍼런스

### 엔드포인트

```
GET https://api.verifik.co/v2/us-terrorists
```

- 쿼리 매개변수: `fullName`, `documentNumber`, `documentType`
