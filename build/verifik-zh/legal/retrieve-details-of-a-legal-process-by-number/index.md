# 🇨🇴 哥伦比亚 — 司法程序详情

> 使用程序编号查询哥伦比亚特定案件的详情（当事方、诉讼行为等）(Rama Judicial)。
> Canonical docs: https://docs.verifik.co/verifik-zh/legal/retrieve-details-of-a-legal-process-by-number/

### Endpoint

**GET** `https://api.verifik.co/v2/co/rama/proceso`

将 processNumber 作为 路径最后一段。通常取自 司法程序 列表中的 llaveProceso。

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `processNumber` | `string` | Yes | — | 路径参数，至少 7 个字符。 |

### Sample Responses

#### 200

```json
{
  "data": {
    "processNumber": "18738473",
    "details": {},
    "subjects": [],
    "actions": []
  },
  "signature": {
    "message": "Certified by Verifik.co",
    "dateTime": "August 30, 2022 1:26 PM"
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
  "message": "\"processNumber\" length must be at least 7 characters long"
}
```

### 说明

- **`processNumber`** 放在 **URL 路径**中（界面可能以 `processNumber` 字段展示）。
- **409** 常见原因为缺少参数或长度不足 7 位。

纯文本 Markdown 参考

### Endpoint

```
GET https://api.verifik.co/v2/co/rama/proceso
```

- Query params: `processNumber`
