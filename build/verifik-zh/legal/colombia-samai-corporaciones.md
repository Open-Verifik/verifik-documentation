# 哥伦比亚 — SAMAI 机构目录

> 列出用于查询行政案件的 SAMAI 机构代码。
> Canonical docs: https://docs.verifik.co/verifik-zh/legal/colombia-samai-corporaciones/

### Endpoint

**GET** `https://api.verifik.co/v2/co/samai/corporaciones`

无查询参数。将返回的代码用于 SAMAI 案件查询。

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Sample Responses

#### 200

机构目录。

```json
{
  "data": [
    {
      "code": "1100103",
      "name": "Consejo de Estado"
    }
  ],
  "signature": {
    "dateTime": "January 2, 2027 8:00 AM",
    "message": "Certified by Verifik.co"
  },
  "id": "DOC12"
}
```

#### 409 数据源

数据源不可用。

```json
{
  "code": "Conflict",
  "message": "source_unavailable"
}
```

#### 402 额度

额度不足。

```json
{
  "code": "PaymentRequired",
  "message": "insufficient_credits"
}
```

该端点以 `code` 和 `name` 返回 SAMAI 机构目录。请把 `code` 作为 `corporacion` 传给 [SAMAI 案件查询](/verifik-zh/legal/colombia-samai-procesos)。

正式查询成功时收取 **$0.10**。失败或未找到结果的查询不收费。

### 端点

```http
GET https://api.verifik.co/v2/co/samai/corporaciones
```

目录是数组。如果数据源没有返回记录，空目录仍是成功响应。

### 请求头

| 参数 | 值 | 说明 |
| --- | --- | --- |
| Accept | `application/json` | 响应格式。 |
| Authorization | `Bearer <token>` | 客户端 JWT。 |

### 参数

| 参数 | 类型 | 必填 | 说明 | 示例 |
| --- | --- | --- | --- | --- |
| — | — | 否 | 无参数。 | — |

### 请求

#### Node.js

```javascript
import axios from "axios";

const { data } = await axios.get("https://api.verifik.co/v2/co/samai/corporaciones", {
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

url = "https://api.verifik.co/v2/co/samai/corporaciones"
params = None
headers = {"Accept": "application/json", "Authorization": f"Bearer {os.getenv('VERIFIK_TOKEN')}"}
r = requests.get(url, headers=headers, params=params)
print(r.json())
```

#### cURL

```bash
curl -sS -X GET "https://api.verifik.co/v2/co/samai/corporaciones" \
  -H "Accept: application/json" \
  -H "Authorization: Bearer $VERIFIK_TOKEN"
```

### 响应

#### 200

```json
{
  "data": [
    {
      "code": "1100103",
      "name": "Consejo de Estado"
    }
  ],
  "signature": {
    "dateTime": "January 2, 2027 8:00 AM",
    "message": "Certified by Verifik.co"
  },
  "id": "DOC12"
}
```

#### 409 数据源

```json
{
  "code": "Conflict",
  "message": "source_unavailable"
}
```

#### 402 额度

```json
{
  "code": "PaymentRequired",
  "message": "insufficient_credits"
}
```

## 沙盒

沙盒令牌返回下方固定样例，不扣减额度。请求校验仍然生效。

沙盒返回一条样例机构：`1100103` / `Consejo de Estado`。

### 备注

- 没有查询参数。
- 价格：每次成功的正式查询 $0.10。
- 在 [SAMAI 案件查询](/verifik-zh/legal/colombia-samai-procesos) 中使用该代码。
