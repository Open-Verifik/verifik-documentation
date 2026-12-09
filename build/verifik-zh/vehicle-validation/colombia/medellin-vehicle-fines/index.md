# 🇨🇴 麦德林 - 交通罚款

> 通过 GET /v2/co/medellin/vehicle/fines 查询麦德林注册车辆的本地交通罚款和传票。
> Canonical docs: https://docs.verifik.co/verifik-zh/vehicle-validation/colombia/medellin-vehicle-fines/

### Endpoint

**GET** `https://api.verifik.co/v2/co/medellin/vehicle/fines`

本服务返回 哥伦比亚麦德林 车牌的本地交通罚款和传票，包括违规记录、金额和违法者信息（如有）。适用于市政合规、车队管理和限于麦德林出行记录的车辆尽职调查。

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `plate` | `string` | Yes | — | 车牌号（5–8 位），不含空格或点。 Example: `ABC10001`. |

### Example Query

```json
{
  "plate": "ABC10001"
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "plate": "ABC10001",
    "informacionComparendo": [
      {
        "numeroComparendo": "MDL202400000001",
        "placa": "ABC10001",
        "fecha": "15/01/2024",
        "valor": 180000,
        "estado": "Pendiente",
        "codigoInfraccion": "C29",
        "descripcionInfraccion": "Transitar en sitios prohibidos."
      }
    ],
    "valorTotalAdeudado": 180000,
    "valorTotalPago": 0
  },
  "signature": {
    "dateTime": "January 16, 2024 3:44 PM",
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
  "message": "\"plate\" is required"
}
```

### 说明

- **Sandbox：** 车牌 **`ABC10001`**–**`ABC10010`** 返回固定示例；**`ERR404`** → **404**。
- 仅覆盖**麦德林**；全国 SIMIT 数据见 [SIMIT - 罚款](/vehicle-validation/colombia/simit-fines)。
- 市政门户**可用性**可能变化；故障可能返回 **5xx** 错误。

纯文本 Markdown 参考

### Endpoint

```
GET https://api.verifik.co/v2/co/medellin/vehicle/fines
```

- Query params: `plate`
