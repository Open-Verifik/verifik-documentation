# 🇨🇴 哥伦比亚 — SIGEP（按证件）

> 使用 CC 或 NIT 查询哥伦比亚 SIGEP 公职人员与承包商目录信息。
> Canonical docs: https://docs.verifik.co/verifik-zh/legal/sigep-public-servant-by-number/

### Endpoint

**GET** `https://api.verifik.co/v2/co/sigep/number`

通过 documentType 与 documentNumber 查询。若仅按全名搜索，请使用 SIGEP（按姓名）。

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentType` | `string` | Yes | — | CC 或 NIT（API 校验）。 |
| `documentNumber` | `string` | Yes | — | 不含空格与标点。 Example: `34503110`. |

### Example Query

```json
{
  "documentType": "CC",
  "documentNumber": "34503110"
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "fullName": "FRANCIA ELENA MARQUEZ MINA",
    "documentType": "CC",
    "documentNumber": "34503110",
    "records": [],
    "legend": ""
  },
  "signature": {
    "message": "Certified by Verifik.co",
    "dateTime": "October 27, 2025 8:49 AM"
  },
  "id": "VMH0I"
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
  "message": "documentType must be one of: [CC,NIT]"
}
```

### 说明

- **`documentType`** 仅支持 **`CC`** / **`NIT`**。
- 可能出现 **200** 且 **`records`** 为空。

纯文本 Markdown 参考

### Endpoint

```
GET https://api.verifik.co/v2/co/sigep/number
```

- Query params: `documentType`, `documentNumber`
