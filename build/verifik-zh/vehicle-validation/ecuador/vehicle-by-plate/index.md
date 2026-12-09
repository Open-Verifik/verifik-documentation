# 🇪🇨 厄瓜多尔 — 车辆核验

> 通过 GET /v3/ec/vehiculo/placa 按车牌查询厄瓜多尔登记车辆详情，并在可用时返回技术规格数据。
> Canonical docs: https://docs.verifik.co/verifik-zh/vehicle-validation/ecuador/vehicle-by-plate/

此服务根据车牌（**`plate`**）返回在厄瓜多尔登记的车辆信息：品牌、型号、年份、类型、VIN、发动机号、检验元数据，以及在可用时返回的技术规格字段。

### Endpoint

```
GET https://api.verifik.co/v3/ec/vehiculo/placa
```

按 **`plate`**（无空格或句点）查询厄瓜多尔车辆。响应在可用时可包含 `brand`、`model`、`year`、`vin`、`engineNumber`、`vehicleClass`、`vehicleType`、`color`、`serviceType`、`revision` 和 `technicalSheet`（`engine`、`performance`、`dimensions`）。适用于**核验**、**保险**、**车队**与**合规**流程。

### Headers

| Name          | Value              |
| ------------- | ------------------ |
| Accept | `application/json` |
| Authorization | `Bearer <token>`   |

### Parameters

| Name | Type | Required | Description | Example |
| ---- | ---- | -------- | ----------- | ------- |
| `plate` | string | **Yes** | 要查询的车牌，不含空格或句点。 | `PBB3239` |

### Request

#### Node.js

```javascript
import axios from 'axios';

const { data } = await axios.get('https://api.verifik.co/v3/ec/vehiculo/placa', {
  params: { plate: 'PBB3239' },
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

url = "https://api.verifik.co/v3/ec/vehiculo/placa"
headers = {"Accept": "application/json", "Authorization": f"Bearer {os.getenv('VERIFIK_TOKEN')}"}
params = {"plate": "PBB3239"}
response = requests.get(url, headers=headers, params=params)
print(response.json())
```

### Response

#### 200

```json
{
  "data": {
    "brand": "CHEVROLET",
    "color": "BLANCO",
    "engineNumber": "ENG10000001",
    "manufactureCountry": "ECUADOR",
    "model": "ONIX LTZ",
    "plate": "PBB3239",
    "previousPlate": null,
    "revision": {
      "registrationFrom": "01-01-2023",
      "registrationUntil": "01-01-2028",
      "lastInspectionYear": "2024",
      "lastInspectionFrom": "01-06-2024",
      "lastInspectionTo": null,
      "inspections": []
    },
    "serviceType": "USO PARTICULAR",
    "technicalSheet": {
      "engine": {
        "engineDescription": "1.4L",
        "fuel": "Petrol (Gasoline)",
        "powerHp": "98 Hp"
      },
      "performance": {
        "cityConsumption": "8.5 l/100 km",
        "highwayConsumption": "6.2 l/100 km"
      },
      "dimensions": {
        "doors": "4",
        "occupants": "5",
        "length": "4500 mm"
      }
    },
    "vehicleClass": "AUTOMOVIL",
    "vehicleType": "SEDAN",
    "vin": "VIN10000001",
    "year": "2019"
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
  "message": "plate format invalid."
}
```

### Notes

- 当无匹配技术数据时，`technicalSheet` 可能为 `null` 或部分填充。
- 根据可用性，`revision` 可能为 `null` 或部分填充。
