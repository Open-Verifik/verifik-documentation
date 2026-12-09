# 🇨🇴 コロンビア — SIGEP（氏名検索）

> フルネームでコロンビア SIGEP の公務員・契約者ディレクトリを検索します。

> Canonical docs: https://docs.verifik.co/verifik-ja/legal/sigep-public-servant-by-name/
### エンドポイント

```
GET https://api.verifik.co/v2/co/sigep/name
```

**`fullName`** で検索します。証明書番号がある場合は [SIGEP（文書）](/verifik-ja/legal/sigep-public-servant-by-number) を使ってください。

### ヘッダー(Headers)

| Name | Value |
| --- | --- |
| Accept | `application/json` |
| Authorization | `Bearer <token>` |

### パラメータ(Parameters)

| name | type | required | description |
| --- | --- | --- | --- |
| `fullName` | string | yes | 検索するフルネーム。 |

### リクエスト(Request)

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

### レスポンス(Response)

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

### 備考(Notes)

- **`fullName`** 未指定は **409** になりやすいです。
- **`records`** が空でも **200** の場合があります。
- 上流障害時は **409** `Endpoint_out_of_service` となることがあります。
