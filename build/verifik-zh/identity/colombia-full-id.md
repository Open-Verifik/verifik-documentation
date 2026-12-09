# 🇨🇴 哥伦比亚 — 国民身份证（扩展信息）

> 使用 CC 号码与签发日期查询扩展字段。

> Canonical docs: https://docs.verifik.co/verifik-zh/identity/colombia-full-id/
### 端点

```
GET https://api.verifik.co/v2/co/cedula/extra
```

**`documentType`**=`CC`、**`documentNumber`**、签发日 **`date`**（`DD/MM/YYYY`）。也可用 **`POST`** JSON。

### 标头

| Name | Value |
| --- | --- |
| Accept | `application/json` |
| Authorization | `Bearer <token>` |

### 参数

| name | type | required | description |
| --- | --- | --- | --- |
| `documentType` | string | yes | 仅 **`CC`**。 |
| `documentNumber` | string | yes | 无空格号码。 |
| `date` | string | yes | 证件 **签发日期** **`DD/MM/YYYY`**。 |

### 请求

#### Node.js

```javascript
import axios from "axios";

const { data } = await axios.get("https://api.verifik.co/v2/co/cedula/extra", {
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

url = "https://api.verifik.co/v2/co/cedula/extra"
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
		"documentType": "CC",
		"documentNumber": "123456789",
		"fullName": "MATEO VERIFIK",
		"gender": "HOMBRE",
		"isAlive": true
	},
	"signature": {
		"message": "Certified by Verifik.co",
		"dateTime": "August 23, 2022 11:42 AM"
	}
}
```

#### 404 (未找到)

```json
{
	"code": "NotFound",
	"message": "Record not found."
}
```

当官方登记系统（RNEC）确认证件不存在或签发日期与证件号不匹配时返回（经过双重确认）。

#### 409 (上游不可用 / 参数错误)

```json
{
	"code": "Conflict",
	"message": "Endpoint_out_of_service"
}
```

当官方政府注册中心（RNEC / SIMO）发生网络波动、维护或超时时返回。**不扣除额度**。

```json
{
	"code": "MissingParameter",
	"message": "date format required: DD/MM/YYYY\n"
}
```

### 备注

- **`date`** 为 **签发日期**，非出生日期。
- **404 与 409 语义区别**：404 仅用于已确认的不存在记录。当官方登记处宕机或超时时，API 会返回 **409 `Endpoint_out_of_service`** 且不计费。
- 可能包含敏感个人信息。
