# 墨西哥

> 通过车牌查询墨西哥车辆信息
> Canonical docs: https://docs.verifik.co/verifik-zh/vehicle-validation/mexico/

### Endpoint

**GET** `https://api.verifik.co/v2/mx/vehiculo/placa`

车辆信息服务可基于墨西哥车辆的车牌返回其详细信息。该服务专门返回车辆的品牌、车型、年份、VIN 及其他相关信息。请通过 GET 请求将车牌作为 plate 查询参数传入；命中匹配时，响应将返回与登记相关的字段。

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `plate` | `String` | Yes | — | 待查询的车辆牌号。 Example: `ABC1234`. |

### Example Query

```json
{
  "plate": "ABC1234"
}
```

### Sample Responses

#### 200

```json
{
  "success": true,
  "data": {
    "plate": "ABC1234",
    "make": "Nissan",
    "model": "Sentra",
    "year": "2021",
    "engine": "2.0L",
    "transmission": "CVT",
    "fuelType": "Gasoline",
    "vin": "1N4AL3AP8JC123456",
    "registrationDate": "10/08/2021",
    "status": "active",
    "owner": "Carlos Rodríguez",
    "state": "Jalisco",
    "city": "Guadalajara"
  }
}
```

#### 400

```json
{
  "success": false,
  "error": "Vehicle not found",
  "code": "VEHICLE_NOT_FOUND"
}
```

## 使用场景

- **保险核验**：在保险流程中核验车辆详情。
- **车辆经销商**：在交易前核验车辆信息。
- **车队管理**：追踪企业车辆信息。
- **执法用途**：核验车辆登记与车主信息。
- **尽职调查**：在交易中核验车辆信息。

纯文本 Markdown 参考

### Endpoint

```
GET https://api.verifik.co/v2/mx/vehiculo/placa
```

- 查询参数：`plate`
