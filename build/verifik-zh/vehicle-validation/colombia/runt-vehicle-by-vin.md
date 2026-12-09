# RUNT — 按 VIN 查询车辆

> 通过哥伦比亚 RUNT 使用车辆识别代号（VIN）查询完整历史与技术信息。
> Canonical docs: https://docs.verifik.co/verifik-zh/vehicle-validation/colombia/runt-vehicle-by-vin/

### Endpoint

**GET** `https://api.verifik.co/v2/co/runt/vehicle-by-vin`

将 vin 作为 查询参数 传入，从哥伦比亚 RUNT 获取车辆的 完整历史与技术报告。适用于暂无车牌或需用 VIN 核对实车的场景。

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `vin` | `string` | Yes | — | 需查询的 17 位 VIN（无空格，与 RUNT 登记一致）。 Example: `JTEBH9FJ7DK091425`. |

### Example Query

```json
{
  "vin": "JTEBH9FJ7DK091425"
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "informacionGeneral": {
      "estadoDelVehiculo": "ACTIVO",
      "marca": "TOYOTA",
      "linea": "PRADO",
      "modelo": "2013",
      "noVin": "JTEBH9FJ7DK091425",
      "noPlaca": "NET603",
      "organismoTransito": "SECRETARIA DISTRITAL DE MOVILIDAD DE BOGOTA"
    },
    "vin": "JTEBH9FJ7DK091425"
  },
  "signature": {
    "message": "Certified by Verifik.co",
    "dateTime": "October 10, 2025 8:12 PM"
  },
  "id": "BJ24Z"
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
  "message": "missing vin"
}
```

## API 返回哪些信息？

- 保险公司及保单类型（合同责任或合同外民事责任，不含全险 / todo riesgo）。

### 说明

- **VIN** 为车辆的 **17 位**识别代号。
- 响应可包含一般信息、SOAT、年检等 **RUNT** 返回的字段（视数据源而定）。
- **`ACTIVO`** 表示登记有效（示例）。

纯文本 Markdown 参考

### Endpoint

```
GET https://api.verifik.co/v2/co/runt/vehicle-by-vin
```

- Query params: `vin`
