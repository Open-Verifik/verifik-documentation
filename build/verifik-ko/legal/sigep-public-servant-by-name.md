# 🇨🇴 콜롬비아 — SIGEP 공무원 검색 (이름)

> 전체 이름으로 콜롬비아 SIGEP 공직·계약자 디렉터리를 검색합니다.

> Canonical docs: https://docs.verifik.co/verifik-ko/legal/sigep-public-servant-by-name/
### 엔드포인트

```
GET https://api.verifik.co/v2/co/sigep/name
```

**`fullName`** 쿼리로 SIGEP 디렉터리를 검색합니다. **문서 번호**가 있으면 [SIGEP (문서번호)](/verifik-ko/legal/sigep-public-servant-by-number)를 사용하세요.

### 헤더(Headers)

| Name | Value |
| --- | --- |
| Accept | `application/json` |
| Authorization | `Bearer <token>` |

### 매개변수(Parameters)

| name | type | required | description |
| --- | --- | --- | --- |
| `fullName` | string | yes | 검색할 전체 이름. |

### 요청(Request)

#### Node.js

```javascript
import axios from "axios";

const { data } = await axios.get("https://api.verifik.co/v2/co/sigep/name", {
	params: { fullName: "FRANCIA ELENA MARQUEZ MINA" },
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

url = "https://api.verifik.co/v2/co/sigep/name"
headers = {"Accept": "application/json", "Authorization": f"Bearer {os.getenv('VERIFIK_TOKEN')}"}
params = {"fullName": "FRANCIA ELENA MARQUEZ MINA"}
r = requests.get(url, headers=headers, params=params)
print(r.json())
```

### 응답(Response)

#### 200

```json
{
	"data": {
		"fullName": "FRANCIA ELENA MARQUEZ MINA",
		"legend": "",
		"records": []
	},
	"signature": {
		"message": "Certified by Verifik.co",
		"dateTime": "October 27, 2025 8:46 AM"
	},
	"id": "4ROH0"
}
```

#### 404

```json
{
	"code": "NotFound",
	"message": "Record not found."
}
```

#### 409

```json
{
	"code": "MissingParameter",
	"message": "missing fullName\n"
}
```

### 참고(Notes)

- **`fullName`** 이 없으면 **409** 가 흔합니다.
- **200** 이어도 **`records`** 가 비어 있을 수 있습니다.
- SIGEP 원천 장애 시 **409** `Endpoint_out_of_service` 가 나올 수 있습니다.
