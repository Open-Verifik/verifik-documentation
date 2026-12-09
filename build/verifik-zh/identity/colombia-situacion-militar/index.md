# 🇨🇴 哥伦比亚 — 兵役状况

> 使用哥伦比亚公民身份证（CC）查询兵役（situación militar）状态。

> Canonical docs: https://docs.verifik.co/verifik-zh/identity/colombia-situacion-militar/
### 端点

```
GET https://api.verifik.co/v2/co/situacion-militar
```

以 **查询参数** 发送 **`documentType=CC`** 与 **`documentNumber`**。仅接受 **CC**（公民身份证）。

### 标头

| Name | Value |
| --- | --- |
| Accept | `application/json` |
| Authorization | `Bearer <token>` |

### 参数

| name | type | required | description |
| --- | --- | --- | --- |
| `documentType` | string | yes | 必须为 `CC`。本接口不接受 CE、PPT 等类型。 |
| `documentNumber` | string | yes | 要查询的身份证编号。 |

### 请求

#### Node.js

```javascript
import axios from "axios";

const { data } = await axios.get("https://api.verifik.co/v2/co/situacion-militar", {
	params: { documentType: "CC", documentNumber: "1121329661" },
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

url = "https://api.verifik.co/v2/co/situacion-militar"
headers = {"Accept": "application/json", "Authorization": f"Bearer {os.getenv('VERIFIK_TOKEN')}"}
params = {"documentType": "CC", "documentNumber": "1121329661"}
r = requests.get(url, headers=headers, params=params)
print(r.json())
```

### 响应

#### 200

```json
{
	"data": {
		"adress": "来源返回的地址或说明文字",
		"documentNumber": "1121329661",
		"documentType": "CC",
		"fullName": "姓 名",
		"place": "记录中的地点文本",
		"remissSince": "适用时的日期或状态文本",
		"state": "兵役状况文本"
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
	"message": "校验错误（缺少查询参数或 documentType 不是 CC）。"
}
```

`adress` 字段名与 API 返回一致（原文拼写）。

### 说明

- **`documentType`** 仅 **`CC`** 有效。
- 字段内容取决于官方系统中的记录，可能有所不同。
