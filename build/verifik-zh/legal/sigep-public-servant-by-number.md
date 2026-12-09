# 🇨🇴 哥伦比亚 — SIGEP（按证件）

> 使用 CC 或 NIT 查询哥伦比亚 SIGEP 公职人员与承包商目录信息。

> Canonical docs: https://docs.verifik.co/verifik-zh/legal/sigep-public-servant-by-number/
### 端点

```
GET https://api.verifik.co/v2/co/sigep/number
```

通过 **`documentType`** 与 **`documentNumber`** 查询。若仅按**全名**搜索，请使用 [SIGEP（按姓名）](/verifik-zh/legal/sigep-public-servant-by-name)。

### 标头

| Name | Value |
| --- | --- |
| Accept | `application/json` |
| Authorization | `Bearer <token>` |

### 参数

| name | type | required | description |
| --- | --- | --- | --- |
| `documentType` | string | yes | **`CC`** 或 **`NIT`**（API 校验）。 |
| `documentNumber` | string | yes | 不含空格与标点。 |

### 请求

#### Node.js

```javascript
import axios from "axios";

const { data } = await axios.get("https://api.verifik.co/v2/co/sigep/number", {
	params: { documentType: "CC", documentNumber: "34503110" },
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

url = "https://api.verifik.co/v2/co/sigep/number"
headers = {"Accept": "application/json", "Authorization": f"Bearer {os.getenv('VERIFIK_TOKEN')}"}
params = {"documentType": "CC", "documentNumber": "34503110"}
r = requests.get(url, headers=headers, params=params)
print(r.json())
```

### 响应

#### 200

```json
{
	"data": {
		"fullName": "FRANCIA ELENA MARQUEZ MINA",
		"documentType": "CC",
		"documentNumber": "34503110",
		"records": [],
		"legend": ""
	},
	"signature": {
		"message": "Certified by Verifik.co",
		"dateTime": "October 27, 2025 8:49 AM"
	},
	"id": "VMH0I"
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
	"message": "documentType must be one of: [CC,NIT]"
}
```

### 说明

- **`documentType`** 仅支持 **`CC`** / **`NIT`**。
- 可能出现 **200** 且 **`records`** 为空。
