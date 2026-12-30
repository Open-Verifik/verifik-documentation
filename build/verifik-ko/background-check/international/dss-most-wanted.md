# Diplomatic Security Service(DSS) 주요 지명수배자

> Rewards for Justice 프로그램의 현상금이 걸린 여권 위조, 비자 사기, 방첩, 테러 관련 수배 도주자와 용의자를 조회합니다.
> Canonical docs: https://docs.verifik.co/verifik-ko/background-check/international/dss-most-wanted/

### Endpoint

**GET** `https://api.verifik.co/v2/dss-most-wanted`

Rewards for Justice 프로그램의 현상금이 걸린 여권 위조, 비자 사기, 방첩, 테러 관련 수배 도주자와 용의자를 조회합니다.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `fullName` | `string` | Conditional | — | 검색할 개인의 전체 이름 또는 알려진 별칭. 문서 매개변수를 제공하지 않으면 필수입니다. Example: `MARIA ELENA LOPEZ GARCIA`. |
| `documentNumber` | `string` | Conditional | — | 문서 번호. fullName이 제공되지 않으면 필수입니다. |
| `documentType` | `string` | No | `CC` | 문서 유형 (예: PAS, CC, DNI). 기본값: CC. |

### Example Query

```json
{
  "fullName": "MARIA ELENA LOPEZ GARCIA"
}
```

### Sample Responses

#### 200 (Fugitive Record Found)

```json
{
  "data": {
    "fullName": "MARIA ELENA LOPEZ GARCIA",
    "firstName": "MARIA",
    "lastName": "LOPEZ GARCIA",
    "foundInDSS": true,
    "details": {
      "id": 10000001,
      "title": "MARIA ELENA LOPEZ GARCIA",
      "link": "https://rewardsforjustice.net/rewards/maria-elena-lopez-garcia",
      "slug": "maria-elena-lopez-garcia",
      "summary": "Wanted by DSS Rewards for Justice for transnational criminal violations."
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
    "foundInDSS": false,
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

**Diplomatic Security Service(DSS)** 는 **U.S. Department of State**의 법 집행 및 보안 기관입니다. DSS는 국제 여권 및 비자 사기, 밀입국 알선, 방첩, 국제 테러 등 외교 안보를 위협하는 초국가적 범죄를 수사합니다.

Department of State는 **Rewards for Justice(RFJ)** 프로그램을 통해 주요 국제 도주자의 체포나 유죄 판결로 이어지는 정보에 상당한 금전적 보상을 제공합니다.

---

## API 참조

### 사용 사례

- **신원 확인 및 여행 심사:** 여권 변조, 비자 위조, 도난 신분증 사용이 의심되는 개인을 표시하세요.
- **고위험 신원 조회:** Rewards for Justice 프로그램에서 연방 현상금이 걸려 있는 대상을 식별하세요.
- **이민 및 온보딩 실사:** 외국인과 계약직 후보자를 국제 외교 안보 등록부와 대조하세요.

---

## 샌드박스 테스트

| 대상자 쿼리 | 엔드포인트 | 예상 결과 |
| :--- | :--- | :--- |
| 홀수 문서 `10000001` | `/v2/dss-most-wanted` | 기록 발견(`foundInDSS: true`). |
| 짝수 문서 `10000002` | `/v2/dss-most-wanted` | 일치 기록 없음(`foundInDSS: false`). |

일반 텍스트 Markdown 레퍼런스

### 엔드포인트

```
GET https://api.verifik.co/v2/dss-most-wanted
```

- 쿼리 매개변수: `fullName`, `documentNumber`, `documentType`
