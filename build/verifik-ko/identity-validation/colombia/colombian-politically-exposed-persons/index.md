# 🇨🇴 콜롬비아 — PEP 조회(AML)

> CC·NIT로 정치적 노출 인물(PEP) 여부를 조회합니다 (AML).

> Canonical docs: https://docs.verifik.co/verifik-ko/identity-validation/colombia/colombian-politically-exposed-persons/
### 엔드포인트

```
GET https://api.verifik.co/v2/co/politically-exposed-persons
```

**AML/규제**용 **정치적 노출 인물(PEP)** 조회입니다. 이민 **PEP**(특별 체류 허가)와 다릅니다 — [콜롬비아 PEP(특별 체류)](/verifik-ko/identity/colombia-pep-id) 참고.

### 헤더(Headers)

| Name | Value |
| --- | --- |
| Accept | `application/json` |
| Authorization | `Bearer <token>` |

### 매개변수(Parameters)

| name | type | required | description |
| --- | --- | --- | --- |
| `documentType` | string | yes | **`CC`**(개인) 또는 **`NIT`**(법인). |
| `documentNumber` | string | yes | 공백·구두점 없는 번호. |

### 요청(Request)

#### Node.js

```javascript
import axios from "axios";

const { data } = await axios.get("https://api.verifik.co/v2/co/politically-exposed-persons", {
	params: { documentType: "CC", documentNumber: "123456789" },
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

url = "https://api.verifik.co/v2/co/politically-exposed-persons"
headers = {"Accept": "application/json", "Authorization": f"Bearer {os.getenv('VERIFIK_TOKEN')}"}
params = {"documentType": "CC", "documentNumber": "123456789"}
r = requests.get(url, headers=headers, params=params)
print(r.json())
```

### 응답(Response)

#### 200

```json
{
	"data": {
		"documentType": "CC",
		"documentNumber": "123456789",
		"detail": []
	},
	"signature": {
		"message": "Certified by Verifik.co",
		"dateTime": "August 22, 2023 8:02 PM"
	},
	"id": "PEP001"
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
	"message": "documentType must be one of: [CC, NIT]"
}
```

### 참고(Notes)

- **PEP(AML)** 과 이민 **PEP** 명칭이 겹칠 수 있습니다.
- **`documentType`** 은 **`CC`** 또는 **`NIT`** 만 허용됩니다.
