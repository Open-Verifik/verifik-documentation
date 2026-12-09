# 🇪🇨 厄瓜多尔 — 车辆罚单

> 通过车牌查询厄瓜多尔车辆登记信息与未缴交通罚单。
> Canonical docs: https://docs.verifik.co/verifik-zh/vehicle-validation/ecuador/

### Endpoint

**GET** `https://api.verifik.co/v2/ec/vehiculo/placa/multas`

使用 plate 查询登记详情与 multas 罚单列表。

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `plate` | `string` | Yes | — | 车牌，不含空格或句点。 Example: `ABC1234`. |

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
  "data": {
    "plate": "ABC1234",
    "class": "AUTOMOVIL",
    "model": "SENTRA 1.6 M/T",
    "status": "ASIGNADO",
    "service": "PARTICULAR",
    "registrationExpirationDate": "2024/03/19",
    "total": "76.72",
    "multas": [
      {
        "id": "1",
        "infraccion": "92507343",
        "entidad": "MNO-MANCOMUNIDAD DEL NORTE",
        "totalAPagar": "23"
      }
    ]
  },
  "signature": {
    "dateTime": "March 12, 2024 7:50 PM",
    "message": "Certified by Verifik.co"
  },
  "id": "OB2YV"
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

按车牌查询厄瓜多尔车辆登记信息（号牌、级别、型号、状态、服务类型、登记到期日等）及关联未缴罚单，便于合规与车队管理。

### 备注

- `multas` 数组包含罚单实体、 citation、金额与法律依据等字段（视数据源返回而定）。

纯文本 Markdown 参考

### Endpoint

```
GET https://api.verifik.co/v2/ec/vehiculo/placa/multas
```

- Query params: `plate`
