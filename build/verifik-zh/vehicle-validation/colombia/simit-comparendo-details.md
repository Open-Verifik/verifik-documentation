# 🇨🇴 SIMIT - 罚单详情

> 通过 GET /v2/co/simit/comparendo 查询单个 SIMIT comparendo 详情。

> Canonical docs: https://docs.verifik.co/verifik-zh/vehicle-validation/colombia/simit-comparendo-details/
### 端点

```
https://api.verifik.co/v2/co/simit/comparendo
```

本服务在提供证件、comparendo 编号和交通机关 ID 时，返回 **单条 SIMIT comparendo 详情**。它与 **列表** 端点 [SIMIT - 罚款](/vehicle-validation/colombia/simit-fines)（`GET /v2/co/simit/comparendos`）配合使用。

### 请求头

| Name | Value |
| --- | --- |
| Accept | `application/json` |
| Authorization | `Bearer <token>` |

### 参数

| Name | Type | Required | Description |
| --- | --- | --- | --- |
| `documentType` | string | Yes | `CC`、`CE`、`PA`、`PPT`、`NIT`、`RC`、`TI`。 |
| `documentNumber` | string | Yes | 证件号码（无空格）。 |
| `numeroComparendo` | string | Yes | SIMIT comparendo 编号。 |
| `idOrganismoTransito` | string | Yes | 交通机关标识符。 |

### 请求

#### Node.js

```javascript
import axios from "axios";

const { data } = await axios.get("https://api.verifik.co/v2/co/simit/comparendo", {
  params: {
    documentType: "CC",
    documentNumber: "10000001",
    numeroComparendo: "2561200100010000000001",
    idOrganismoTransito: "25612100",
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

url = "https://api.verifik.co/v2/co/simit/comparendo"
headers = {"Accept": "application/json", "Authorization": f"Bearer {os.getenv('VERIFIK_TOKEN')}"}
params = {
    "documentType": "CC",
    "documentNumber": "10000001",
    "numeroComparendo": "2561200100010000000001",
    "idOrganismoTransito": "25612100",
}
r = requests.get(url, headers=headers, params=params)
print(r.json())
```

### 响应

#### 200

```json
{
  "data": {
    "numeroComparendo": "2561200100010000000001",
    "idOrganismoTransito": "25612100",
    "direccionComparendo": "CARRERA 43A CON CALLE 10 EL POBLADO",
    "infractorComparendo": "ANDRES ACOSTA",
    "tipoVehiculo": "AUTOMOVIL",
    "servicioVehiculo": "Particular"
  },
  "signature": { "message": "Certified by Verifik.co" }
}
```

#### 404

```json
{ "code": "NotFound", "message": "Record not found." }
```

### 说明

- **列表** comparendos：[SIMIT - 罚款](/vehicle-validation/colombia/simit-fines)。
- Sandbox：CC `10000001`–`10000010`；`90040401` → 404。
