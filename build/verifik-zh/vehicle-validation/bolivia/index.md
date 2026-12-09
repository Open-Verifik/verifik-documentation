# 🇧🇴 玻利维亚 — 车辆信息

> 通过车牌查询玻利维亚登记车辆信息（品牌、类别、登记地、用途等）。
> Canonical docs: https://docs.verifik.co/verifik-zh/vehicle-validation/bolivia/

### Endpoint

**GET** `https://api.verifik.co/v2/bo/vehicle`

使用 plate（车牌）查询车辆登记与基本信息。

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `plate` | `string` | Yes | — | 待查询车牌。 Example: `ABC1234`. |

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
    "Policy": "180680443",
    "brand": "BAJAJ",
    "clase": "MOTOCICLETA - TRABAJO",
    "declaratory": "GRAL. SAAVEDRA",
    "plate": "1234ZYL",
    "service": "PARTICULAR",
    "type": "BOXER 150"
  },
  "signature": {
    "dateTime": "July 26, 2024 4:55 PM",
    "message": "Certified by Verifik.co"
  },
  "id": "ZX35K"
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

按车牌查询玻利维亚登记车辆，可返回保单号、品牌、类别、登记地、服务类型（如私人）及型号等信息。

### 备注

- 响应字段名（如 `clase`、`Policy`）与上游玻利维亚登记源保持一致。

纯文本 Markdown 参考

### Endpoint

```
GET https://api.verifik.co/v2/bo/vehicle
```

- Query params: `plate`
