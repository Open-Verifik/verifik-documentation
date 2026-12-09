# 🇨🇴 コロンビア — SIGEP（文書番号）

> CC または NIT でコロンビアの公務員・契約者情報を SIGEP から照会します。

> Canonical docs: https://docs.verifik.co/verifik-ja/legal/sigep-public-servant-by-number/
### エンドポイント

```
GET https://api.verifik.co/v2/co/sigep/number
```

**`documentType`** と **`documentNumber`** でディレクトリを検索します。氏名のみの検索は [SIGEP（氏名）](/verifik-ja/legal/sigep-public-servant-by-name) を使用します。

### ヘッダー(Headers)

| Name | Value |
| --- | --- |
| Accept | `application/json` |
| Authorization | `Bearer <token>` |

### パラメータ(Parameters)

| name | type | required | description |
| --- | --- | --- | --- |
| `documentType` | string | yes | **`CC`** または **`NIT`**（API 検証）。 |
| `documentNumber` | string | yes | スペース・句読点なし。 |

### リクエスト(Request)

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

### レスポンス(Response)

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

### 備考(Notes)

- **`documentType`** は **`CC`** / **`NIT`** のみです。
- 空の **`records`** と **`legend`** が返る場合があります。
