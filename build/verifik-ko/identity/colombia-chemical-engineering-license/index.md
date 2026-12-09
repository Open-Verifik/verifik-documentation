# 콜롬비아 — 화학공학 면허 (CPIQ)

> 문서 번호 또는 면허 번호로 콜롬비아 CPIQ 화학공학 면허를 조회합니다. 이름만 보내면 거부됩니다.
> Canonical docs: https://docs.verifik.co/verifik-ko/identity/colombia-chemical-engineering-license/

**CPIQ 면허** 조회는 Consejo Profesional de Ingeniería Química를 읽습니다. `documentNumber` 또는 `licenseNumber`를 보냅니다. 모듈은 이름으로 검색하지 않습니다. `fullName`만 보내면 HTTP 409 `MissingParameter`와 메시지 `Either documentNumber or licenseNumber must be provided`가 옵니다. 일치에는 면허, 결의, 상태, 제재 필드가 있습니다.

## 응답에 포함되는 값

- `licenseNumber`와 `resolutionNumber`
- `status`와 `isActive`
- `sanctionType`과 `hasSanctions`

## 사용 사례

- 시민증 또는 CPIQ 면허로 화학 엔지니어를 확인합니다.
- 위원회에 가기 전에 이름만 있는 검색을 거부합니다.
- 위원회가 공개한 제재 날짜를 읽습니다.

---

## API 레퍼런스

### Endpoint

```http
GET https://api.verifik.co/v2/co/cpiq
```

일치에는 `fullName`, `licenseNumber`, `resolutionNumber`, `status`, `sanctionType`, `isRegistered`, `hasSanctions`가 있습니다. CPIQ에 행이 없으면 404 `NotFound`입니다.

### Headers

| 이름 | 값 | 설명 |
| :--- | :--- | :--- |
| Content-Type | `application/json` | 요청 형식 |
| Accept | `application/json` | 응답 형식 |
| Authorization | `Bearer <token>` | 클라이언트 JWT |

### Parameters

| 이름 | 유형 | 필수 | 예시 | 설명 |
| :--- | :--- | :--- | :--- | :--- |
| `documentNumber` | string | **조건부** | `79876543` | 신원 번호. `licenseNumber`를 생략하면 필수입니다. `fullName`만 보내면 409입니다. |
| `licenseNumber` | string | **조건부** | `PQ-10293` | CPIQ 전문 면허 번호. `documentNumber`를 생략하면 필수입니다. |

---

### Request

#### Node.js / JavaScript

```javascript
import axios from "axios";

const options = {
  method: "GET",
  url: "https://api.verifik.co/v2/co/cpiq",
  params: {
    documentNumber: "79876543",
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

url = "https://api.verifik.co/v2/co/cpiq"
headers = {
    "Accept": "application/json",
    "Authorization": "Bearer <your_token>",
}
params = {
    "documentNumber": "79876543",
}

response = requests.get(url, headers=headers, params=params)
print(response.json())
```

#### cURL

```bash
curl -X GET "https://api.verifik.co/v2/co/cpiq?documentNumber=79876543" \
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
    "documentNumber": "79876543",
    "fullName": "LUIS GOMEZ",
    "licenseNumber": "PQ-10293",
    "profession": "INGENIERIA QUIMICA",
    "status": "VIGENTE",
    "isRegistered": true,
    "hasSanctions": false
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
  "message": "Either documentNumber or licenseNumber must be provided"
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

- 이 경로에서 `fullName`은 검색 키가 아닙니다. 이름만 보내면 409입니다.
- `documentNumber` 또는 `licenseNumber`를 보냅니다.
- CPIQ에 행이 없으면 HTTP 404입니다.
- `Authorization` 헤더에 Bearer JWT를 보냅니다.
- JSON 예시는 필드 모양입니다. 실제 호출은 보낸 값의 레코드를 반환합니다.
- 캐시 우회 플래그는 보내지 않습니다. 이 페이지는 클라이언트 파라미터만 설명합니다.

---

## 샌드박스

| 시나리오 | 파라미터 | 결과 |
| :--- | :--- | :--- |
| 원천에 기록 있음 | `documentNumber: "79876543"` | 면허와 제재 필드가 있는 200. |
| 필수 값 누락 | `fullName: "LUIS GOMEZ"` only | 이름만으로는 받지 않아 409. |
| 알 수 없는 값 | `documentNumber: "000000000"` | CPIQ에 행이 없으면 404 NotFound. |

401 when the bearer token is missing or rejected.
