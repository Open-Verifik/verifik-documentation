# 法国 — SIRENE 企业登记册

> 使用 SIREN、SIRET 或公司法定名称，通过官方 SIRENE 登记数据核验法国法律实体和营业机构。
> Canonical docs: https://docs.verifik.co/verifik-zh/business-validation/france-company-sirene/

### Endpoint

**GET** `https://api.verifik.co/v2/fr/company`

使用 SIREN 标识、SIRET 分支机构编号或法律实体名称查询法国官方企业登记。

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentNumber` | `string` | Conditional | — | 9 位法律实体 SIREN 或 14 位营业机构 SIRET（例如 775670417）。省略 companyName 时必填。 |
| `companyName` | `string` | Conditional | — | 官方法律实体名称或已注册商号（例如 LVMH）。省略 documentNumber 时必填。 |

### Example Query

```json
{
  "documentNumber": "775670417"
}
```

### Sample Responses

#### 200 (Company Found)

```json
{
  "data": {
    "siren": "775670417",
    "siret": "77567041700051",
    "vatNumber": "FR81775670417",
    "businessName": "LVMH MOET HENNESSY LOUIS VUITTON",
    "status": "ACTIVE",
    "headquarters": {
      "address": "22 AVENUE MONTAIGNE",
      "postalCode": "75008",
      "city": "PARIS",
      "country": "FRANCE"
    },
    "officers": [
      {
        "role": "Président du Conseil d'Administration",
        "name": "ARNAULT BERNARD"
      }
    ],
    "financials": [
      {
        "year": 2023,
        "revenue": 86153000000,
        "netIncome": 15174000000,
        "currency": "EUR"
      }
    ]
  },
  "signature": {
    "dateTime": "October 31, 2026 12:00 AM",
    "message": "Certified by Verifik.co"
  }
}
```

#### 400 (Bad Request)

```json
{
  "code": "MissingParameter",
  "message": "Either documentNumber or companyName must be provided."
}
```

#### 404 (Not Found)

```json
{
  "code": "NotFound",
  "message": "No French corporate record found for the provided identifier."
}
```

#### 500 (Internal Server Error)

```json
{
  "code": "InternalServerError",
  "message": "The official corporate registry service is temporarily unavailable. Please retry shortly."
}
```

**法国公司核验 API** 连接法国官方企业登记（SIRENE 名录），核实在法国司法管辖下运营的公司、子公司和实体营业机构。

核验法律实体状态、9 位 SIREN 代码、14 位 SIRET 标识、欧洲增值税号、公司治理高管和年度财务申报，为自动化 KYB 和供应商尽职调查流程提供支持。

---

## API 参考

### 说明

- **SIREN 与 SIRET：** **SIREN** 是分配给整个法律实体的唯一 9 位标识。**SIRET** 共 14 位，由 9 位 SIREN 加上代表单个分支机构或设施的 5 位 NIC（*Numéro Interne de Classement*）组成。
- **欧盟内部增值税号计算：** 在法国，欧洲增值税识别号由 SIREN 代码经模 97 运算直接得出：`FR + [12 + 3 * (SIREN % 97)] % 97 + SIREN`。
- **公司治理：** `officers` 数组包括官方企业登记中申报的法定代表人、总经理（*Directeurs Généraux*）和董事会成员。

---

## 沙盒测试

在沙盒模式下使用以下测试参数，可模拟每种响应场景，且不消耗生产额度：

| 场景 | 需传入的参数 | 预期的 HTTP 状态与结果 |
| :--- | :--- | :--- |
| **存续的法国公司（按 SIREN）** | `documentNumber: "775670417"` | `200 OK` — `businessName: "LVMH MOET HENNESSY LOUIS VUITTON"`、`siret: "77567041700051"`、`vatNumber: "FR81775670417"`，高管与财务数据 |
| **存续的法国公司（按名称）** | `companyName: "LVMH"` | `200 OK` — `businessName: "LVMH MOET HENNESSY LOUIS VUITTON"`, `status: "ACTIVE"` |
| **未找到** | `documentNumber: "999999999"` | `404 Not Found` — `code: "NotFound"` |
| **缺少参数** | 同时省略 `documentNumber` 和 `companyName` | `409 Conflict` — `code: "MissingParameter"` |

纯文本 Markdown 参考

### 端点

```
GET https://api.verifik.co/v2/fr/company
```

- 查询参数：`documentNumber`、`companyName`
