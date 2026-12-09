# RUNT — VIN別車両

> コロンビア RUNT で VIN から車両の詳細履歴・技術情報を取得します。

> Canonical docs: https://docs.verifik.co/verifik-ja/vehicle-validation/colombia/runt-vehicle-by-vin/
## APIが返す情報

- 保険会社と保険種類（契約上または契約外の民事責任。総合保険／todo riesgo ではない）。

### エンドポイント

```
GET https://api.verifik.co/v2/co/runt/vehicle-by-vin
```

**`vin`** を **クエリ** で渡し、コロンビア **RUNT** に登録された車両の **包括的な履歴と技術レポート** を取得します。ナンバーが分からない場合や、対物照合で VIN を確認する用途に適します。

### ヘッダー

| 名前 | 値 |
| --- | --- |
| Accept | `application/json` |
| Authorization | `Bearer <token>` |

### パラメーター

| 名前 | 型 | 必須 | 説明 |
| --- | --- | --- | --- |
| `vin` | string | はい | 照会する **17 桁の VIN**（スペースなし、RUNT の表記どおり）。 |

### リクエスト

#### Node.js

```javascript
import axios from "axios";

const { data } = await axios.get("https://api.verifik.co/v2/co/runt/vehicle-by-vin", {
	params: { vin: "JTEBH9FJ7DK091425" },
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

url = "https://api.verifik.co/v2/co/runt/vehicle-by-vin"
headers = {"Accept": "application/json", "Authorization": f"Bearer {os.getenv('VERIFIK_TOKEN')}"}
params = {"vin": "JTEBH9FJ7DK091425"}
r = requests.get(url, headers=headers, params=params)
print(r.json())
```

### レスポンス

#### 200

```json
{
	"data": {
		"informacionGeneral": {
			"estadoDelVehiculo": "ACTIVO",
			"marca": "TOYOTA",
			"linea": "PRADO",
			"modelo": "2013",
			"noVin": "JTEBH9FJ7DK091425",
			"noPlaca": "NET603",
			"organismoTransito": "SECRETARIA DISTRITAL DE MOVILIDAD DE BOGOTA"
		},
		"vin": "JTEBH9FJ7DK091425"
	},
	"signature": {
		"message": "Certified by Verifik.co",
		"dateTime": "October 10, 2025 8:12 PM"
	},
	"id": "BJ24Z"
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
	"message": "missing vin"
}
```

### 注記

- **VIN** は車両固有の **17 文字**の識別子です。
- レスポンスには一般情報、SOAT、テクノメカニカ等、**RUNT** が返すフィールドが含まれる場合があります。
- **`ACTIVO`** は登録が有効な状態の例です。
