# 墨西哥 — RFC 与税务合规（`CURP ↔ RFC`）

> 使用 Verifik 的 KYC 与 KYB API 获取并验证墨西哥 SAT 官方 RFC（Registro Federal de Contribuyentes）、homoclave、CURP 反向解析以及 SAT 第 69 条 / 第 69-B 条合规筛查。
> Canonical docs: https://docs.verifik.co/verifik-zh/identity/mexico-rfc/

### Endpoint

**GET** `https://api.verifik.co/v2/mx/rfc`

获取并验证墨西哥 SAT 官方 RFC（Registro Federal de Contribuyentes）、homoclave、CURP 反向解析以及 SAT 第 69 条 / 第 69-B 条合规筛查。也可通过别名 GET /v2/mx/sat/rfc 使用。

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentNumber` | `string` | Yes | — | 墨西哥 CURP（18 位）或 RFC（*Persona Moral* 12 位，*Persona Física* 13 位）。不区分大小写。 Example: `LOPE900501HDFGRN01` or `LOPE9005011A8`. |
| `documentType` | `string` | No | `Auto-detected` | 证件类型：CURP 或 RFC。如省略，则根据 documentNumber 的长度自动推断。 Example: `CURP` / `RFC`. |

### Example Query

```json
{
  "documentNumber": "LOPE900501HDFGRN01",
  "documentType": "CURP"
}
```

### Sample Responses

#### 200 (Persona Física — Clean)

```json
{
  "data": {
    "documentType": "CURP",
    "documentNumber": "LOPE900501HDFGRN01",
    "curp": "LOPE900501HDFGRN01",
    "rfc": "LOPE9005011A8",
    "homoclave": "1A8",
    "personType": "FISICA",
    "checkDigitValid": true,
    "firstName": "ANA",
    "lastName": "LOPEZ RUIZ",
    "fullName": "ANA LOPEZ RUIZ",
    "paternalSurname": "LOPEZ",
    "maternalSurname": "RUIZ",
    "dateOfBirth": "1990-05-01",
    "gender": "FEMENINO",
    "sex": "M",
    "state": "CIUDAD DE MEXICO",
    "stateCode": "DF",
    "country": "Mexico",
    "nationality": "Mexican",
    "satCompliance": {
      "isFlagged": false,
      "in69B": false,
      "status69B": null,
      "inArt69": false,
      "categoriesArt69": [],
      "records": []
    }
  },
  "signature": {
    "dateTime": "October 29, 2026 2:30 PM",
    "message": "Certified by Verifik.co"
  }
}
```

#### 200 (RFC Lookup — Flagged in Art. 69 / 69-B)

```json
{
  "data": {
    "documentType": "RFC",
    "documentNumber": "AAA080808HL8",
    "curp": null,
    "rfc": "AAA080808HL8",
    "homoclave": "HL8",
    "personType": "MORAL",
    "checkDigitValid": true,
    "firstName": null,
    "lastName": null,
    "fullName": "AAA Y ASOCIADOS DISTRIBUIDORA, S.A. DE C.V.",
    "paternalSurname": null,
    "maternalSurname": null,
    "dateOfBirth": null,
    "incorporationDate": "2008-08-08",
    "gender": null,
    "sex": null,
    "state": null,
    "stateCode": null,
    "country": "Mexico",
    "nationality": "Mexican",
    "satCompliance": {
      "isFlagged": true,
      "in69B": true,
      "status69B": "Definitivo",
      "inArt69": false,
      "categoriesArt69": [],
      "records": [
        {
          "listType": "69B",
          "taxpayerName": "AAA Y ASOCIADOS DISTRIBUIDORA, S.A. DE C.V.",
          "personType": "MORAL",
          "situation": "Definitivo",
          "presumptionSatNotice": "500-05-2016-39369 de fecha 01 de diciembre de 2016",
          "presumptionSatDate": "03/01/2017",
          "presumptionDofDate": "09/01/2017",
          "definitiveSatNotice": "500-05-2017-16236 de fecha 22 de mayo de 2017",
          "definitiveSatDate": "22/06/2017",
          "definitiveDofDate": "10/07/2017"
        }
      ]
    }
  },
  "signature": {
    "dateTime": "October 29, 2026 2:30 PM",
    "message": "Certified by Verifik.co"
  }
}
```

#### 404 (Not Found)

```json
{
  "code": "NotFound",
  "message": "Record not found."
}
```

#### 409 (Invalid Format)

```json
{
  "code": "InvalidRfc",
  "message": "Invalid RFC format. Must be a valid 12-character (Persona Moral) or 13-character (Persona Física) Mexican RFC."
}
```

#### 409 (Missing Parameter)

```json
{
  "code": "MissingParameter",
  "message": "\"documentNumber\" is required"
}
```

Verifik 的**墨西哥 RFC API** 支持墨西哥 **CURP**（*Clave Única de Registro de Población*）与官方 **RFC**（*Registro Federal de Contribuyentes*）之间的双向解析和税务合规核验：

- **正向解析（`CURP → RFC`）**：传入 18 位 CURP，获取公民经验证的全名、人口信息、13 位 RFC、3 位 homoclave 以及税务合规状态。
- **反向解析（`RFC → CURP`）与实体查询**：传入 13 位 **Persona Física RFC** 或 12 位 **Persona Moral RFC**，可验证其官方结构和校验位，解析公民的 18 位 CURP 和完整人口记录（适用于个人），或获取登记实体的资料和税务合规状况。
- **官方税务合规筛查（第 69 条与第 69-B 条）**：每次查询都会自动将 RFC 与官方税务合规登记进行比对（包括第 69-B 条虚假交易名单，以及第 69 条中已确定、可执行、失联、被定罪和已注销的税务债权名单）。

---

## 此 API 验证哪些内容？

- **双向 `CURP ↔ RFC` 与 homoclave**：通过 CURP 获取有效的 13 位 RFC 和 3 位 homoclave，或通过 13 位 RFC 反向解析 18 位 `curp` 和人口身份信息。
- **结构与模 11 校验位核验**：根据官方附件三的模 11 校验算法验证 12 位（*Persona Moral*）和 13 位（*Persona Física*）RFC（`checkDigitValid`、`personType`）。
- **人口信息与姓名确认**：返回登记的法定姓名，拆分为 `firstName`、`paternalSurname`、`maternalSurname`、`dateOfBirth`（法人实体为 `incorporationDate`）、`gender` 和 `state`。
- **税务合规与黑名单筛查（`satCompliance`）**：将 RFC 与官方第 69-B 条（*Presuntos*、*Definitivos*、*Desvirtuados*、*Sentencia Favorable*）及第 69 条（*Créditos Firmes*、*Exigibles*、*No Localizados*、*Sentencias*、*Cancelados*）登记进行比对筛查。
- **加密签名**：包含带时间戳的 Verifik 加密签名，证明来源和完整性。

---

## 响应字段

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `documentType` | string | 请求指定或自动识别的输入证件类型（`"CURP"` 或 `"RFC"`）。 |
| `documentNumber` | string | 标准化为大写的输入标识符（`CURP` 或 `RFC`）。 |
| `curp` | string \| null | 公民的 18 位 CURP（对于 *Personas Físicas*，无论按 CURP 查询还是由 13 位 RFC 反向解析，均会返回）。 |
| `rfc` | string | 完整的 12 位（*Persona Moral*）或 13 位（*Persona Física*）墨西哥 RFC。 |
| `homoclave` | string | SAT 官方 3 位 homoclave（2 位重名区分字符 + 1 位校验码）。 |
| `personType` | string | `"FISICA"`（13 位个人 RFC）或 `"MORAL"`（12 位企业 RFC）。 |
| `checkDigitValid` | boolean | 表示最后一位字符是否与 SAT 官方附件三的模 11 校验位一致。 |
| `firstName` | string \| null | *Personas Físicas* 的名字。 |
| `paternalSurname` | string \| null | *Personas Físicas* 的第一姓氏（*apellido paterno*）。 |
| `maternalSurname` | string \| null | *Personas Físicas* 的第二姓氏（*apellido materno*）。 |
| `fullName` | string | 法定全名（*Persona Física*）或企业法定名称（*Persona Moral* 的 *Razón Social*）。 |
| `dateOfBirth` | string \| null | `YYYY-MM-DD` 格式的出生日期（*Personas Físicas*）。 |
| `incorporationDate` | string \| null | `YYYY-MM-DD` 格式的成立日期（查询 12 位 RFC 时的 *Personas Morales*）。 |
| `state` / `stateCode` | string \| null | 墨西哥联邦实体名称及 2 位字母 RENAPO 代码。 |
| `satCompliance` | object | SAT 第 69 条和第 69-B 条的官方税务合规摘要（`isFlagged`、`in69B`、`status69B`、`inArt69`、`categoriesArt69`、`records`）。 |

---

## 定价

| 接口代码 | 接口 URL | 每次成功查询的价格 |
| --- | --- | --- |
| `mexico_api_rfc_lookup` | `GET /v2/mx/rfc` | **$0.30 USD** |

*注意：与其他墨西哥身份接口（`/v2/mx/curp`、`/v2/mx/cedula-profesional`）一样，失败的查询（如 404 或 409）不消耗额度。*

---

## 沙盒与测试

在**沙盒环境**（`mode: sandbox`）中测试时，不扣除真实额度，并返回固定的模拟数据：

- **CURP 成功示例**：使用 `documentNumber=LOPE900501HDFGRN01&documentType=CURP`。返回测试人物 `ANA LOPEZ RUIZ`，RFC 为 `LOPE9005011A8`，`homoclave: "1A8"`，且 `satCompliance` 无不良记录。
- **RFC 成功示例**：使用 `documentNumber=LOPE9005011A8&documentType=RFC`（或任何有效的 12/13 位 RFC）。返回固定的身份字段和 `satCompliance` 字段。
- **触发 404**：使用 `documentNumber=LOPE900404HDFNTF01`（CURP）或 `documentNumber=LOPE900404NTF`（RFC）。返回 HTTP 404 `Record not found.`。

---

## 常见使用场景

- **双向 KYC 与税务开户**：无论用户提供 CURP 还是 RFC，都能同时获取 CURP 和 SAT 官方 RFC。
- **KYB 供应商筛查（第 69-B 条 EFOS）**：在付款或抵扣 CFDI 发票之前，自动将供应商和交易对手与 SAT 官方第 69-B 条（*Empresas que Facturan Operaciones Simuladas*）及第 69 条税务欠款人名单进行比对。
- **金融科技与 CFDI 开票合规**：在开具电子发票之前，验证客户的 12 或 13 位 RFC 校验位有效且与其法定名称一致。
- **薪资与人力资源验证**：核实新入职员工拥有有效的 RFC 且人口记录一致。

---

## 相关接口

- [🇲🇽 墨西哥 — CURP](/verifik-zh/identity/mexico)：通过 CURP 全面验证人口信息。
- [🇲🇽 墨西哥 — 专业执照](/verifik-zh/identity/mexico-cedula-profesional)：查询官方大学学位和专业执照。
- [🇲🇽 墨西哥 — INE 验证](/verifik-zh/identity/mexico-ine)：验证墨西哥官方选民证。

纯文本 Markdown 参考

### 端点

```
GET https://api.verifik.co/v2/mx/rfc
```

- 查询参数：`documentNumber`、`documentType`
