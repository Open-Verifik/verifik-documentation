# 콜롬비아 — 통합 회사 정보 (SIIS)

> NIT 또는 회사명으로 Supersociedades SIIS 신고를 읽습니다. SIIS에 없으면 found가 false인 HTTP 200입니다.
> Canonical docs: https://docs.verifik.co/verifik-ko/business-validation/colombia-siis/

**SIIS** 조회는 Supersociedades가 감독하는 회사 신고를 읽습니다. NIT 또는 회사명을 보냅니다. 신고가 있으면 `found`는 true이고, SIIS에 없으면 false입니다. 그 단순 미검출은 HTTP 200이며 상태는 `NO REGISTRADA EN SIIS SUPERSOCIEDADES`입니다. 도산 경보는 `inLiquidationOrReorganization`을 봅니다.

## 응답에 포함되는 값

- `found`와 `inLiquidationOrReorganization`
- `ciiu`, 부문, 도시
- 신고가 있으면 `financialSummary`
- 단순 미검출이면 빈 `filings`

## 사용 사례

- 신용을 주기 전에 최신 SIIS 신고를 가져옵니다.
- 이미 회생 중인 회사를 표시합니다.
- SIIS에 없음을 404가 아닌 200으로 기록합니다.

---

## API 레퍼런스

### Endpoint

```http
GET https://api.verifik.co/v2/co/supersociedades/siis
```

신고에는 `status`, `ciiu`, 주소, `financialSummary`, `filings`가 있습니다. `found`가 false이면 SIIS에 없습니다. 둘 다 HTTP 200입니다.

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
| `businessName` | string | **조건부** | `INDUSTRIAS EJEMPLO SAS` | 이름. 2–200자. 별칭 `companyName`, `fullName`. 번호가 없으면 필수. |
| `documentType` | string | 아니오 | `NIT` | 선택: `NIT`, `CC`, `CE`, `PAS`, `TI`. |

---

### Request

#### Node.js / JavaScript

```javascript
import axios from "axios";

const options = {
  method: "GET",
  url: "https://api.verifik.co/v2/co/supersociedades/siis",
  params: {
    documentNumber: "900673447",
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

url = "https://api.verifik.co/v2/co/supersociedades/siis"
headers = {
    "Accept": "application/json",
    "Authorization": "Bearer <your_token>",
}
params = {
    "documentNumber": "900673447",
}

response = requests.get(url, headers=headers, params=params)
print(response.json())
```

#### cURL

```bash
curl -X GET "https://api.verifik.co/v2/co/supersociedades/siis?documentNumber=900673447" \
  -H "Accept: application/json" \
  -H "Authorization: Bearer <your_token>"
```

---

### Response

#### 200 (레코드 있음)

```json
{
  "data": {
    "documentNumber": "900673447",
    "businessName": "EJEMPLO SAS",
    "found": true,
    "status": "ACTIVA",
    "inLiquidationOrReorganization": false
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
    "found": false,
    "status": "NO REGISTRADA EN SIIS SUPERSOCIEDADES",
    "filings": []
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

- NIT 또는 이름을 보냅니다.
- `found` false는 성공한 단순 미검출입니다.
- 그 본문을 HTTP 404로 매핑하지 않습니다.
- `Authorization` 헤더에 Bearer JWT를 보냅니다.
- JSON 예시는 필드 모양입니다. 실제 호출은 보낸 값의 레코드를 반환합니다.
- 캐시 우회 플래그는 보내지 않습니다. 이 페이지는 클라이언트 파라미터만 설명합니다.

---

## 샌드박스

| 시나리오 | 파라미터 | 결과 |
| :--- | :--- | :--- |
| 원천에 기록 있음 | `documentNumber: "900673447"` | 일치하면 200이고 found는 true. |
| 필수 값 누락 | Omit number and name | 검색 값이 없으면 409. |
| 알 수 없는 값 | `documentNumber: "800000111"` | 단순히 없으면 200이고 found는 false. 404가 아닙니다. |

401 when the bearer token is missing or rejected.
