# 智利 — 纳税人（RUT）查询

> 通过 RUT 查询智利纳税人记录：从面向税务的数据源获取结构化姓名字段，适用于 KYB、开票与供应商核查。
> Canonical docs: https://docs.verifik.co/verifik-zh/identity/chile-taxpayer/

### Endpoint

**GET** `https://api.verifik.co/v2/cl/taxpayer`

返回与税务登记相关的姓名字段与标识 —— 适用于 KYB、供应商开通与发票校验等场景，要求 RUT 与已登记的纳税人数据相符。

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentType` | `string` | Yes | — | 必须为 RUT。 |
| `documentNumber` | `string` | Yes | — | 税务标识（仅数字；服务端会进行格式归一化）。 Example: `263007905`. |

### Example Query

```json
{
  "documentType": "RUT",
  "documentNumber": "263007905"
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "arrayName": [
      "RICHARD",
      "DANIEL",
      "BARBERA",
      "MARICHAL"
    ],
    "documentNumber": "263007905",
    "documentType": "RUT",
    "firstName": "RICHARD DANIEL",
    "fullName": "RICHARD DANIEL BARBERA MARICHAL",
    "lastName": "BARBERA MARICHAL"
  },
  "signature": {
    "dateTime": "April 9, 2026 3:02 PM",
    "message": "Certified by Verifik.co"
  },
  "id": "S40CG"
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
  "message": "documentNumber maximum length exceeded.\n"
}
```

当您需要针对智利 **RUT** 获取**面向纳税人**的身份数据时（而非民事登记 cedula 流程），请使用此接口。它与**[智利身份核验](/identity/chile)**（`v2/cl/cedula`）形成互补 —— 后者面向 **RUN/民事**登记查询。

## API 参考

### 备注

- 对于民事登记中的 **RUN** 身份匹配，推荐使用 **`v2/cl/cedula`**；当 **RUT 纳税人**记录为权威数据源时，请使用 **`v2/cl/taxpayer`**。

纯文本 Markdown 参考

### Endpoint

```
GET https://api.verifik.co/v2/cl/taxpayer
```

- Query params: `documentType`, `documentNumber`
