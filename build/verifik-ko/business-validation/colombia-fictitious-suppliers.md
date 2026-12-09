# 콜롬비아 — 허위 또는 지급불능 공급자 (DIAN)

> 세법 제671조 DIAN 허위 또는 지급불능 공급자 목록에 NIT 또는 이름을 대조합니다.
> Canonical docs: https://docs.verifik.co/verifik-ko/business-validation/colombia-fictitious-suppliers/

**허위 또는 지급불능 공급자** 조회는 DIAN 제671조를 대조합니다. `documentNumber`(별칭 `nit`) 또는 `businessName`(별칭 `companyName`, `fullName`)을 보냅니다. 등재되면 `isFictitiousSupplier`가 true이고 결의가 포함됩니다. 단순히 없으면 HTTP 200이고 `isFictitiousSupplier`는 false입니다. 이 경로는 단순 미검출에 404를 쓰지 않습니다.

## 응답에 포함되는 값

- `isFictitiousSupplier` — DIAN이 등재할 때만 true
- 일치 시 `resolutionNumber`, `resolutionDate`, `publicationDate`
- 등재가 없으면 빈 `matches`
- `status` — 목록 문구 또는 미등재 문장

## 사용 사례

- DIAN이 허위 또는 지급불능으로 표시한 공급자를 막습니다.
- 단순 미검출을 플래그 false인 200으로 기록합니다.
- NIT 또는 법인명으로 검색합니다.

---

## API 레퍼런스

### Endpoint

```http
GET https://api.verifik.co/v2/co/dian/proveedores-ficticios
```

일치하면 `isFictitiousSupplier`는 true이고 `matches`에 결의 번호, 날짜, 세무서가 있습니다. 단순히 없으면 `isFictitiousSupplier`는 false입니다. 둘 다 HTTP 200입니다.

### Headers

| 이름 | 값 | 설명 |
| :--- | :--- | :--- |
| Content-Type | `application/json` | 요청 형식 |
| Accept | `application/json` | 응답 형식 |
| Authorization | `Bearer <token>` | 클라이언트 JWT |

### Parameters

| 이름 | 유형 | 필수 | 예시 | 설명 |
| :--- | :--- | :--- | :--- | :--- |
| `documentNumber` | string | **조건부** | `900123456` | NIT 또는 개인 번호. 4–25자. 별칭 `nit`. 이름을 보내지 않으면 필수입니다. |
| `businessName` | string | **조건부** | `INDUSTRIAS EJEMPLO SAS` | 상호 또는 법인명. 2–200자. 별칭 `companyName`, `fullName`. 번호를 보내지 않으면 필수입니다. |
| `documentType` | string | 아니오 | `NIT` | 선택. 값: `NIT`, `CC`, `CE`, `PAS`, `TI`. |

---

### Request

#### Node.js / JavaScript

```javascript
import axios from "axios";

const options = {
  method: "GET",
  url: "https://api.verifik.co/v2/co/dian/proveedores-ficticios",
  params: {
    documentNumber: "900123456",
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

url = "https://api.verifik.co/v2/co/dian/proveedores-ficticios"
headers = {
    "Accept": "application/json",
    "Authorization": "Bearer <your_token>",
}
params = {
    "documentNumber": "900123456",
}

response = requests.get(url, headers=headers, params=params)
print(response.json())
```

#### cURL

```bash
curl -X GET "https://api.verifik.co/v2/co/dian/proveedores-ficticios?documentNumber=900123456" \
  -H "Accept: application/json" \
  -H "Authorization: Bearer <your_token>"
```

---

### Response

#### 200 (레코드 있음)

```json
{
  "data": {
    "documentType": "NIT",
    "documentNumber": "900123456",
    "businessName": "PROVEEDORA EJEMPLO SAS",
    "isFictitiousSupplier": true,
    "status": "PROVEEDOR FICTICIO",
    "resolutionNumber": "RES-001",
    "article": "Art. 671 Estatuto Tributario"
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
  "message": "At least one search parameter must be provided."
}
```

#### 200 (일치 없음)

```json
{
  "data": {
    "documentType": "NIT",
    "documentNumber": "800000111",
    "isFictitiousSupplier": false,
    "status": "SIN REGISTRO EN LISTA DE PROVEEDORES FICTICIOS O INSOLVENTES",
    "matches": []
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

- 번호 또는 이름을 보냅니다. 하나 이상은 필수입니다.
- 목록에 없으면 `isFictitiousSupplier`가 false인 HTTP 200입니다.
- 그 200을 404로 다루지 않습니다.
- `Authorization` 헤더에 Bearer JWT를 보냅니다.
- JSON 예시는 필드 모양입니다. 실제 호출은 보낸 값의 레코드를 반환합니다.
- 캐시 우회 플래그는 보내지 않습니다. 이 페이지는 클라이언트 파라미터만 설명합니다.

---

## 샌드박스

| 시나리오 | 파라미터 | 결과 |
| :--- | :--- | :--- |
| 원천에 기록 있음 | `documentNumber: "900123456"` | 원천이 대상을 올리면 isFictitiousSupplier가 true인 200. |
| 필수 값 누락 | Omit every search value | 검색 값이 없으면 409 MissingParameter. |
| 알 수 없는 값 | `documentNumber: "00000000"` | isFictitiousSupplier가 false인 200. 단순히 없음은 HTTP 200이며 404가 아닙니다. |

401 when the bearer token is missing or rejected.
