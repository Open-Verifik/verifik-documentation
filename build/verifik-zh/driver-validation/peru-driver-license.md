# 驾驶证（秘鲁）

> 通过 GET /v2/pe/driver-license 按 DNI 查询秘鲁驾驶证。返回官方记录中可用的类别、状态、有效期、限制及签发信息。
> Canonical docs: https://docs.verifik.co/verifik-zh/driver-validation/peru-driver-license/

### Endpoint

```
GET https://api.verifik.co/v2/pe/driver-license
```

按 **DNI** 查询秘鲁 **驾驶证**（类别、状态、有效期、限制等）。

### 请求头（Headers）

| 名称           | 取值               |
| -------------- | ------------------ |
| Accept         | `application/json` |
| Authorization  | `Bearer <token>`   |

### 参数（Parameters）

| 名称              | 类型   | 必填   | 描述                         | 示例       |
| ----------------- | ------ | ------ | ---------------------------- | ---------- |
| `documentType`    | string | **是** | 证件类型。取值：`DNI`。      | `DNI`      |
| `documentNumber`  | string | **是** | DNI 号码（6–8 位数字）。     | `10000001` |

### 请求（Request）

#### JavaScript

```javascript
import axios from 'axios';

const { data } = await axios.get('https://api.verifik.co/v2/pe/driver-license', {
  params: { documentType: 'DNI', documentNumber: '10000001' },
  headers: { Accept: 'application/json', Authorization: 'Bearer <您的令牌>' },
});
console.log(data);
```

#### Python

```python
import http.client

conn = http.client.HTTPSConnection("api.verifik.co")
headers = {"Accept": "application/json", "Authorization": "Bearer <您的令牌>"}
conn.request("GET", "/v2/pe/driver-license?documentType=DNI&documentNumber=10000001", headers=headers)
print(conn.getresponse().read().decode("utf-8"))
```

### 响应（Response）

#### 200

```json
{
  "data": {
    "documentType": "DNI",
    "documentNumber": "10000001",
    "firstName": "MARIA ELENA",
    "fullName": "MARIA ELENA LOPEZ GARCIA",
    "hasLicensesA": true,
    "hasProcedureInProgress": false,
    "hasProcedureInProgressA": false,
    "hasProcedureInProgressB": false,
    "licenses": [
      {
        "licenseNumber": "R10000001",
        "licenseCategory": "A IIb",
        "licenseStatus": "Vigente",
        "expirationDate": "14/12/2027",
        "restrictions": "SIN RESTRICCIONES"
      }
    ],
    "procedures": [
      {
        "procedure": "Revalidación",
        "category": "A IIb",
        "status": "Vigente"
      }
    ],
    "regulatoryCourses": [{ "hours": 6 }],
    "tickets": [],
    "sanctions": null
  },
  "signature": {
    "dateTime": "June 23, 2026 10:00 AM",
    "message": "Certified by Verifik.co"
  }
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
  "message": "missing documentType\n. missing documentNumber\n"
}
```

### 说明

- 仅支持 `documentType=DNI`。
- 若 `hasProcedureInProgressA` 或 `hasProcedureInProgressB` 表示存在正在办理的驾照手续，则 `hasProcedureInProgress` 为 `true`。
- **沙盒模式**：`documentNumber` **10000001**–**10000010**；`90040401` → **404**。
