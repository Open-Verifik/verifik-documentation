# 🇨🇴 コロンビア — 司法記録（裁判所事件）

> CC・都市・番号でコロンビアの裁判所事件（expediente）を照会します（Rama Judicial）。

> Canonical docs: https://docs.verifik.co/verifik-ja/legal/colombia-judicial-records/
### エンドポイント

```
GET https://api.verifik.co/v2/co/rama/juzgado/expedientes
```

**クエリ**に **`documentType`**（`CC` のみ）、**`documentNumber`**、**`city`**（例: `BOGOTA`）を指定します。

### ヘッダー(Headers)

| Name | Value |
| --- | --- |
| Accept | `application/json` |
| Authorization | `Bearer <token>` |

### パラメータ(Parameters)

| name | type | required | description |
| --- | --- | --- | --- |
| `documentType` | string | yes | **`CC`** のみ。 |
| `documentNumber` | string | yes | 照会番号。 |
| `city` | string | yes | 司法区の都市コード（例: `BOGOTA`, `MEDELLIN`）。 |

### リクエスト(Request)

#### Node.js

```javascript
import axios from "axios";

const { data } = await axios.get("https://api.verifik.co/v2/co/rama/juzgado/expedientes", {
	params: { documentType: "CC", documentNumber: "1234567890", city: "BOGOTA" },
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

url = "https://api.verifik.co/v2/co/rama/juzgado/expedientes"
headers = {"Accept": "application/json", "Authorization": f"Bearer {os.getenv('VERIFIK_TOKEN')}"}
params = {"documentType": "CC", "documentNumber": "1234567890", "city": "BOGOTA"}
r = requests.get(url, headers=headers, params=params)
print(r.json())
```

### レスポンス(Response)

#### 200

```json
{
	"data": {
		"documentType": "CC",
		"documentNumber": "1234567890",
		"city": "BOGOTA",
		"courtOfepms": "EPMS EXAMPLE",
		"filingNumber": "2024-000123"
	},
	"signature": {
		"message": "Certified by Verifik.co",
		"dateTime": "March 3, 2022 3:55 PM"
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

### 備考(Notes)

- **`documentType`** は **`CC`** のみです。
- **`city`** は連携で許可されたコードを使ってください。
