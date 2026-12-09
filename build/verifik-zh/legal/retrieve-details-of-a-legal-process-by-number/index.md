# 🇨🇴 哥伦比亚 — 司法程序详情

> 使用程序编号查询哥伦比亚特定案件的详情（当事方、诉讼行为等）(Rama Judicial)。

> Canonical docs: https://docs.verifik.co/verifik-zh/legal/retrieve-details-of-a-legal-process-by-number/
### 端点

```
GET https://api.verifik.co/v2/co/rama/proceso
```

将 **`processNumber`** 作为 **路径最后一段**。通常取自 [司法程序](/verifik-zh/legal/colombian-legal-processes) 列表中的 **`llaveProceso`**。

### 标头

| Name | Value |
| --- | --- |
| Accept | `application/json` |
| Authorization | `Bearer <token>` |

### 参数

| name | type | required | description |
| --- | --- | --- | --- |
| `processNumber` | string | yes | 路径参数，至少 7 个字符。 |

### 请求

#### Node.js

```javascript
import axios from "axios";

const processNumber = "18738473";

const { data } = await axios.get(
	`https://api.verifik.co/v2/co/rama/proceso/${processNumber}`,
	{
		headers: {
			Accept: "application/json",
			Authorization: `Bearer ${process.env.VERIFIK_TOKEN}`,
		},
	},
);
console.log(data);
```

#### Python

```python
import os, requests

process_number = "18738473"
url = f"https://api.verifik.co/v2/co/rama/proceso/{process_number}"
headers = {
    "Accept": "application/json",
    "Authorization": f"Bearer {os.getenv('VERIFIK_TOKEN')}",
}
r = requests.get(url, headers=headers)
print(r.json())
```

### 响应

#### 200

```json
{
	"data": {
		"processNumber": "18738473",
		"details": {},
		"subjects": [],
		"actions": []
	},
	"signature": {
		"message": "Certified by Verifik.co",
		"dateTime": "August 30, 2022 1:26 PM"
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
	"message": "\"processNumber\" length must be at least 7 characters long"
}
```

### 说明

- **`processNumber`** 放在 **URL 路径**中（界面可能以 `processNumber` 字段展示）。
- **409** 常见原因为缺少参数或长度不足 7 位。
