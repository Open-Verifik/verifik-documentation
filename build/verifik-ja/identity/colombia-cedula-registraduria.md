# コロンビア — Registraduría（SCCRC）市民照会

> GET /v2/co/cedula/registraduria（Registraduría SCCRC のみ）で文書番号によりコロンビア出生民事登録を照会します。
> Canonical docs: https://docs.verifik.co/verifik-ja/identity/colombia-cedula-registraduria/

**Registraduría Nacional del Estado Civil**（**SCCRC**）の**出生民事登録**（*registro civil de nacimiento*）を、コロンビアの **cédula（CC）** 番号で照会します。

[文書による市民照会](/identity-validation/colombia/colombian-citizen)（`/v2/co/cedula`）と異なり、このエンドポイントは **Registraduría のみ**を使用し、Procuraduría / DIAN は試しません。

## 返却内容

- **`documentNumber`**, **`documentType`**
- **`firstName`**, **`lastName`**, **`fullName`**, **`arrayName`**
- **`sexo`**, **`serial`**
- **`oficina`** / **`expeditionPlace`**, **`fecha`** / **`dateOfBirth`**（取得可能な場合）
- **`recordType`** — `REGISTRO CIVIL DE NACIMIENTO`
- **署名付き** Verifik レスポンス

## API リファレンス

### Endpoint

```
GET https://api.verifik.co/v2/co/cedula/registraduria
```

**`POST`** も同一です。**`GET`** は以下の **query parameters** を使用します。

### Headers

| Name | Value |
| --- | --- |
| Accept | `application/json` |
| Authorization | `Bearer <token>` |

### Parameters

| name | type | required | description | Examples |
| --- | --- | --- | --- | --- |
| `documentType` | string | yes | 必ず **`CC`** | `CC` |
| `documentNumber` | string | yes | コロンビア国民 ID 番号 | `1032386359` |

### Request

#### JavaScript

```javascript
import axios from "axios";

const { data } = await axios.get("https://api.verifik.co/v2/co/cedula/registraduria", {
	params: {
		documentType: "CC",
		documentNumber: "1032386359",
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

url = "https://api.verifik.co/v2/co/cedula/registraduria"
headers = {"Accept": "application/json", "Authorization": f"Bearer {os.getenv('VERIFIK_TOKEN')}"}
params = {"documentType": "CC", "documentNumber": "1032386359"}
r = requests.get(url, headers=headers, params=params)
print(r.json())
```

### Response

#### 200

```json
{
	"data": {
		"documentType": "CC",
		"documentNumber": "1032386359",
		"firstName": "LILIA MANUELA",
		"lastName": "LESPORT FERNANDEZ",
		"fullName": "LILIA MANUELA LESPORT FERNANDEZ",
		"arrayName": ["LILIA", "MANUELA", "LESPORT", "FERNANDEZ"],
		"sexo": "FEMENINO",
		"serial": "0043721066",
		"oficina": "NOTARIA 1 VILLANUEVA - LA GUAJIRA",
		"expeditionPlace": "NOTARIA 1 VILLANUEVA - LA GUAJIRA",
		"fecha": "29 DE DICIEMBRE DE 2009",
		"dateOfBirth": "29 DE DICIEMBRE DE 2009",
		"recordType": "REGISTRO CIVIL DE NACIMIENTO"
	},
	"signature": {
		"dateTime": "July 22, 2026 12:00 PM",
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
	"message": "missing documentNumber"
}
```

## 機能

- SCCRC **文書モード**照会（CC のみ）
- Procuraduría / DIAN なし
- 単一レコード応答
- **GET** と **POST** は同一ハンドラ

### 注意

- **`documentType`** は **`CC`** である必要があります。
- SCCRC の文書検索は、[名前照会](/identity-validation/colombia/colombian-citizen-by-name)で見つかっても **404** になることがあります。
- 一時的な障害は **409**（`Endpoint_out_of_service`）として返る場合があります。
- 関連: [文書照会](/identity-validation/colombia/colombian-citizen)、[名前照会](/identity-validation/colombia/colombian-citizen-by-name)、[シリアル照会](/identity/colombia-registraduria-serial)。
