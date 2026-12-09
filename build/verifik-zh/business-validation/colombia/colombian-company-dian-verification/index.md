# 哥伦比亚 — DIAN 税务核验

> 核验哥伦比亚企业在 DIAN 的税务登记状态。GET /v2/co/company/dian。
> Canonical docs: https://docs.verifik.co/verifik-zh/business-validation/colombia/colombian-company-dian-verification/

### Endpoint

**GET** `https://api.verifik.co/v2/co/company/dian`

应用域名：GET https://verifik.app/v2/co/company/dian

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentType` | `string` | Yes | — | 必须为 NIT。 |
| `documentNumber` | `string` | Yes | — | 税号 (NIT)。服务端去除空格；可含或省略校验位。API 校验最少 5 个字符。 Example: `901708460`. |

### Example Query

```json
{
  "documentType": "NIT",
  "documentNumber": "901708460"
}
```

### Sample Responses

#### 200 - 企业

```json
{
  "data": {
    "date": "2025-10-10T16:49:00Z",
    "descripcion": "Los datos de la persona estan activos, es decir tiene vigentes sus responsabilidades ",
    "estado": "REGISTRO ACTIVO",
    "nombreRazon": "SAY SHANNON COLOMBIA SAS",
    "nit": "901708460"
  },
  "signature": {
    "dateTime": "October 10, 2025 4:49 PM",
    "message": "Certified by Verifik.co"
  },
  "id": "5RCBO"
}
```

#### 200 - 自然人

```json
{
  "data": {
    "date": "2026-01-20T22:07:00Z",
    "descripcion": "Los datos de la persona estan activos, es decir tiene vigentes sus responsabilidades ",
    "estado": "REGISTRO ACTIVO",
    "nombreRazon": "RODRIGUEZ MARTINEZ CARLOS ANDRES",
    "nit": "1234567890",
    "fullName": "CARLOS ANDRES RODRIGUEZ MARTINEZ",
    "firstName": "CARLOS ANDRES",
    "lastName": "RODRIGUEZ MARTINEZ",
    "arrayName": [
      "RODRIGUEZ",
      "MARTINEZ",
      "CARLOS",
      "ANDRES"
    ]
  },
  "signature": {
    "dateTime": "January 20, 2026 10:07 PM",
    "message": "Certified by Verifik.co"
  },
  "id": "5SQEM"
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
  "message": "documentType must be one of: [NIT]"
}
```

#### 409 (2)

```json
{
  "code": "MissingParameter",
  "message": "missing documentNumber\n"
}
```

Verifik DIAN 税务核验 API 通过官方政府数据确认哥伦比亚企业的 **税务登记状态**，用于 KYB（Know Your Business）、防欺诈与合规流程。

## 本接口核验什么？

对接 DIAN（*Dirección de Impuestos y Aduanas Nacionales*）官方记录：

- **企业名称与 NIT**：支持 *Número de Identificación Tributaria*（NIT）
- **税务状态**：返回企业在 DIAN 的登记状态
- **信息匹配**：确认企业信息与 NIT 一致，并验证有效税务义务

## API 参考

### 说明

- 仅 **`GET` 查询**，无请求体。JSON 响应请用 **`Accept`**（非 `Content-Type`）。
- 请使用有效 NIT 字符串；集成按 DIAN 返回处理格式与校验位。
- **自然人姓名拆分**：当响应为 *persona natural* 时，Verifik 会将 `nombreRazon` 拆分为 `firstName`、`lastName`、`fullName`、`arrayName`；因源数据为单字段，拆分可能不完全准确。`nombreRazon` 始终保留 DIAN 原始值。

纯文本 Markdown 参考

### Endpoint

```
GET https://api.verifik.co/v2/co/company/dian
```

- Query params: `documentType`, `documentNumber`
