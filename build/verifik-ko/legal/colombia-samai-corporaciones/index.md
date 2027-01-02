# 콜롬비아 — SAMAI 기관 목록

> 행정 사건 검색에 쓰는 SAMAI 기관 코드를 조회합니다.
> Canonical docs: https://docs.verifik.co/verifik-ko/legal/colombia-samai-corporaciones/

### Endpoint

**GET** `https://api.verifik.co/v2/co/samai/corporaciones`

쿼리 매개변수가 없습니다. 반환된 코드를 SAMAI 사건 검색에 사용합니다.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Sample Responses

#### 200

기관 목록.

```json
{
  "data": [
    {
      "code": "1100103",
      "name": "Consejo de Estado"
    }
  ],
  "signature": {
    "dateTime": "January 2, 2027 8:00 AM",
    "message": "Certified by Verifik.co"
  },
  "id": "DOC12"
}
```

#### 409 출처

출처를 사용할 수 없습니다.

```json
{
  "code": "Conflict",
  "message": "source_unavailable"
}
```

#### 402 크레딧

크레딧이 부족합니다.

```json
{
  "code": "PaymentRequired",
  "message": "insufficient_credits"
}
```

이 엔드포인트는 SAMAI 기관 목록을 `code`와 `name`으로 반환합니다. `code`를 [SAMAI 사건 검색](/verifik-ko/legal/colombia-samai-procesos)의 `corporacion`으로 보내세요.

실시간 조회가 성공하면 **$0.10**가 청구됩니다. 실패하거나 결과가 없는 조회는 청구되지 않습니다.

### 엔드포인트

```http
GET https://api.verifik.co/v2/co/samai/corporaciones
```

목록은 배열입니다. 출처가 행을 반환하지 않으면 빈 목록도 성공 응답입니다.

### 헤더

| 매개변수 | 값 | 설명 |
| --- | --- | --- |
| Accept | `application/json` | 응답 형식입니다. |
| Authorization | `Bearer <token>` | 클라이언트 JWT입니다. |

### 매개변수

| 매개변수 | 유형 | 필수 | 설명 | 예시 |
| --- | --- | --- | --- | --- |
| — | — | 아니요 | 매개변수 없음. | — |

### 요청

#### Node.js

```javascript
import axios from "axios";

const { data } = await axios.get("https://api.verifik.co/v2/co/samai/corporaciones", {
	headers: {
		Accept: "application/json",
		Authorization: `Bearer ${process.env.VERIFIK_TOKEN}`,
	},
});
console.log(data);
```

#### Python

```python
import os, requests

url = "https://api.verifik.co/v2/co/samai/corporaciones"
params = None
headers = {"Accept": "application/json", "Authorization": f"Bearer {os.getenv('VERIFIK_TOKEN')}"}
r = requests.get(url, headers=headers, params=params)
print(r.json())
```

#### cURL

```bash
curl -sS -X GET "https://api.verifik.co/v2/co/samai/corporaciones" \
  -H "Accept: application/json" \
  -H "Authorization: Bearer $VERIFIK_TOKEN"
```

### 응답

#### 200

```json
{
  "data": [
    {
      "code": "1100103",
      "name": "Consejo de Estado"
    }
  ],
  "signature": {
    "dateTime": "January 2, 2027 8:00 AM",
    "message": "Certified by Verifik.co"
  },
  "id": "DOC12"
}
```

#### 409 출처

```json
{
  "code": "Conflict",
  "message": "source_unavailable"
}
```

#### 402 크레딧

```json
{
  "code": "PaymentRequired",
  "message": "insufficient_credits"
}
```

## 샌드박스

샌드박스 토큰은 아래 고정 응답을 반환하며 크레딧을 차감하지 않습니다. 요청 검증은 그대로 적용됩니다.

샌드박스는 예시 기관 하나를 반환합니다: `1100103` / `Consejo de Estado`.

### 참고

- 쿼리 매개변수가 없습니다.
- 가격: 성공한 실시간 조회당 $0.10.
- [SAMAI 사건 검색](/verifik-ko/legal/colombia-samai-procesos)에 코드를 사용하세요.
