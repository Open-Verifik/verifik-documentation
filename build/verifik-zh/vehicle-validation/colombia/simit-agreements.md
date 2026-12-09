# SIMIT - 分期付款协议

> SIMIT 交通违章分期付款协议服务
> Canonical docs: https://docs.verifik.co/verifik-zh/vehicle-validation/colombia/simit-agreements/

### Endpoint

**GET** `https://api.verifik.co/v2/co/simit/acuerdos`

SIMIT 分期付款协议服务可高效检索哥伦比亚 SIMIT 系统中与交通违章相关的分期付款协议。通过提交相关参数，用户可获取分期付款协议的完整信息，包括违章人详情、决议编号与应付金额等。

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentType` | `string` | Yes | — | 证件类型。允许取值：CC、PA、CE、TI、RC。 |
| `documentNumber` | `string` | Yes | — | 待查询的证件号码，不含空格或圆点。 Example: `123456789`. |

### Example Query

```json
{
  "documentType": "CC",
  "documentNumber": "123456789"
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "acuerdosPagos": [
      {
        "estadosResoluciones": "Acuerdo de pago",
        "fechaComparendo": "1900/01/01",
        "fechaResolucion": "2018/07/05",
        "noComparendo": "NO REPORTADO",
        "nombresInfractores": "PEPE SALGADO",
        "permitePago": "N",
        "resoluciones": "0003030",
        "secretarias": "Barrancabermeja",
        "total": "558864.0"
      }
    ]
  },
  "signature": {
    "message": "Certified by Verifik.co",
    "dateTime": "March 3, 2022 12:11 PM"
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
  "message": "missing documentType. missing documentNumber"
}
```

### 备注

- SIMIT 分期付款协议允许违章人分期支付交通罚款。
- "Acuerdo de pago" 状态表示存在有效的分期付款协议。
- `permitePago: "N"` 表示当前不允许支付。
- 金额以哥伦比亚比索（COP）计。
- 决议编号用于追踪具体协议。

纯文本 Markdown 参考

### Endpoint

```
GET https://api.verifik.co/v2/co/simit/acuerdos
```

- Query params: `documentType`, `documentNumber`
