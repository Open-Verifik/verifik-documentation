# 🇨🇱 智利 — 公共交通车辆

> 通过 GET /v2/cl/transport-vehicle 按号牌查询智利公共交通 RNT 登记。
> Canonical docs: https://docs.verifik.co/verifik-zh/vehicle-validation/chile/transport-vehicle/

智利公共交通车辆核验服务可查询 **RNT** 登记，获取公交车及其他公共交通号牌的运营商、服务与车辆详情。

## 公共交通车辆查询

### 端点

```
GET https://api.verifik.co/v2/cl/transport-vehicle
```

### 请求头（Headers）

| Name | Value |
| --- | --- |
| Accept | `application/json` |
| Authorization | `Bearer <token>` |

### 参数（Parameters）

| name | type | required | description |
| --- | --- | --- | --- |
| `plate` | string | yes | Chilean license plate. |

### 请求（Request）

#### JavaScript

```javascript
import axios from "axios";

const { data } = await axios.get("https://api.verifik.co/v2/cl/transport-vehicle", {
	params: { plate: "BBCC12" },
	headers: {
		Accept: "application/json",
		Authorization: `Bearer ${process.env.VERIFIK_TOKEN}`,
	},
});
console.log(data);
```

### 响应（Response）

#### 200

```json
{
	"data": {},
	"signature": { "message": "Certified by Verifik.co" }
}
```

#### 404

```json
{ "code": "NotFound", "message": "Record not found." }
```

### 说明

- Sandbox: plates `BBCC12`–`BBCC21`; `ERR404` → 404.
