# 🇨🇴 コロンビア — RUES 企業フル照会 (v3)

> コロンビア RUES で NIT と登録区分から企業のフル情報を取得します。GET /v3/co/rues-complete。
> Canonical docs: https://docs.verifik.co/verifik-ja/business-validation/rues-complete-v3/

コロンビアの **RUES**（*Registro Único Empresarial y Social*）から、**NIT** と **登録区分（category）** に基づき **フル** の企業情報を返します。要約のみ必要な場合は **`GET /v3/co/rues`** を利用してください（英語: [Colombia RUES (v3)](https://docs.verifik.co/business-validation/colombia-rues-v3)）。

## API リファレンス

### エンドポイント

```
GET https://api.verifik.co/v3/co/rues-complete
```

アプリホスト: `GET https://verifik.app/v3/co/rues-complete`

### ヘッダー

| 名前 | 値 |
| --- | --- |
| Accept | `application/json` |
| Authorization | `Bearer <token>` |

### パラメータ

| 名前 | 型 | 必須 | 説明 |
| --- | --- | --- | --- |
| `documentType` | string | はい | 必ず **`NIT`**。 |
| `documentNumber` | string | はい | NIT（サーバー側で英数字以外を除去）。 |
| `category` | string | はい | 必須。**`RM`**, **`PROP`**, **`RUNEOL`**, **`RNT`**, **`ESAL`**, **`RESAL`**, **`JUEGOS`**, **`EXTRANJERAS`**。 |

### メモ

- 上記以外のクエリ（**`municipality`**, **`chamber`**, **`page`** など）は **サポートされません**。
- レスポンス例の詳細は英語ページ [RUES Complete Business Validation (v3)](https://docs.verifik.co/business-validation/rues-complete-v3) を参照してください。

### リクエスト

#### JavaScript

```javascript
import axios from "axios";

const { data } = await axios.get("https://api.verifik.co/v3/co/rues-complete", {
	params: {
		documentType: "NIT",
		documentNumber: "1121329661",
		category: "RM",
	},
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

url = "https://api.verifik.co/v3/co/rues-complete"
headers = {"Accept": "application/json", "Authorization": f"Bearer {os.getenv('VERIFIK_TOKEN')}"}
params = {"documentType": "NIT", "documentNumber": "1121329661", "category": "RM"}
r = requests.get(url, headers=headers, params=params)
print(r.json())
```
