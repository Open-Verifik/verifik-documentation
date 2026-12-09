# 秘鲁 — 车辆信息

> 通过 GET /v3/pe/vehiculo/placa 按车牌查询秘鲁车辆详情，并在可用时返回技术规格数据。
> Canonical docs: https://docs.verifik.co/verifik-zh/vehicle-validation/peru/peruvian-vehicle/

秘鲁车辆信息服务返回某车牌（**`plate`**）的登记车辆详情：品牌、型号、年份、发动机与底盘标识、状态、在可用时返回的车主，以及可选的技术规格字段。

### Endpoint

```
GET https://api.verifik.co/v3/pe/vehiculo/placa
```

按 **`plate`**（无空格或句点）查询秘鲁车辆。响应在可用时可包含 `brand`、`model`、`year`、`engineSerial`、`chasisSerial`、`vin`、`serial`、`color`、`status`、`owners` 和 `technicalSheet`（`engine`、`performance`、`dimensions`）。适用于**核验**、**保险**、**车队**与**合规**流程。

### Headers

| Name          | Value              |
| ------------- | ------------------ |
| Accept | `application/json` |
| Authorization | `Bearer <token>`   |

### Parameters

| Name    | Type   | Required | Description | Example |
| ------- | ------ | -------- | ----------- | ------- |
| `plate` | string | **Yes**  | 要查询的车牌号，不含空格或句点。 | `ABC123` |

### Request

#### Node.js

```javascript
import axios from 'axios';

const { data } = await axios.get('https://api.verifik.co/v3/pe/vehiculo/placa', {
  params: { plate: 'ABC123' },
  headers: {
    Accept: 'application/json',
    Authorization: `Bearer ${process.env.VERIFIK_TOKEN}`,
  },
});
console.log(data);
```

#### Python

```python
import os
import requests

url = "https://api.verifik.co/v3/pe/vehiculo/placa"
headers = {"Accept": "application/json", "Authorization": f"Bearer {os.getenv('VERIFIK_TOKEN')}"}
params = {"plate": "ABC123"}
response = requests.get(url, headers=headers, params=params)
print(response.json())
```

### Response

#### 200

```json
{
  "data": {
    "brand": "TOYOTA",
    "chasisSerial": "CH000001",
    "color": "PLATA METALICO",
    "engineSerial": "EN000001",
    "model": "COROLLA XLI",
    "office": "LIMA",
    "owners": ["SANDBOX OWNER"],
    "plate": "ABC10001",
    "serial": "CH000001",
    "status": "EN CIRCULACION",
    "technicalSheet": {
      "engine": {
        "engineDescription": "1.5L",
        "fuel": "GASOLINA",
        "powerHp": "105"
      },
      "performance": {
        "cityConsumption": "12 km/L",
        "highwayConsumption": "15 km/L"
      },
      "dimensions": {
        "doors": "5",
        "occupants": "7"
      }
    },
    "vin": "CH000001",
    "year": "2022"
  },
  "signature": {
    "dateTime": "July 17, 2026 3:00 PM",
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
  "message": "missing plate\n"
}
```

### Notes

- 当无匹配技术数据时，`technicalSheet` 可能为 `null` 或部分填充。
- 沙箱车牌如 `ABC10001`–`ABC10010` 返回稳定的演示资料。
