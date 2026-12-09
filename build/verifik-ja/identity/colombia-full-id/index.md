# 🇨🇴 コロンビア — 国民ID（拡張）

> CC 番号と発行日で拡張属性を照会します。

> Canonical docs: https://docs.verifik.co/verifik-ja/identity/colombia-full-id/
### エンドポイント

```
GET https://api.verifik.co/v2/co/cedula/extra
```

**`documentType`**=`CC`、**`documentNumber`**、発行日 **`date`**（`DD/MM/YYYY`）。同じ項目の **`POST`** JSON にも対応。

### ヘッダー(Headers)

| Name | Value |
| --- | --- |
| Accept | `application/json` |
| Authorization | `Bearer <token>` |

### パラメータ(Parameters)

| name | type | required | description |
| --- | --- | --- | --- |
| `documentType` | string | yes | **`CC`** のみ。 |
| `documentNumber` | string | yes | 番号（空白・句読点なし）。 |
| `date` | string | yes | 文書 **発行日** **`DD/MM/YYYY`**。 |

### リクエスト(Request)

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

### レスポンス(Response)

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

#### 404 (未検出)

```json
{
	"code": "NotFound",
	"message": "Record not found."
}
```

公的機関（RNEC）により対象の身元が存在しない、または発行日が一致しないことが確認された場合に返されます（二重確認後）。

#### 409 (上流障害 / パラメータ不正)

```json
{
	"code": "Conflict",
	"message": "Endpoint_out_of_service"
}
```

公的登録元（RNEC / SIMO）の一時的な障害、メンテナンス、またはタイムアウト時に返されます。**クレジットは消費されません**。

```json
{
	"code": "MissingParameter",
	"message": "date format required: DD/MM/YYYY\n"
}
```

### 備考(Notes)

- **`date`** は **発行日**（生年月日ではありません）。
- **404 と 409 のセマンティクス**: 404 は公的に確認された不一致にのみ返されます。公的機関のサーバーダウンやタイムアウト時は、課金なしで **409 `Endpoint_out_of_service`** が返されます。
- 機微な個人データが含まれる場合があります。
