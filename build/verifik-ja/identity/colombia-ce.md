# 🇨🇴 コロンビア — 外国人 CE（Cédula de Extranjería）

> Migración Colombia の CE を照会します。

> Canonical docs: https://docs.verifik.co/verifik-ja/identity/colombia-ce/
### エンドポイント

```
GET https://api.verifik.co/v2/co/foreigner-id/ce
```

**`documentNumber`** と発行日 **`expeditionDate`**（`DD/MM/YYYY`）で照会します。同じフィールドの **`POST`** JSON にも対応します。

### ヘッダー(Headers)

| Name | Value |
| --- | --- |
| Accept | `application/json` |
| Authorization | `Bearer <token>` |

### 書類要件

**対象:** コロンビアに合法居住する外国人で *Cédula de Extranjería*（**CE**）を所持。**コロンビア市民**（**`CC`**、`/v2/co/cedula`）やベネズエラ **PPT**・入国 **PEP** には使用しません。

| フィールド | ガイド |
| --- | --- |
| **`documentNumber`** | CE 番号、**数字のみ**（空白・句読点なし）。コロンビアでは CE は通常 **6 または 7 桁**（可変長）。例：`712046`、`1156043`。 |
| **`expeditionDate`** | 発行日 **`DD/MM/YYYY`** 形式（例：`15/06/2020`）。必須 — 形式誤りは **409** になりやすい。 |

一覧比較：[身分証明書ガイド](/verifik-ja/identity-validation/colombia/colombia-identity-documents-guide)。

### パラメータ(Parameters)

| name | type | required | description |
| --- | --- | --- | --- |
| `documentNumber` | string | yes | CE 番号、**数字のみ**。コロンビアでは通常 **6–7 桁**。例：`712046`、`1156043`。 |
| `expeditionDate` | string | yes | 発行日 **`DD/MM/YYYY`**（例：`15/06/2020`）。書類と一致させる。 |

### リクエスト(Request)

#### Node.js

```javascript
import axios from "axios";

const { data } = await axios.get("https://api.verifik.co/v2/co/foreigner-id/ce", {
	params: { documentNumber: "987654321", expeditionDate: "15/06/2020" },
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

url = "https://api.verifik.co/v2/co/foreigner-id/ce"
headers = {"Accept": "application/json", "Authorization": f"Bearer {os.getenv('VERIFIK_TOKEN')}"}
params = {"documentNumber": "987654321", "expeditionDate": "15/06/2020"}
r = requests.get(url, headers=headers, params=params)
print(r.json())
```

### レスポンス(Response)

#### 200

```json
{
	"data": {
		"documentType": "CE",
		"documentNumber": "987654321",
		"status": "VIGENTE",
		"fullName": "MARIA EJEMPLO PEREZ"
	},
	"signature": {
		"message": "Certified by Verifik.co",
		"dateTime": "April 20, 2026 10:00 AM"
	},
	"id": "CE01A"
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
	"message": "expeditionDate must be a valid date in DD/MM/YYYY format"
}
```

### 備考(Notes)

- 日付は **`DD/MM/YYYY`** 形式です。
- **`GET`** / **`POST`** は同じ処理です。
- 上流の都合で **404** / **500** になる場合があります。
