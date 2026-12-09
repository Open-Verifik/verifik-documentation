# SIMIT - 罚款

> SIMIT 交通违章与罚款服务
> Canonical docs: https://docs.verifik.co/verifik-zh/vehicle-validation/colombia/simit-fines/

### Endpoint

**GET** `https://api.verifik.co/v2/co/simit/comparendos`

交通违章服务可获取与哥伦比亚特定车辆相关的交通违章详情。通过提交车辆牌号，用户可以获取每条违章的完整信息，包括状态、日期、地点及违章类型等。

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
    "comparendos": [
      {
        "tipovehiculo": "AUTOMOVIL",
        "estadoComparendo": "Pendiente",
        "fechaComparendo": "2016/02/23",
        "fotodeteccion": false,
        "NúmeroComparendo": "2561200100015264662173",
        "placavehiculo": "AAA123",
        "secretariaComparendo": "Ricaurte",
        "total": 344730,
        "idOrganismoTransito": "25612123",
        "codigoInfraccion": "C35",
        "descripcionInfraccion": "No realizar la revisión técnico-mecánica en el plazo legal establecido o cuando el vehiculo no se encuentre en adecuadas condiciones técnico-mecánicas o de emisión de gases, aun cuando porte los certificados correspondientes.",
        "direccionComparendo": "CARRERA 9 CON CALLE 10 AGUA DE DIOS",
        "infractorComparendo": "CAR BER",
        "serviciovehiculo": "Particular"
      }
    ]
  },
  "signature": {
    "message": "Certified by Verifik.co",
    "dateTime": "February 13, 2023 6:17 AM"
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

- SIMIT 是哥伦比亚的交通违章综合系统。
- "Comparendo" 是西班牙语中的“交通违章罚单”。
- 罚款金额以哥伦比亚比索（COP）计。
- 状态 "Pendiente" 表示罚单待支付。
- 电子摄像取证类违章会标记 `fotodeteccion: true`。

纯文本 Markdown 参考

### Endpoint

```
GET https://api.verifik.co/v2/co/simit/comparendos
```

- Query params: `documentType`, `documentNumber`
