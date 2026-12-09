# 🇨🇷 哥斯达黎加 — 车辆信息

> 通过 GET /v2/cr/vehicle 与必填的 plate 参数查询哥斯达黎加车辆；返回车主、参数、违章记录及历史车主信息（在数据可用时）。
> Canonical docs: https://docs.verifik.co/verifik-zh/vehicle-validation/costa-rica/

### Endpoint

**GET** `https://api.verifik.co/v2/cr/vehicle`

发送 GET 请求并附带 plate 查询参数（不含空格或标点）。成功响应将包含结构化的车辆数据、车主字段，以及在数据可用时的历史数组。

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `plate` | `string` | Yes | — | 待查询的车牌，不含空格或圆点。 Example: `AA123BA`. |

### Example Query

```json
{
  "plate": "AA123BA"
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "currentOwner": "MARIA ELENA LOPEZ GARCIA",
    "dataVehicle": {
      "engineDisplacement": "1600",
      "estateValue": "$15000000",
      "grossWeight": "1850 kg",
      "netWeight": "1420 kg",
      "noVin": "JTD00000001",
      "occupants": "5",
      "power": "120 HP",
      "traction": "4x2"
    },
    "infractions": [],
    "ownerHistory": [
      {
        "date": "15/01/2020",
        "fullName": "MARIA ELENA LOPEZ GARCIA"
      },
      {
        "date": "10/06/2015",
        "fullName": "JOSE ANTONIO PEREZ RODRIGUEZ"
      }
    ],
    "plate": "AA123BA",
    "vehicle": "TOYOTA COROLLA XLI"
  },
  "signature": {
    "dateTime": "July 27, 2026 3:00 PM",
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

本服务可使用**车牌**返回在哥斯达黎加登记车辆的详细信息。返回数据通常包括当前车主、车辆参数（排量、估价、毛重、净重、载客数、功率、驱动方式）、**违章**记录，以及在数据源公开时的**历史车主**。

适用于车队核查、保险与合规工作流。

## 功能特性

- **车辆信息检索**：从哥斯达黎加车辆登记系统获取完整车辆详情。
- **车牌核验**：核验在哥斯达黎加登记的车辆牌号。
- **当前车主信息**：获取当前车主详情。
- **车辆参数**：获取排量、估价、重量、载客数、功率与驱动方式。
- **违章历史**：获取完整的交通违章历史记录。
- **车主历史**：按时间顺序查看所有历史车主。
- **司法机关**：获取处理违章的司法机关信息。
- **罚单信息**：获取违章的罚单编号与摘要编号。
- **多语言支持**：兼容 JavaScript、Python、PHP 与 Swift。
- **实时数据**：获取最新的车辆信息。
- **完善错误处理**：针对多种场景返回详细错误响应。
- **哥斯达黎加登记接入**：直接对接哥斯达黎加官方车辆数据库。

纯文本 Markdown 参考

### Endpoint

```
GET https://api.verifik.co/v2/cr/vehicle
```

- Query params: `plate`
