# 秘鲁 — 阿雷基帕 SETARE 出租车运营许可

> 通过 GET /v2/pe/vehiculo/setare-arequipa 验证车辆在秘鲁阿雷基帕是否持有有效的 SETARE 出租车运营许可。
> Canonical docs: https://docs.verifik.co/verifik-zh/vehicle-validation/peru/setare-arequipa/

### Endpoint

```
GET https://api.verifik.co/v2/pe/vehiculo/setare-arequipa
```

根据秘鲁阿雷基帕市政官方记录，按车牌号（**`plate`**）验证车辆是否具备 **SETARE** 出租车运营许可，并返回 `hasActivePermit`、`latestPermit` 和 `permits`。

### 请求头（Headers）

| 名称          | 值                 |
| ------------- | ------------------ |
| Accept        | `application/json` |
| Authorization | `Bearer <token>`   |

### 参数（Parameters）

| 名称    | 类型   | 必填   | 描述                                                     | 示例     |
| ------- | ------ | ------ | -------------------------------------------------------- | -------- |
| `plate` | string | **是** | 要查询的车牌号（不含空格或连字符的 6 位字母数字，如 `V3D236`）。 | `V3D236` |

### 请求（Request）

#### JavaScript

```javascript
import axios from 'axios';

const { data } = await axios.get('https://api.verifik.co/v2/pe/vehiculo/setare-arequipa', {
  params: { plate: 'V3D236' },
  headers: { Accept: 'application/json', Authorization: 'Bearer <您的令牌>' },
});
console.log(data);
```

#### Python

```python
import http.client

conn = http.client.HTTPSConnection("api.verifik.co")
headers = {"Accept": "application/json", "Authorization": "Bearer <您的令牌>"}
conn.request("GET", "/v2/pe/vehiculo/setare-arequipa?plate=V3D236", headers=headers)
print(conn.getresponse().read().decode("utf-8"))
```

### 响应（Response）

#### 200

```json
{
  "data": {
    "hasActivePermit": true,
    "latestPermit": {
      "permitNumber": "24581",
      "manufactureYear": "2021",
      "plate": "ABC10001",
      "permitType": "Definitivo",
      "companyName": "EMPRESA DE TAXIS AREQUIPA FORMAL S.A.C.",
      "issueDate": "2024-03-15",
      "expirationDate": "2029-03-15",
      "status": "Vigente"
    },
    "permits": [
      {
        "permitNumber": "24581",
        "manufactureYear": "2021",
        "plate": "ABC10001",
        "permitType": "Definitivo",
        "companyName": "EMPRESA DE TAXIS AREQUIPA FORMAL S.A.C.",
        "issueDate": "2024-03-15",
        "expirationDate": "2029-03-15",
        "status": "Vigente"
      }
    ],
    "plate": "ABC10001"
  },
  "signature": {
    "dateTime": "November 13, 2026 5:43 PM",
    "message": "Certified by Verifik.co"
  }
}
```

#### 404

```json
{
  "code": "NotFound",
  "message": "Placa no encontrada"
}
```

#### 409

```json
{
  "code": "MissingParameter",
  "message": "missing plate\n"
}
```

### 说明

- 请传入不含空格或连字符的 6 位车牌号（`plate`）。
- 在**沙盒模式**下，`ABC10001` 返回有效许可（`Vigente`），`ABC10002` 返回已过期许可（`Vencido`）。
