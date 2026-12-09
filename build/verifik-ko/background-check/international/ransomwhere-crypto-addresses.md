# 감시 목록 — ransomwhe.re 랜섬웨어 주소

> ransomwhe.re 랜섬웨어 주소 목록에 주소를 대조합니다. 주소는 fullName에 넣습니다.
> Canonical docs: https://docs.verifik.co/verifik-ko/background-check/international/ransomwhere-crypto-addresses/

ransomwhe.re 랜섬웨어 주소 목록에 주소를 대조합니다. 주소는 fullName에 넣습니다.

## 응답에 포함되는 값

- `foundInCryptoRansomwhere`
- 일치 시 `details`
- `fullName`

## 사용 사례

- 지급이나 온보딩 전에 대조합니다.
- false 플래그를 깨끗한 200으로 다룹니다.
- 이름, 또는 문서 유형과 번호를 보냅니다.

---

## API 레퍼런스

### Endpoint

```http
GET https://api.verifik.co/v2/crypto/ransomwhere
```

일치하면 `foundInCryptoRansomwhere`가 true이고 `details`가 채워집니다. 목록에 없으면 HTTP 200이고 `foundInCryptoRansomwhere`는 false이며 `details`는 비어 있습니다.

### Headers

| 이름 | 값 | 설명 |
| :--- | :--- | :--- |
| Content-Type | `application/json` | 요청 형식 |
| Accept | `application/json` | 응답 형식 |
| Authorization | `Bearer <token>` | 클라이언트 JWT |

### Parameters

| 이름 | 유형 | 필수 | 예시 | 설명 |
| :--- | :--- | :--- | :--- | :--- |
| `fullName` | string | **조건부** | `SAMPLE NAME` | 이름. 지갑 목록이면 주소. 이것만으로 충분합니다. |
| `documentType` | string | **조건부** | `CPF` | `fullName`을 생략하면 `documentNumber`와 함께 필수입니다. 이름 없는 CPF는 `dateOfBirth`도 필요합니다. |
| `documentNumber` | string | **조건부** | `12345678901` | `fullName`을 생략하면 `documentType`과 함께 보내는 5자 이상 식별자. |
| `dateOfBirth` | string | **조건부** | `1990-01-15` | `fullName`을 생략하고 CPF, CI, CCPA, DUI, CCUY일 때 필수입니다. |

---

### Request

#### Node.js / JavaScript

```javascript
import axios from "axios";

const options = {
  method: "GET",
  url: "https://api.verifik.co/v2/crypto/ransomwhere",
  params: {
    fullName: "bc1qexampleaddress000000000000000000000",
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

url = "https://api.verifik.co/v2/crypto/ransomwhere"
headers = {
    "Accept": "application/json",
    "Authorization": "Bearer <your_token>",
}
params = {
    "fullName": "bc1qexampleaddress000000000000000000000",
}

response = requests.get(url, headers=headers, params=params)
print(response.json())
```

#### cURL

```bash
curl -X GET "https://api.verifik.co/v2/crypto/ransomwhere?fullName=bc1qexampleaddress000000000000000000000" \
  -H "Accept: application/json" \
  -H "Authorization: Bearer <your_token>"
```

---

### Response

#### 200 (레코드 있음)

```json
{
  "data": {
    "fullName": "bc1qexampleaddress000000000000000000000",
    "foundInCryptoRansomwhere": true,
    "details": {
      "listName": "Watchlist — ransomwhe.re ransomware addresses"
    }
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
  "message": "missing fullName or documentType|documentNumber"
}
```

#### 200 (일치 없음)

```json
{
  "data": {
    "fullName": "CLEAN SAMPLE",
    "foundInCryptoRansomwhere": false,
    "details": {}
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

- `fullName`, 또는 `documentType`과 `documentNumber`를 보냅니다.
- 미등재는 `foundInCryptoRansomwhere`가 false인 HTTP 200입니다.
- 이름 없는 CPF는 `dateOfBirth`도 필요합니다.
- `Authorization` 헤더에 Bearer JWT를 보냅니다.
- JSON 예시는 필드 모양입니다. 실제 호출은 보낸 값의 레코드를 반환합니다.
- 캐시 우회 플래그는 보내지 않습니다. 이 페이지는 클라이언트 파라미터만 설명합니다.

---

## 샌드박스

| 시나리오 | 파라미터 | 결과 |
| :--- | :--- | :--- |
| 원천에 기록 있음 | `fullName: "bc1qexampleaddress000000000000000000000"` | 목록이 일치하면 foundInCryptoRansomwhere이 true인 200. |
| 필수 값 누락 | Omit fullName and the document pair | fullName과 문서 쌍이 없으면 409. |
| 알 수 없는 값 | `fullName: "CLEAN SAMPLE"` | 단순히 없으면 foundInCryptoRansomwhere이 false인 200. |

401 when the bearer token is missing or rejected.
