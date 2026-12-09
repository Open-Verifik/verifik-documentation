# 🇨🇴 哥伦比亚 — PEP（特别居留许可）

> 通过 Migración Colombia 查询 PEP（Permiso Especial de Permanencia）。
> Canonical docs: https://docs.verifik.co/verifik-zh/identity/colombia-pep-id/

### Endpoint

**GET** `https://api.verifik.co/v2/co/foreigner-id/pep`

在 query 中传入 documentNumber 与 expeditionDate（DD/MM/YYYY）。也可用 POST JSON 传入相同字段。

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentNumber` | `string` | Yes | — | PEP 许可号，仅数字。15 位（哥伦比亚固定长度）。示例：123456789012345。 |
| `expeditionDate` | `string` | Yes | — | 签发日期 DD/MM/YYYY（如 10/10/2024）。须与证件一致。 |

### Example Query

```json
{
  "documentNumber": "123456789",
  "expeditionDate": "10/10/2024"
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "documentType": "PEP",
    "documentNumber": "123456789012345",
    "status": "VIGENTE",
    "fullName": "MATEO VERIFIK"
  },
  "signature": {
    "message": "Certified by Verifik.co",
    "dateTime": "August 22, 2023 8:02 PM"
  },
  "id": "tnlkb"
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
  "message": "expeditionDate must be a valid date in DD/MM/YYYY format"
}
```

### 证件要求

**适用对象：** 持有 *Permiso Especial de Permanencia*（**PEP**）**移民许可**的哥伦比亚**委内瑞拉国民** — 非 AML「政治公众人物」筛查（见 [哥伦比亚 PEP（AML）](/verifik-zh/identity-validation/colombia/colombian-politically-exposed-persons)）。

| 字段 | 说明 |
| --- | --- |
| **`documentNumber`** | PEP 许可号，**仅数字**。在哥伦比亚**固定为 15 位**。发送全部 15 位，无空格或标点。示例：`123456789012345`。 |
| **`expeditionDate`** | 签发日期 **`DD/MM/YYYY`**（如 `10/10/2024`）。必填。 |

完整对照：[身份证件指南](/verifik-zh/identity-validation/colombia/colombia-identity-documents-guide)。

### 备注

- 日期格式为 **`DD/MM/YYYY`**。
- **`GET`** 与 **`POST`** 行为一致。

纯文本 Markdown 参考

### Endpoint

```
GET https://api.verifik.co/v2/co/foreigner-id/pep
```

- Query params: `documentNumber`, `expeditionDate`
