# 🇨🇴 哥伦比亚 — 司法程序

> 使用 CC 或 NIT 查询哥伦比亚法院案件列表（Rama Judicial）。

> Canonical docs: https://docs.verifik.co/verifik-zh/legal/colombian-legal-processes/
### 端点

```
GET https://api.verifik.co/v2/co/rama/procesos
```

在 **query** 中传入 **`documentType`**（`CC` 或 `NIT`）和 **`documentNumber`**。司法查询依赖**姓名匹配**，可能返回空列表。

### 标头

| Name | Value |
| --- | --- |
| Accept | `application/json` |
| Authorization | `Bearer <token>` |

### 参数

| name | type | required | description |
| --- | --- | --- | --- |
| `documentType` | string | yes | `CC` 或 `NIT`。 |
| `documentNumber` | string | yes | 要查询的号码。 |

### 请求

#### Node.js

```javascript
import axios from "axios";

const { data } = await axios.get("https://api.verifik.co/v2/co/rama/procesos", {
	params: { documentType: "CC", documentNumber: "123456789" },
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

url = "https://api.verifik.co/v2/co/rama/procesos"
headers = {"Accept": "application/json", "Authorization": f"Bearer {os.getenv('VERIFIK_TOKEN')}"}
params = {"documentType": "CC", "documentNumber": "123456789"}
r = requests.get(url, headers=headers, params=params)
print(r.json())
```

### 响应

#### 200

```json
{
	"data": {
		"consultedSubject": "MATEO VERIFIK",
		"documentNumber": "123456789",
		"documentType": "CC",
		"list": [
			{
				"despacho": "JUZGADO XXX CIVIL MUNICIPAL DE BOGOTÁ ",
				"departamento": "BOGOTÁ",
				"fechaProceso": "2007-09-21T00:00:00",
				"llaveProceso": "110014003XXXXXXXXX"
			}
		],
		"pagination": {
			"page": "1",
			"pages": "2",
			"records": "21"
		}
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

#### 409

```json
{
	"code": "MissingParameter",
	"message": "校验错误（documentType 须为 CC 或 NIT）。"
}
```

### 说明

- **`documentType`** 仅 **`CC`** 与 **`NIT`**。
- 可能出现**空列表**。
