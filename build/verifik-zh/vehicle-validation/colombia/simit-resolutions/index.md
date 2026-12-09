# SIMIT - 决议

> SIMIT 交通违章决议服务
> Canonical docs: https://docs.verifik.co/verifik-zh/vehicle-validation/colombia/simit-resolutions/

### Endpoint

**GET** `https://api.verifik.co/v2/co/simit/resoluciones`

SIMIT 决议服务可获取哥伦比亚某特定个人或企业的交通违章决议详情。响应中将返回违章人姓名、决议状态、决议日期及应付金额等信息。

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
    "resoluciones": [
      {
        "estadosResoluciones": "Pendiente de pago",
        "fechaComparendo": "20190503",
        "fechaResolucion": "20191001",
        "nombresInfractores": "PEPE SALGADO",
        "NúmeroComparendo": "99999999000000000936",
        "resoluciones": "S709332197",
        "secretarias": "Barrancabermeja",
        "total": "146770.0"
      }
    ]
  },
  "signature": {
    "message": "Certified by Verifik.co",
    "dateTime": "March 3, 2022 4:09 PM"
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

- SIMIT 决议是与交通违章相关的官方裁决。
- "Pendiente de pago" 状态表示该决议待支付。
- 决议编号用于追踪具体的行政裁决。
- 金额以哥伦比亚比索（COP）计。

纯文本 Markdown 参考

### Endpoint

```
GET https://api.verifik.co/v2/co/simit/resoluciones
```

- Query params: `documentType`, `documentNumber`
