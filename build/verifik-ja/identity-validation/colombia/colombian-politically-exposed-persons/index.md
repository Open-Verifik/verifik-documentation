# 🇨🇴 コロンビア — PEP 検索（AML）

> CC / NIT で政治的露出者（PEP）を照会します（AML）。

> Canonical docs: https://docs.verifik.co/verifik-ja/identity-validation/colombia/colombian-politically-exposed-persons/
### エンドポイント

```
GET https://api.verifik.co/v2/co/politically-exposed-persons
```

**AML**向けの**政治的露出者（PEP）**照会です。移民の**PEP**（特別滞在許可）とは別です — [コロンビア PEP（特別滞在）](/verifik-ja/identity/colombia-pep-id) を参照。

### ヘッダー(Headers)

| Name | Value |
| --- | --- |
| Accept | `application/json` |
| Authorization | `Bearer <token>` |

### パラメータ(Parameters)

| name | type | required | description |
| --- | --- | --- | --- |
| `documentType` | string | yes | **`CC`**（個人）または **`NIT`**（法人）。 |
| `documentNumber` | string | yes | 空白・句読点なしの番号。 |

### リクエスト(Request)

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

### レスポンス(Response)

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

### 備考(Notes)

- **PEP（AML）** と移民 **PEP** は別サービスです。
- **`documentType`** は **`CC`** / **`NIT`** のみです。
