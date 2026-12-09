# 🇨🇴 コロンビア — 選挙管理庁 身分証明書有効性証明（CC）

> CC番号と発行日で Registraduría の公式有効性証明書（PDF）を取得します。

> Canonical docs: https://docs.verifik.co/verifik-ja/identity/colombia-registraduria-certificate/
### エンドポイント

```
GET https://api.verifik.co/v2/co/registraduria/certificado
```

**CC（市民権 ID）** 専用です。本番では **`documentType=CC`**、**`documentNumber`**、発行日 **`date`**（`DD/MM/YYYY`）が必須です。同じフィールドで **`POST`** JSON も利用できます。

### ヘッダー（Headers）

| Name | Value |
| --- | --- |
| Accept | `application/json` |
| Authorization | `Bearer <token>` |

### パラメーター（Parameters）

| name | type | required | description |
| --- | --- | --- | --- |
| `documentType` | string | yes | **`CC`** のみ。 |
| `documentNumber` | string | yes | スペース・句読点なしの CC 番号。 |
| `date` | string | yes | 書類 **発行日** **`DD/MM/YYYY`**。 |

### リクエスト（Request）

#### Node.js

```javascript
import axios from "axios";

const { data } = await axios.get("https://api.verifik.co/v2/co/registraduria/certificado", {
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

url = "https://api.verifik.co/v2/co/registraduria/certificado"
headers = {"Accept": "application/json", "Authorization": f"Bearer {os.getenv('VERIFIK_TOKEN')}"}
params = {"documentType": "CC", "documentNumber": "123456789", "date": "10/10/2020"}
r = requests.get(url, headers=headers, params=params)
print(r.json())
```

### レスポンス（Response）

#### 200

```json
{
	"data": {
		"codigoVerificacion": "ABC123XYZ",
		"novedad": "VIGENTE",
		"pdfBase64": "JVBERi0xLjQK...",
		"documento": {
			"cedula": "123456789",
			"fechaExpedicion": "10/10/2020",
			"lugarExpedicion": "BOGOTA D.C.",
			"nombre": "JUAN PEREZ"
		}
	},
	"signature": {
		"dateTime": "August 23, 2022 11:42 AM",
		"message": "Certified by Verifik.co"
	}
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
	"message": "date format required: DD/MM/YYYY\n"
}
```

### 備考（Notes）

- **`date`** は **発行日**です（生年月日ではありません）。
- **`GET`** / **`POST`** は同じハンドラです。
- **pdfBase64** に個人情報が含まれる場合があります。
