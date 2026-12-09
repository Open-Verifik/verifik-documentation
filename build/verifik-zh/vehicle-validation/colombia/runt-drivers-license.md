# RUNT — 驾驶证

> 在哥伦比亚 RUNT 中按身份证件查询驾驶证状态、类别与有效期等信息。
> Canonical docs: https://docs.verifik.co/verifik-zh/vehicle-validation/colombia/runt-drivers-license/

### Endpoint

**GET** `https://api.verifik.co/v2/co/runt/conductor`

通过 documentType 与 documentNumber 查询 RUNT 登记的驾驶证信息。响应可包含状态、准驾类别、证明与申请记录、违法提示等。

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentType` | `string` | Yes | — | CC、TI、CE、PA、PPT 之一。见下表 — PA 是护照，PPT 不是。 |
| `documentNumber` | `string` | Yes | — | 证件号码（无空格和句号）。 Example: `123456789`. |
| `primerApellido` | `string` | Conditional | — | 第一姓氏（至少 2 个字符）。PA 必填。CC、TI、CE、PPT 可选。省略时 Verifik 查找姓氏（Premium）。传入则按与 v3 相同的 Basic 计费。PA 必须传 primerApellido。 |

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
    "documentNumber": "63535709",
    "fullName": "ARLETH PATRICIA RUEDA CORREA",
    "driverStatus": "ACTIVO",
    "citizenStatus": "ACTIVA",
    "licenses": [
      {
        "category": "B1",
        "status": "ACTIVA",
        "dueDate": "19/09/2034",
        "expeditionDate": "19/09/2024"
      }
    ],
    "infractions": {
      "tieneMultas": "NO"
    }
  },
  "signature": {
    "dateTime": "October 10, 2025 7:29 PM",
    "message": "Certified by Verifik.co"
  },
  "id": "3R2V0"
}
```

#### 200（TI，虚构）

以下数值均为虚构。真实响应使用相同字段。

```json
{
  "data": {
    "documentType": "TI",
    "documentNumber": "1002003001",
    "fullName": "ANA MARIA EJEMPLO FICTICIO",
    "driverStatus": "ACTIVO",
    "citizenStatus": "ACTIVA",
    "licenses": [
      {
        "category": "A2",
        "status": "ACTIVA",
        "dueDate": "01/06/2034",
        "expeditionDate": "01/06/2024"
      }
    ]
  },
  "signature": {
    "dateTime": "January 15, 2026 12:00 PM",
    "message": "Certified by Verifik.co"
  },
  "id": "EXAMP"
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

### 证件类型

RUNT 显示 **`P.`** 时不要传 `PPT` — 那是**护照（`PA`）**。`PPT` 是移民许可。

| 代码 | 全称 | 持有人 | RUNT 标识 | `primerApellido` |
| --- | --- | --- | --- | --- |
| **`CC`** | *Cédula de Ciudadanía* | 哥伦比亚公民（国民身份证） | `C.` | 可选 |
| **`TI`** | *Tarjeta de Identidad* | 哥伦比亚 tarjeta de identidad | — | 可选。没有姓氏时，先用与 `GET /v2/co/rui` 相同的数据查找姓氏，再查询驾驶员。驾驶员标价 + RUI 标价。 |
| **`CE`** | *Cédula de Extranjería* | 在哥伦比亚的外国居民 | `E.` | 可选 |
| **`PA`** | *Pasaporte*（护照） | 护照持有人 | `P.` | **必填** |
| **`PPT`** | *Permiso por Protección Temporal* | 委内瑞拉临时保护许可 — **不是护照** | `Y.` | 可选 |

### 说明

- 字段结构以 **RUNT** 返回为准。
- 本接口接受的证件类型为 **`CC`**、**`TI`**、**`CE`**、**`PA`**（护照）、**`PPT`**。
- `primerApellido` 对 **`PA` 必填**，对 **`CC`**、**`TI`**、**`CE`**、**`PPT`** 可选。
- `TI` 且没有 `primerApellido` 时，按驾驶员标价加上 RUI 标价计费。姓氏查不到时返回 409，且没有 RUI 费用。
- 在 v2 传入 `primerApellido` 时，按与 v3 相同的 Basic 价格计费。

纯文本 Markdown 参考

### Endpoint

```
GET https://api.verifik.co/v2/co/runt/conductor
```

- Query params: `documentType`, `documentNumber`, `primerApellido`
