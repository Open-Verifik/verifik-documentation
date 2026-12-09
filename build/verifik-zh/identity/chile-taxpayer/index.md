# 智利 — 纳税人（RUT）查询

> 通过 RUT 查询智利纳税人记录：从面向税务的数据源获取结构化姓名字段，适用于 KYB、开票与供应商核查。
> Canonical docs: https://docs.verifik.co/verifik-zh/identity/chile-taxpayer/

当您需要针对智利 **RUT** 获取**面向纳税人**的身份数据时（而非民事登记 cedula 流程），请使用此接口。它与**[智利身份核验](/identity/chile)**（`v2/cl/cedula`）形成互补 —— 后者面向 **RUN/民事**登记查询。

## API 参考

### Endpoint

```
https://api.verifik.co/v2/cl/taxpayer
```

返回与**税务登记**相关的姓名字段与标识 —— 适用于 **KYB**、**供应商开通**与**发票**校验等场景，要求 **RUT** 与**已登记的纳税人**数据相符。

### 请求头（Headers）

| 名称 | 取值 |
| --- | --- |
| Accept | `application/json` |
| Authorization | `Bearer <token>` |

### 参数（Parameters）

| 名称 | 类型 | 必填 | 描述 |
| --- | --- | --- | --- |
| `documentType` | string | 是 | 必须为 `RUT`。 |
| `documentNumber` | string | 是 | 税务标识（仅数字；服务端会进行格式归一化）。 |

### 请求（Request）

#### Node.js

```javascript
import axios from "axios";

const { data } = await axios.get("https://api.verifik.co/v2/cl/taxpayer", {
  params: { documentType: "RUT", documentNumber: "263007905" },
  headers: { Accept: "application/json", Authorization: `Bearer ${process.env.VERIFIK_TOKEN}` },
});
console.log(data);
```

#### Python

```python
import os, requests

url = "https://api.verifik.co/v2/cl/taxpayer"
headers = {"Accept": "application/json", "Authorization": f"Bearer {os.getenv('VERIFIK_TOKEN')}"}
params = {"documentType": "RUT", "documentNumber": "263007905"}
r = requests.get(url, headers=headers, params=params)
print(r.json())
```

### 响应（Response）

#### 200

```json
{
  "data": {
    "arrayName": ["RICHARD", "DANIEL", "BARBERA", "MARICHAL"],
    "documentNumber": "263007905",
    "documentType": "RUT",
    "firstName": "RICHARD DANIEL",
    "fullName": "RICHARD DANIEL BARBERA MARICHAL",
    "lastName": "BARBERA MARICHAL"
  },
  "signature": {
    "dateTime": "April 9, 2026 3:02 PM",
    "message": "Certified by Verifik.co"
  },
  "id": "S40CG"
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
  "message": "documentNumber maximum length exceeded.\n"
}
```

### 备注

- 对于民事登记中的 **RUN** 身份匹配，推荐使用 **`v2/cl/cedula`**；当 **RUT 纳税人**记录为权威数据源时，请使用 **`v2/cl/taxpayer`**。
