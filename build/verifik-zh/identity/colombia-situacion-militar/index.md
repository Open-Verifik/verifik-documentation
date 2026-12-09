# 🇨🇴 哥伦比亚 — 兵役状况

> 使用哥伦比亚公民身份证（CC）查询兵役（situación militar）状态。
> Canonical docs: https://docs.verifik.co/verifik-zh/identity/colombia-situacion-militar/

### Endpoint

**GET** `https://api.verifik.co/v2/co/situacion-militar`

以 查询参数 发送 documentType=CC 与 documentNumber。仅接受 CC（公民身份证）。

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentType` | `string` | Yes | — | 必须为 CC。本接口不接受 CE、PPT 等类型。 |
| `documentNumber` | `string` | Yes | — | 要查询的身份证编号。 Example: `1121329661`. |

### Example Query

```json
{
  "documentType": "CC",
  "documentNumber": "1121329661"
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "adress": "来源返回的地址或说明文字",
    "documentNumber": "1121329661",
    "documentType": "CC",
    "fullName": "姓 名",
    "place": "记录中的地点文本",
    "remissSince": "适用时的日期或状态文本",
    "state": "兵役状况文本"
  },
  "signature": {
    "message": "Certified by Verifik.co",
    "dateTime": "April 20, 2026 10:00 AM"
  },
  "id": "ABC12"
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
  "message": "校验错误（缺少查询参数或 documentType 不是 CC）。"
}
```

### 说明

- **`documentType`** 仅 **`CC`** 有效。
- 字段内容取决于官方系统中的记录，可能有所不同。

纯文本 Markdown 参考

### Endpoint

```
GET https://api.verifik.co/v2/co/situacion-militar
```

- Query params: `documentType`, `documentNumber`
