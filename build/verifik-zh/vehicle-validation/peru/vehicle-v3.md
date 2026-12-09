# 秘鲁 — 车辆信息 (v3)

> 通过 GET /v3/pe/vehiculo/placa 按车牌查询秘鲁车辆详情，并在可用时返回尺寸等技术规格数据。
> Canonical docs: https://docs.verifik.co/verifik-zh/vehicle-validation/peru/vehicle-v3/

### Endpoint

**GET** `https://api.verifik.co/v3/pe/vehiculo/placa`

秘鲁车辆信息 v3 服务按车牌号（plate）返回登记车辆详情，并在可用时返回 technicalSheet（engine、performance 以及包含车长、车宽、车高、轴距、整备质量、油箱容积、车门数与座位数在内的 dimensions）。

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `plate` | `string` | Yes | — | 要查询的车牌号，不含空格或句点。 Example: `ABC123`. |

### Example Query

```json
{
  "plate": "ABC123"
}
```

### Sample Responses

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
    "owners": [
      "SANDBOX OWNER"
    ],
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
        "length": "4630 mm",
        "width": "1780 mm",
        "height": "1435 mm",
        "wheelbase": "2700 mm",
        "curbWeight": "1280 kg",
        "fuelTank": "50 l",
        "doors": "4",
        "occupants": "5"
      }
    },
    "vin": "CH000001",
    "year": "2022"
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

### 说明

- 当无匹配技术规格数据时，`technicalSheet`（包含 `dimensions` 中的 `length`、`width`、`height`、`wheelbase`、`curbWeight`、`fuelTank`、`doors`、`occupants`）可能为 `null` 或部分填充。
- 在**沙盒模式**下，`ABC10001`–`ABC10010` 返回稳定的演示车辆档案。

纯文本 Markdown 参考

### Endpoint

```
GET https://api.verifik.co/v3/pe/vehiculo/placa
```

- Query params: `plate`
