# 🇨🇴 哥伦比亚 — RUES 企业完整核验 (v3)

> 通过 NIT 与登记类别查询哥伦比亚 RUES 完整企业信息。GET /v3/co/rues-complete。
> Canonical docs: https://docs.verifik.co/verifik-zh/business-validation/rues-complete-v3/

本接口从哥伦比亚 **RUES**（*Registro Único Empresarial y Social*）按 **NIT** 与 **登记类别（category）** 返回 **完整** 企业档案。若只需 **摘要**，请使用 **`GET /v3/co/rues`**（英文说明：[Colombia RUES (v3)](https://docs.verifik.co/business-validation/colombia-rues-v3)）。

## API 参考

### 端点

```
GET https://api.verifik.co/v3/co/rues-complete
```

应用域名：`GET https://verifik.app/v3/co/rues-complete`

### 请求头

| 名称 | 值 |
| --- | --- |
| Accept | `application/json` |
| Authorization | `Bearer <token>` |

### 参数

| 名称 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| `documentType` | string | 是 | 必须为 **`NIT`**。 |
| `documentNumber` | string | 是 | 税号；服务端会去除非字母数字字符。 |
| `category` | string | 是 | 必填。**`RM`**, **`PROP`**, **`RUNEOL`**, **`RNT`**, **`ESAL`**, **`RESAL`**, **`JUEGOS`**, **`EXTRANJERAS`**。 |

### 说明

- 本路由 **仅** 支持上表参数。**`municipality`**、**`chamber`**、**`page`** **不是** **`GET /v3/co/rues-complete`** 的有效查询参数。
- 完整响应示例见英文文档 [RUES Complete Business Validation (v3)](https://docs.verifik.co/business-validation/rues-complete-v3)。

### 请求示例

#### JavaScript

```javascript
import axios from "axios";

const { data } = await axios.get("https://api.verifik.co/v3/co/rues-complete", {
	params: {
		documentType: "NIT",
		documentNumber: "1121329661",
		category: "RM",
	},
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

url = "https://api.verifik.co/v3/co/rues-complete"
headers = {"Accept": "application/json", "Authorization": f"Bearer {os.getenv('VERIFIK_TOKEN')}"}
params = {"documentType": "NIT", "documentNumber": "1121329661", "category": "RM"}
r = requests.get(url, headers=headers, params=params)
print(r.json())
```
