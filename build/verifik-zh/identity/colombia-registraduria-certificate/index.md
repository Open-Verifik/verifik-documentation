# 🇨🇴 哥伦比亚 — 选举机构身份证有效性证明（CC）

> 使用 CC 号码与签发日期获取 Registraduría 官方有效性证明（PDF）。

> Canonical docs: https://docs.verifik.co/verifik-zh/identity/colombia-registraduria-certificate/
### 端点

```
GET https://api.verifik.co/v2/co/registraduria/certificado
```

仅适用于 **CC（公民身份证）**。生产环境必填 **`documentType=CC`**、**`documentNumber`** 和签发日期 **`date`**（`DD/MM/YYYY`）。也可用相同字段 **`POST`** JSON。

### 请求头

| Name | Value |
| --- | --- |
| Accept | `application/json` |
| Authorization | `Bearer <token>` |

### 参数

| name | type | required | description |
| --- | --- | --- | --- |
| `documentType` | string | 是 | 必须为 **`CC`**。 |
| `documentNumber` | string | 是 | 无空格、无标点的 CC 号码。 |
| `date` | string | 是 | 证件 **签发日期** **`DD/MM/YYYY`**。 |

### 请求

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

### 响应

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

### 备注

- **`date`** 为 **签发日期**，不是出生日期。
- **`GET`** 与 **`POST`** 共用同一处理逻辑。
- **pdfBase64** 可能含敏感个人信息。
