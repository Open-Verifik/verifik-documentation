# 🇪🇨 厄瓜多尔 — 车辆核验

> 通过 GET /v3/ec/vehiculo/placa 按车牌查询厄瓜多尔登记车辆详情，并在可用时返回技术规格数据。
> Canonical docs: https://docs.verifik.co/verifik-zh/vehicle-validation/ecuador/vehicle-by-plate/

### Endpoint

**GET** `https://api.verifik.co/v3/ec/vehiculo/placa`

按 plate（无空格或句点）查询厄瓜多尔车辆。响应在可用时可包含 brand、model、year、vin、engineNumber、vehicleClass、vehicleType、color、serviceType、revision 和 technicalSheet（engine、performance、dimensions）。适用于核验、保险、车队与合规流程。

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `plate` | `string` | Yes | — | 要查询的车牌，不含空格或句点。 Example: `PBB3239`. |

### Example Query

```json
{
  "plate": "PBB3239"
}
```

### Sample Responses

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

此服务根据车牌（**`plate`**）返回在厄瓜多尔登记的车辆信息：品牌、型号、年份、类型、VIN、发动机号、检验元数据，以及在可用时返回的技术规格字段。

### Notes

- 当无匹配技术数据时，`technicalSheet` 可能为 `null` 或部分填充。
- 根据可用性，`revision` 可能为 `null` 或部分填充。

纯文本 Markdown 参考

### Endpoint

```
GET https://api.verifik.co/v3/ec/vehiculo/placa
```

- Query params: `plate`
