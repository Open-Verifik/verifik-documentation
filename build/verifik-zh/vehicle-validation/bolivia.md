# 🇧🇴 玻利维亚 — 车辆信息

> 通过车牌查询玻利维亚登记车辆信息（品牌、类别、登记地、用途等）。
> Canonical docs: https://docs.verifik.co/verifik-zh/vehicle-validation/bolivia/

按车牌查询玻利维亚登记车辆，可返回保单号、品牌、类别、登记地、服务类型（如私人）及型号等信息。

### 端点

```
GET https://api.verifik.co/v2/bo/vehicle
```

使用 **`plate`**（车牌）查询车辆登记与基本信息。

### 标头

| Name | Value |
| --- | --- |
| Accept | `application/json` |
| Authorization | `Bearer <token>` |

### 参数

| name | type | required | description |
| --- | --- | --- | --- |
| `plate` | string | yes | 待查询车牌。 |

### 请求

#### Node.js

```javascript
import axios from "axios";

const { data } = await axios.get("https://api.verifik.co/v2/bo/vehicle", {
	params: { plate: "ABC1234" },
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

url = "https://api.verifik.co/v2/bo/vehicle"
headers = {"Accept": "application/json", "Authorization": f"Bearer {os.getenv('VERIFIK_TOKEN')}"}
params = {"plate": "ABC1234"}
r = requests.get(url, headers=headers, params=params)
print(r.json())
```

### 响应

#### 200

```json
{
	"data": {
		"Policy": "180680443",
		"brand": "BAJAJ",
		"clase": "MOTOCICLETA - TRABAJO",
		"declaratory": "GRAL. SAAVEDRA",
		"plate": "1234ZYL",
		"service": "PARTICULAR",
		"type": "BOXER 150"
	},
	"signature": {
		"dateTime": "July 26, 2024 4:55 PM",
		"message": "Certified by Verifik.co"
	},
	"id": "ZX35K"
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
	"message": "missing plate\n"
}
```

### 备注

- 响应字段名（如 `clase`、`Policy`）与上游玻利维亚登记源保持一致。
