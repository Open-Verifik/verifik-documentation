# SIMIT — 驾照停用

> 在哥伦比亚 SIMIT 中按身份证件查询驾驶证暂停或吊销记录。
> Canonical docs: https://docs.verifik.co/verifik-zh/vehicle-validation/colombia/simit-suspensiones/

### Endpoint

**GET** `https://api.verifik.co/v2/co/simit/suspensiones`

在 SIMIT 中查询驾驶证暂停或吊销及相关信息（数据源提供时可能含决议编号、日期等）。使用 documentType 与 documentNumber 标识持有人。

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentType` | `string` | Yes | — | 持有人证件类型，如 CC、PA、CE、TI、RC、NIT。 |
| `documentNumber` | `string` | Yes | — | 证件号码，无空格和标点。超出长度限制时可能返回 409。 Example: `123456789`. |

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
    "documentType": "CC",
    "documentNumber": "123456789",
    "firstName": "JUAN CARLOS",
    "lastName": "PEREZ LOPEZ",
    "fullName": "JUAN CARLOS PEREZ LOPEZ",
    "suspensiones": [
      {
        "numeroResolucion": "RES-2024-000123",
        "fechaSuspension": "2024/03/15",
        "estado": "VIGENTE",
        "motivo": "Sanción por acumulación de puntos"
      }
    ]
  },
  "signature": {
    "message": "Certified by Verifik.co",
    "dateTime": "April 8, 2026 11:00 PM"
  },
  "id": "IDNT1"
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

### 说明

- **SIMIT** 为哥伦比亚全国交通违法与处罚信息系统。
- **`data`** 的具体字段以 **SIMIT** 上游返回为准，示例仅作参考。

纯文本 Markdown 参考

### Endpoint

```
GET https://api.verifik.co/v2/co/simit/suspensiones
```

- Query params: `documentType`, `documentNumber`
