# 콜롬비아 — 산업안전 면허 (SST)

> 신원 번호로 콜롬비아 산업안전 면허와 기술 자격증을 읽습니다.
> Canonical docs: https://docs.verifik.co/verifik-ko/identity/colombia-sst-license/

**SST 면허** 조회는 콜롬비아 신원 번호의 산업안전 면허와 기술 적용자 자격증을 읽습니다. `documentNumber`는 필수입니다. 일치하면 유형, 결의 또는 자격증 번호, 발급일을 나열합니다.

## 응답에 포함되는 값

- `licenseType`, 결의 또는 자격증 번호, `issueDate`가 있는 `licenses[]`
- `totalLicenses`
- `status`와 `isRegistered`

## 사용 사례

- 협력업체가 현장에 들어가기 전에 SST 면허를 확인합니다.
- 개인 면허와 기술 자격증을 함께 봅니다.
- 공급업체 파일에 결의 번호를 보관합니다.

---

## API 레퍼런스

### Endpoint

```http
GET https://api.verifik.co/v2/co/sst/licencia
```

응답에는 `fullName`, `profession`, `totalLicenses`, `licenses`가 있습니다. 면허와 자격증이 없으면 404 `NotFound`입니다.

### Headers

| 이름 | 값 | 설명 |
| :--- | :--- | :--- |
| Content-Type | `application/json` | 요청 형식 |
| Accept | `application/json` | 응답 형식 |
| Authorization | `Bearer <token>` | 클라이언트 JWT |

### Parameters

| 이름 | 유형 | 필수 | 예시 | 설명 |
| :--- | :--- | :--- | :--- | :--- |
| `documentNumber` | string | **예** | `52111222` | SST 면허와 기술 자격증을 읽는 콜롬비아 신원 번호. 5–15자. |

---

### Request

#### Node.js / JavaScript

```javascript
import axios from "axios";

const options = {
  method: "GET",
  url: "https://api.verifik.co/v2/co/sst/licencia",
  params: {
    documentNumber: "52111222",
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

url = "https://api.verifik.co/v2/co/sst/licencia"
headers = {
    "Accept": "application/json",
    "Authorization": "Bearer <your_token>",
}
params = {
    "documentNumber": "52111222",
}

response = requests.get(url, headers=headers, params=params)
print(response.json())
```

#### cURL

```bash
curl -X GET "https://api.verifik.co/v2/co/sst/licencia?documentNumber=52111222" \
  -H "Accept: application/json" \
  -H "Authorization: Bearer <your_token>"
```

---

### Response

#### 200 (레코드 있음)

```json
{
  "data": {
    "documentType": "CC",
    "documentNumber": "52111222",
    "fullName": "PEDRO DIAZ",
    "profession": "SEGURIDAD Y SALUD EN EL TRABAJO (SST)",
    "status": "VIGENTE",
    "isRegistered": true,
    "totalLicenses": 1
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
  "message": "\"documentNumber\" is required"
}
```

#### 404 (없음)

```json
{
  "code": "NotFound",
  "message": "Record not found."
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

- `documentNumber`는 필수입니다.
- SST 면허도 기술 자격증도 없으면 HTTP 404입니다.
- 선택 `documentType`은 `CC`, `CE`, `TI`, `PEP`, `PPT`를 받습니다.
- `Authorization` 헤더에 Bearer JWT를 보냅니다.
- JSON 예시는 필드 모양입니다. 실제 호출은 보낸 값의 레코드를 반환합니다.
- 캐시 우회 플래그는 보내지 않습니다. 이 페이지는 클라이언트 파라미터만 설명합니다.

---

## 샌드박스

| 시나리오 | 파라미터 | 결과 |
| :--- | :--- | :--- |
| 원천에 기록 있음 | `documentNumber: "52111222"` | 면허가 하나 이상인 200. |
| 필수 값 누락 | Omit `documentNumber` | 409 MissingParameter. |
| 알 수 없는 값 | `documentNumber: "000000000"` | 어느 원천에도 행이 없으면 404 NotFound. |

401 when the bearer token is missing or rejected.
