# 列出成本中心

> 列出账户上的成本中心，可按启用状态、国家和页码筛选。

> Canonical docs: https://docs.verifik.co/verifik-zh/resources/list-all-cost-centers/
### 接口

**GET** `https://api.verifik.co/v2/cost-centers`

返回账户上的成本中心，先按国家、再按名称排序。

#### 请求头

| 名称          | 值                 |
| ------------- | ------------------ |
| Content-Type  | `application/json` |
| Authorization | `Bearer <token>`   |

#### 查询参数

#### `active`

**类型:** boolean
**必填:** 否

`true` 只返回启用的，`false` 只返回停用的。省略则两者都返回。

#### `country`

**类型:** string
**必填:** 否

ISO-2 国家代码，例如 `ES`。

#### `page`

**类型:** number
**必填:** 否

页码，从 1 开始。

#### `limit`

**类型:** number
**必填:** 否

每页条数。默认 50，最多 100。

### 请求示例

#### cURL

```bash
curl "https://api.verifik.co/v2/cost-centers?active=true&country=ES&page=1&limit=50" \
  -H "Authorization: Bearer $VERIFIK_TOKEN"
```

#### Node.js

```javascript
const axios = require("axios");

const config = {
  method: "get",
  url: "https://api.verifik.co/v2/cost-centers",
  headers: {
    "Content-Type": "application/json",
    "Authorization": "Bearer YOUR_ACCESS_TOKEN"
  },
  params: {
    active: true,
    country: "ES",
    page: 1,
    limit: 50
  }
};

axios.request(config)
.then((response) => {
  console.log(JSON.stringify(response.data));
})
.catch((error) => {
  console.log(error);
});
```

#### Python

```python
import os
import requests

response = requests.get(
    "https://api.verifik.co/v2/cost-centers",
    headers={"Authorization": f"Bearer {os.environ['VERIFIK_TOKEN']}"},
    params={"active": "true", "country": "ES", "page": 1, "limit": 50},
)

print(response.json())
```

### 响应示例

#### 200 OK

```json
{
  "data": [
    {
      "_id": "6acfbdda92451bac5d0a7ebe",
      "client": "69c2b824295cd7d276e478ad",
      "name": "西班牙运营",
      "code": "SPAIN-OPS",
      "country": "ES",
      "active": true,
      "createdAt": "2026-10-14T17:37:30.469Z",
      "updatedAt": "2026-10-14T17:37:30.469Z"
    }
  ],
  "total": 1,
  "page": 1,
  "pages": 1,
  "limit": 50
}
```

`data` 中的每一项都是一个[成本中心对象](/verifik-zh/resources/the-cost-center-object)。

## 错误响应

无效的查询，例如 `limit` 大于 100，或 `country` 不是两个字母：

```json
{
  "message": "\"limit\" must be less than or equal to 100",
  "code": "MissingParameter"
}
```
