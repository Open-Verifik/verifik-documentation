# 停用成本中心

> 停用成本中心，使其不能再分配给新请求。用量历史会保留。

> Canonical docs: https://docs.verifik.co/verifik-zh/resources/delete-a-cost-center/
### 接口

**DELETE** `https://api.verifik.co/v2/cost-centers/{id}`

停用一个成本中心。记录不会被删除：`active` 变为 `false`，用量历史仍然挂在它上面。新请求不能再使用这个中心。

#### 请求头

| 名称          | 值                 |
| ------------- | ------------------ |
| Content-Type  | `application/json` |
| Authorization | `Bearer <token>`   |

#### 路径参数

#### `id`

**类型:** string
**必填:** 是

要停用的成本中心 id。

### 请求示例

#### cURL

```bash
curl -X DELETE "https://api.verifik.co/v2/cost-centers/6acfbdda92451bac5d0a7ebe" \
  -H "Authorization: Bearer $VERIFIK_TOKEN"
```

#### Node.js

```javascript
const axios = require("axios");

const config = {
  method: "delete",
  url: "https://api.verifik.co/v2/cost-centers/6acfbdda92451bac5d0a7ebe",
  headers: {
    "Content-Type": "application/json",
    "Authorization": "Bearer YOUR_ACCESS_TOKEN"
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

response = requests.delete(
    "https://api.verifik.co/v2/cost-centers/6acfbdda92451bac5d0a7ebe",
    headers={"Authorization": f"Bearer {os.environ['VERIFIK_TOKEN']}"},
)

print(response.json())
```

### 响应示例

#### 200 OK

```json
{
  "data": {
    "_id": "6acfbdda92451bac5d0a7ebe",
    "client": "69c2b824295cd7d276e478ad",
    "name": "西班牙运营",
    "code": "SPAIN-OPS",
    "country": "ES",
    "active": false,
    "createdAt": "2026-10-14T17:37:30.469Z",
    "updatedAt": "2026-10-14T18:05:44.010Z"
  }
}
```

要重新启用，在[更新成本中心](/verifik-zh/resources/update-a-cost-center)中发送 `active: true`。

## 错误响应

```json
{
  "message": "cost_center_not_found",
  "code": "NotFound"
}
```
