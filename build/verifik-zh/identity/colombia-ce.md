# 🇨🇴 哥伦比亚 — 外国人 CE（Cédula de Extranjería）

> 通过 Migración Colombia 查询哥伦比亚外国人身份证（CE）。
> Canonical docs: https://docs.verifik.co/verifik-zh/identity/colombia-ce/

### Endpoint

**GET** `https://api.verifik.co/v2/co/foreigner-id/ce`

在 query 中传入 documentNumber 与 expeditionDate（DD/MM/YYYY）。也可用 POST JSON 传入相同字段。

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentNumber` | `string` | Yes | — | CE 号码，仅数字。在哥伦比亚通常为 6–7 位。示例：712046、1156043。 Example: `987654321`. |
| `expeditionDate` | `string` | Yes | — | 签发日期 DD/MM/YYYY（如 15/06/2020）。须与证件一致。 |

### Example Query

```json
{
  "documentNumber": "987654321",
  "expeditionDate": "15/06/2020"
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "documentType": "CE",
    "documentNumber": "987654321",
    "status": "VIGENTE",
    "fullName": "MARIA EJEMPLO PEREZ"
  },
  "signature": {
    "message": "Certified by Verifik.co",
    "dateTime": "April 20, 2026 10:00 AM"
  },
  "id": "CE01A"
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

**适用对象：** 在哥伦比亚合法居留、持有 *Cédula de Extranjería*（**CE**）的**外国人**。不适用于哥伦比亚公民（**`CC`**，使用 `/v2/co/cedula`）或委内瑞拉 **PPT** / 移民 **PEP**。

| 字段 | 说明 |
| --- | --- |
| **`documentNumber`** | CE 号码，**仅数字**（无空格或标点）。在哥伦比亚 CE 通常为 **6 或 7 位**（可变长度）。示例：`712046`、`1156043`。 |
| **`expeditionDate`** | 签发日期，格式 **`DD/MM/YYYY`**（如 `15/06/2020`）。必填 — 格式错误通常返回 **409**。 |

完整对照：[身份证件指南](/verifik-zh/identity-validation/colombia/colombia-identity-documents-guide)。

### 备注

- 日期格式为 **`DD/MM/YYYY`**。
- **`GET`** 与 **`POST`** 行为一致。

纯文本 Markdown 参考

### Endpoint

```
GET https://api.verifik.co/v2/co/foreigner-id/ce
```

- Query params: `documentNumber`, `expeditionDate`
