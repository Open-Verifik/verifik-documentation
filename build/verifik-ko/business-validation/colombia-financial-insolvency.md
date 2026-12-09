# 콜롬비아 — 금융 회생과 청산

> 금융감독원 회생·청산 기록을 대조합니다. 단순 미검출은 inConcordatoOrLiquidation이 false인 HTTP 200입니다.
> Canonical docs: https://docs.verifik.co/verifik-ko/business-validation/colombia-financial-insolvency/

**금융 회생** 조회는 Superintendencia Financiera의 회생·청산 행을 읽습니다. NIT 또는 이름을 보냅니다. 절차가 있을 때만 `inConcordatoOrLiquidation`이 true입니다. 절차가 없어도 HTTP 200이고 플래그는 false입니다. 이 경로는 그 단순 미검출에 404를 쓰지 않습니다.

## 응답에 포함되는 값

- `inConcordatoOrLiquidation`
- `status`와 `entityType`
- 단순 미검출이면 빈 `matches`

## 사용 사례

- 이미 청산 중인 금융회사의 온보딩을 멈춥니다.
- 깨끗한 금융 조회를 200으로 보관합니다.
- NIT 또는 법인명으로 검색합니다.

---

## API 레퍼런스

### Endpoint

```http
GET https://api.verifik.co/v2/co/superfinanciera/concordatos
```

일치에는 `status`, `entityType`, true인 `inConcordatoOrLiquidation`이 있습니다. 단순 미검출은 HTTP 200이고 플래그는 false입니다.

### Headers

| 이름 | 값 | 설명 |
| :--- | :--- | :--- |
| Content-Type | `application/json` | 요청 형식 |
| Accept | `application/json` | 응답 형식 |
| Authorization | `Bearer <token>` | 클라이언트 JWT |

### Parameters

| 이름 | 유형 | 필수 | 예시 | 설명 |
| :--- | :--- | :--- | :--- | :--- |
| `documentNumber` | string | **조건부** | `900123456` | NIT 또는 번호. 별칭 `nit`. 이름이 없으면 필수. |
| `businessName` | string | **조건부** | `EJEMPLO SAS` | 이름. 별칭 `companyName`, `fullName`. 번호가 없으면 필수. |
| `documentType` | string | 아니오 | `NIT` | 선택: `NIT`, `CC`, `CE`, `PAS`, `TI`. |

---

### Request

#### Node.js / JavaScript

```javascript
import axios from "axios";

const options = {
  method: "GET",
  url: "https://api.verifik.co/v2/co/superfinanciera/concordatos",
  params: {
    documentNumber: "860000001",
  },
  headers: {
    Accept: "application/json",
    Authorization: "Bearer <your_token>",
  },
};

try {
  const { data } = await axios.request(options);
  console.log(data);
} catch (error) {
  console.error(error.response ? error.response.data : error.message);
}
```

#### Python

```python
import requests

url = "https://api.verifik.co/v2/co/superfinanciera/concordatos"
headers = {
    "Accept": "application/json",
    "Authorization": "Bearer <your_token>",
}
params = {
    "documentNumber": "860000001",
}

response = requests.get(url, headers=headers, params=params)
print(response.json())
```

#### cURL

```bash
curl -X GET "https://api.verifik.co/v2/co/superfinanciera/concordatos?documentNumber=860000001" \
  -H "Accept: application/json" \
  -H "Authorization: Bearer <your_token>"
```

---

### Response

#### 200 (레코드 있음)

```json
{
  "data": {
    "documentNumber": "860000001",
    "businessName": "FINANCIERA EJEMPLO SA",
    "inConcordatoOrLiquidation": true,
    "status": "EN LIQUIDACION FORZOSA ADMINISTRATIVA",
    "entityType": "Sociedad comisionista"
  },
  "signature": {
    "dateTime": "November 27, 2026 12:00 PM",
    "message": "Certified by Verifik.co"
  }
}
```

#### 409 (파라미터 누락)

```json
{
  "code": "MissingParameter",
  "message": "missing parameter"
}
```

#### 200 (일치 없음)

```json
{
  "data": {
    "documentNumber": "800000111",
    "matches": [],
    "inConcordatoOrLiquidation": false,
    "status": "ACTIVA / SIN PROCESO DE CONCORDATO O LIQUIDACION"
  },
  "signature": {
    "dateTime": "November 27, 2026 12:00 PM",
    "message": "Certified by Verifik.co"
  }
}
```

#### 401 (인증 실패)

```json
{
  "code": "UNAUTHORIZED",
  "message": "Authentication required"
}
```

#### 500 (원천 사용 불가)

```json
{
  "code": "InternalServerError",
  "message": "The official source is temporarily unavailable. Please retry shortly."
}
```

---

### 참고

- 단순 미검출은 `inConcordatoOrLiquidation`이 false인 HTTP 200입니다.
- 번호 또는 이름을 보냅니다.
- 그 200을 404로 매핑하지 않습니다.
- `Authorization` 헤더에 Bearer JWT를 보냅니다.
- JSON 예시는 필드 모양입니다. 실제 호출은 보낸 값의 레코드를 반환합니다.
- 캐시 우회 플래그는 보내지 않습니다. 이 페이지는 클라이언트 파라미터만 설명합니다.

---

## 샌드박스

| 시나리오 | 파라미터 | 결과 |
| :--- | :--- | :--- |
| 원천에 기록 있음 | `documentNumber: "860000001"` | 일치하면 inConcordatoOrLiquidation가 true인 200. |
| 필수 값 누락 | Omit number and name | 검색 값이 없으면 409. |
| 알 수 없는 값 | `documentNumber: "800000111"` | inConcordatoOrLiquidation가 false인 200. 단순 미검출은 404가 아닙니다. |

401 when the bearer token is missing or rejected.
