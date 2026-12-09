# 🇨🇴 콜롬비아 — SIGEP 공문서 조회 (by document)

> CC 또는 NIT로 콜롬비아 공직·계약자 SIGEP 정보를 조회합니다.

> Canonical docs: https://docs.verifik.co/verifik-ko/legal/sigep-public-servant-by-number/
### 엔드포인트

```
GET https://api.verifik.co/v2/co/sigep/number
```

**`documentType`** 과 **`documentNumber`** 로 SIGEP 디렉터리를 조회합니다. 이름만으로 검색하려면 [SIGEP (이름)](/verifik-ko/legal/sigep-public-servant-by-name) 을 사용하세요.

### 헤더(Headers)

| Name | Value |
| --- | --- |
| Accept | `application/json` |
| Authorization | `Bearer <token>` |

### 매개변수(Parameters)

| name | type | required | description |
| --- | --- | --- | --- |
| `documentType` | string | yes | **`CC`** 또는 **`NIT`** (API 검증). |
| `documentNumber` | string | yes | 공백·구두점 없이. |

### 요청(Request)

#### Node.js

```javascript
import axios from "axios";

const { data } = await axios.get("https://api.verifik.co/v2/co/sigep/number", {
	params: { documentType: "CC", documentNumber: "34503110" },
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

url = "https://api.verifik.co/v2/co/sigep/number"
headers = {"Accept": "application/json", "Authorization": f"Bearer {os.getenv('VERIFIK_TOKEN')}"}
params = {"documentType": "CC", "documentNumber": "34503110"}
r = requests.get(url, headers=headers, params=params)
print(r.json())
```

### 응답(Response)

#### 200

```json
{
	"data": {
		"fullName": "FRANCIA ELENA MARQUEZ MINA",
		"documentType": "CC",
		"documentNumber": "34503110",
		"records": [],
		"legend": ""
	},
	"signature": {
		"message": "Certified by Verifik.co",
		"dateTime": "October 27, 2025 8:49 AM"
	},
	"id": "VMH0I"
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
	"message": "documentType must be one of: [CC,NIT]"
}
```

### 참고(Notes)

- **`documentType`** 은 **`CC`** / **`NIT`** 만 허용됩니다(UI에 다른 값이 보일 수 있음).
- 디렉터리에 없으면 **200**에 빈 **`records`** 와 **`legend`** 가 올 수 있습니다.
