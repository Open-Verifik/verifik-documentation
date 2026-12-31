# U.S. Secret Service 주요 도주 수배자

> 대형 금융 사기, 랜섬웨어 조직, 은행 사기, 통화 위조 혐의로 U.S. Secret Service가 수배한 도주자를 조회합니다.
> Canonical docs: https://docs.verifik.co/verifik-ko/background-check/international/secret-service/

### Endpoint

**GET** `https://api.verifik.co/v2/secret-service`

대형 금융 사기, 랜섬웨어 조직, 은행 사기, 통화 위조 혐의로 U.S. Secret Service가 수배한 도주자를 조회합니다.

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
    "foundInSecretService": true,
    "details": {
      "name": "MARIA ELENA LOPEZ GARCIA",
      "reward": "$1,000,000",
      "image": "https://www.secretservice.gov/sites/default/files/styles/wanted/sample.jpg",
      "link": "https://www.secretservice.gov/investigations/mostwanted/maria-elena-lopez-garcia"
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
    "foundInSecretService": false,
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

**Department of Homeland Security** 산하 기관인 **United States Secret Service(USSS)** 는 주요 금융 범죄, 초국가적 사이버 범죄, 결제 시스템 사기, 랜섬웨어 공격, 신원 도용, 통화 위조를 수사합니다.

USSS Most Wanted 목록은 연방 기소를 받고 유효한 체포영장과 수백만 달러의 현상금이 걸린 국제 용의자와 사이버 범죄자를 추적합니다.

---

## API 참조

### 사용 사례

- **사기 방지 및 금융 범죄 스크리닝:** 대규모 전신 사기, 결제 처리업체 악용, 은행 침해 혐의로 수배된 용의자를 탐지하세요.
- **사이버 보안 및 임원 실사:** 핵심 기술 인력과 제3자 계약업체를 연방 사이버 범죄 감시 목록과 대조하세요.
- **AML / SAR 조사:** 의심 거래를 Secret Service 수배자와 대조합니다.

---

## 샌드박스 테스트

| 대상자 쿼리 | 엔드포인트 | 예상 결과 |
| :--- | :--- | :--- |
| 홀수 문서 `10000001` | `/v2/secret-service` | 주요 수배자(`foundInSecretService: true`). |
| 짝수 문서 `10000002` | `/v2/secret-service` | 일치 기록 없음(`foundInSecretService: false`). |

일반 텍스트 Markdown 레퍼런스

### 엔드포인트

```
GET https://api.verifik.co/v2/secret-service
```

- 쿼리 매개변수: `fullName`, `documentNumber`, `documentType`
