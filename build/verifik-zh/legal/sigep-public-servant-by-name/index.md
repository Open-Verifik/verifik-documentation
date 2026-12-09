# 🇨🇴 哥伦比亚 — SIGEP（按姓名）

> 使用全名搜索哥伦比亚 SIGEP 公职人员与承包商目录。

> Canonical docs: https://docs.verifik.co/verifik-zh/legal/sigep-public-servant-by-name/
### 端点

```
GET https://api.verifik.co/v2/co/sigep/name
```

使用查询参数 **`fullName`**。若已知**证件号码**，请优先使用 [SIGEP（按证件）](/verifik-zh/legal/sigep-public-servant-by-number)。

### 标头

| Name | Value |
| --- | --- |
| Accept | `application/json` |
| Authorization | `Bearer <token>` |

### 参数

| name | type | required | description |
| --- | --- | --- | --- |
| `fullName` | string | yes | 要搜索的全名。 |

### 请求

#### Node.js

```javascript
import axios from "axios";

const { data } = await axios.get("https://api.verifik.co/v2/co/sigep/name", {
	params: { fullName: "FRANCIA ELENA MARQUEZ MINA" },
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

url = "https://api.verifik.co/v2/co/sigep/name"
headers = {"Accept": "application/json", "Authorization": f"Bearer {os.getenv('VERIFIK_TOKEN')}"}
params = {"fullName": "FRANCIA ELENA MARQUEZ MINA"}
r = requests.get(url, headers=headers, params=params)
print(r.json())
```

### 响应

#### 200

```json
{
	"data": {
		"fullName": "FRANCIA ELENA MARQUEZ MINA",
		"legend": "",
		"records": []
	},
	"signature": {
		"message": "Certified by Verifik.co",
		"dateTime": "October 27, 2025 8:46 AM"
	},
	"id": "4ROH0"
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
	"message": "missing fullName\n"
}
```

### 说明

- 必须提供 **`fullName`**。
- 可能返回 **200** 且 **`records`** 为空。
- 上游不可用时可能出现 **409** `Endpoint_out_of_service`。
