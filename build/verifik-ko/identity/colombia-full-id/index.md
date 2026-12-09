# 🇨🇴 콜롬비아 — 국민ID 검증(확장)

> CC 번호·발급일로 공식 출처 기준 확장 국민ID 정보를 조회합니다.

> Canonical docs: https://docs.verifik.co/verifik-ko/identity/colombia-full-id/
### 엔드포인트

```
GET https://api.verifik.co/v2/co/cedula/extra
```

**`documentType`**=`CC`, **`documentNumber`**, 발급일 **`date`**(`DD/MM/YYYY`). 동일 필드로 **`POST`** JSON 도 지원합니다.

### 헤더(Headers)

| Name | Value |
| --- | --- |
| Accept | `application/json` |
| Authorization | `Bearer <token>` |

### 매개변수(Parameters)

| name | type | required | description |
| --- | --- | --- | --- |
| `documentType` | string | yes | **`CC`** 만. |
| `documentNumber` | string | yes | 공백·구두점 없는 번호. |
| `date` | string | yes | 문서 **발급일** **`DD/MM/YYYY`**. |

### 요청(Request)

#### Node.js

```javascript
import axios from "axios";

const { data } = await axios.get("https://api.verifik.co/v2/co/cedula/extra", {
	params: { documentType: "CC", documentNumber: "123456789", date: "10/10/2020" },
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

url = "https://api.verifik.co/v2/co/cedula/extra"
headers = {"Accept": "application/json", "Authorization": f"Bearer {os.getenv('VERIFIK_TOKEN')}"}
params = {"documentType": "CC", "documentNumber": "123456789", "date": "10/10/2020"}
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
		"fullName": "MATEO VERIFIK",
		"gender": "HOMBRE",
		"isAlive": true
	},
	"signature": {
		"message": "Certified by Verifik.co",
		"dateTime": "August 23, 2022 11:42 AM"
	}
}
```

#### 404 (찾을 수 없음)

```json
{
	"code": "NotFound",
	"message": "Record not found."
}
```

공식 정부 등록원(RNEC)에서 해당 신분증이 존재하지 않거나 발급일이 일치하지 않음을 확인했을 때 반환됩니다 (이중 확인 후).

#### 409 (원천 장애 / 파라미터 오류)

```json
{
	"code": "Conflict",
	"message": "Endpoint_out_of_service"
}
```

공식 정부 출처(RNEC / SIMO)의 일시적인 장애, 점검 또는 타임아웃 시 반환됩니다. **크레딧이 차감되지 않습니다**.

```json
{
	"code": "MissingParameter",
	"message": "date format required: DD/MM/YYYY\n"
}
```

### 참고(Notes)

- **`date`** 는 **발급일**입니다 (생년월일 아님).
- **404와 409의 의미**: 404는 공식 확인된 불일치에만 반환됩니다. 공식 정부 소스 장애 시에는 크레딧 차감 없이 **409 `Endpoint_out_of_service`** 가 반환됩니다.
- 민감 개인정보가 포함될 수 있습니다.
