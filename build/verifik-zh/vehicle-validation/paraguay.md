# 🇵🇾 巴拉圭 — 车辆信息

> 巴拉圭车辆核验服务，按车牌检索完整车辆信息。
> Canonical docs: https://docs.verifik.co/verifik-zh/vehicle-validation/paraguay/

### Endpoint

**GET** `https://api.verifik.co/v2/py/vehicle`

通过 plate（车牌）查询巴拉圭车辆。返回车辆与车主等信息，用于 车辆核验 与 合规。

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `plate` | `string` | Yes | — | 待查询的车牌。 Example: `ABC123`. |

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
    "axles": "3",
    "brand": "MERCEDES BENZ",
    "chassis": "9BM958207GB012345",
    "owner": "CI086-COOPERATIVA CHORTITZER LTDA.",
    "plate": "ABC123",
    "service": "CARGA NACIONAL",
    "situation": "VENCIDA",
    "type": "CAMION CISTERNA",
    "year": "2023"
  },
  "signature": {
    "dateTime": "June 24, 2024 7:34 PM",
    "message": "Certified by Verifik.co"
  },
  "id": "Z4ALR"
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

本服务可使用车牌返回巴拉圭车辆的详细信息。响应中包含车辆的品牌、底盘号、类型、年份、轴数、车主姓名、服务类型、当前状态及车牌号。

该信息可用于车辆核验、车主核查及合规监控等多种场景。

## 功能特性

- **车辆信息检索**：从巴拉圭车辆登记系统获取完整车辆详情。
- **车牌核验**：核验在巴拉圭登记的车辆牌号。
- **车辆参数**：获取详细车辆参数，包括：
  - 品牌与制造商信息
  - 用于车辆识别的底盘号
  - 车辆类型与分类
  - 制造年份与车型详情
  - 车辆配置中的轴数
- **车主信息**：获取当前车主详情。
- **服务类型分类**：获取车辆的服务类型（例如 CARGA NACIONAL）。
- **车辆状态监控**：获取车辆当前状况与状态。
- **合规核验**：核验车辆合规与登记状态。
- **多语言支持**：兼容 JavaScript、Python、PHP 与 Swift。
- **实时数据**：获取最新的车辆信息。
- **完善错误处理**：针对多种场景返回详细错误响应。
- **巴拉圭登记接入**：直接对接巴拉圭官方车辆数据库。
- **多种车型**：支持卡车、油罐车与其他商用车等多种车辆类型。
- **车主核验**：用于法律与商业目的的车主核验。

纯文本 Markdown 参考

### Endpoint

```
GET https://api.verifik.co/v2/py/vehicle
```

- Query params: `plate`
