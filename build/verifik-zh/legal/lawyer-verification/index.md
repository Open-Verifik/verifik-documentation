# 🇨🇴 哥伦比亚 — 律师查询

> 使用 CC、CE 或 NIT 查询哥伦比亚公开律师登记信息。

> Canonical docs: https://docs.verifik.co/verifik-zh/legal/lawyer-verification/
### 端点

```
GET https://api.verifik.co/v2/co/rama/abogados
```

在 **query** 中传入 **`documentType`**（`CC`、`CE` 或 `NIT`）和 **`documentNumber`**。登记条目在 **`results`** 数组中返回。

### 标头

| Name | Value |
| --- | --- |
| Accept | `application/json` |
| Authorization | `Bearer <token>` |

### 参数

| name | type | required | description |
| --- | --- | --- | --- |
| `documentType` | string | yes | `CC`、`CE` 或 `NIT`。 |
| `documentNumber` | string | yes | 要查询的证件或税号。 |

### 请求

#### Node.js

```javascript
import axios from "axios";

const { data } = await axios.get("https://api.verifik.co/v2/co/rama/abogados", {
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

url = "https://api.verifik.co/v2/co/rama/abogados"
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
		"documentNumber": "123456789",
		"documentType": "CC",
		"firstName": "María",
		"fullName": "María González López",
		"lastName": "González López",
		"results": [
			{
				"documentNumber": "123456789",
				"documentTypeName": "Cédula de ciudadanía",
				"firstName": "María",
				"lastName": "González López",
				"statusName": "Vigente",
				"tarcarliceNumber": "987654"
			}
		]
	},
	"signature": {
		"message": "Certified by Verifik.co",
		"dateTime": "April 20, 2026 10:00 AM"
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
	"message": "校验错误（documentType 须为 CC、CE 或 NIT）。"
}
```

### 说明

- **`documentType`** 仅支持 **`CC`**、**`CE`**、**`NIT`**。
- 无匹配记录时可能返回 **404**。
