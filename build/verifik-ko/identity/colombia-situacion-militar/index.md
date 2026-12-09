# 🇨🇴 콜롬비아 — 군 복무(징병) 상태

> 콜롬비아 시민증(CC) 번호로 군 복무(situación militar) 상태를 조회합니다.

> Canonical docs: https://docs.verifik.co/verifik-ko/identity/colombia-situacion-militar/
### 엔드포인트

```
GET https://api.verifik.co/v2/co/situacion-militar
```

**쿼리**로 **`documentType=CC`** 와 **`documentNumber`** 를 보냅니다. **CC**(시민증)만 허용됩니다.

### 헤더(Headers)

| Name | Value |
| --- | --- |
| Accept | `application/json` |
| Authorization | `Bearer <token>` |

### 매개변수(Parameters)

| name | type | required | description |
| --- | --- | --- | --- |
| `documentType` | string | yes | 반드시 `CC`. CE·PPT 등은 이 엔드포인트에서 거절됩니다. |
| `documentNumber` | string | yes | 조회할 시민증 번호. |

### 요청(Request)

#### Node.js

```javascript
import axios from "axios";

const { data } = await axios.get("https://api.verifik.co/v2/co/situacion-militar", {
	params: { documentType: "CC", documentNumber: "1121329661" },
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

url = "https://api.verifik.co/v2/co/situacion-militar"
headers = {"Accept": "application/json", "Authorization": f"Bearer {os.getenv('VERIFIK_TOKEN')}"}
params = {"documentType": "CC", "documentNumber": "1121329661"}
r = requests.get(url, headers=headers, params=params)
print(r.json())
```

### 응답(Response)

#### 200

```json
{
	"data": {
		"adress": "출처에 따른 주소 또는 안내 문구",
		"documentNumber": "1121329661",
		"documentType": "CC",
		"fullName": "성 이름",
		"place": "기록상 장소 텍스트",
		"remissSince": "해당 시 날짜 또는 상태 텍스트",
		"state": "군 복무 상황 텍스트"
	},
	"signature": {
		"message": "Certified by Verifik.co",
		"dateTime": "April 20, 2026 10:00 AM"
	},
	"id": "ABC12"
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
	"message": "유효성 오류(쿼리 누락 또는 documentType이 CC가 아님)."
}
```

`adress` 필드명은 API 응답 그대로입니다.

### 참고(Notes)

- **`documentType`** 은 **`CC`** 만 유효합니다. UI에 다른 신분 유형이 보여도 **`CC`** 가 아니면 **409** 가 납니다.
- 필드 내용은 공식 출처·레코드에 따라 달라질 수 있습니다.
