# 🇨🇴 哥伦比亚 — 司法记录（法院案件）

> 通过 CC、城市与证件号码查询哥伦比亚法院案件卷宗（Rama Judicial）。
> Canonical docs: https://docs.verifik.co/verifik-zh/legal/colombia-judicial-records/

### Endpoint

**GET** `https://api.verifik.co/v2/co/rama/juzgado/expedientes`

在 query 中传入 documentType（仅 CC）、documentNumber、city（如 BOGOTA）。

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentType` | `string` | Yes | — | 仅 CC。 |
| `documentNumber` | `string` | Yes | — | 要查询的号码。 Example: `1234567890`. |
| `city` | `string` | Yes | — | 司法辖区城市代码（如 BOGOTA、MEDELLIN）。 |

### Example Query

```json
{
  "documentType": "CC",
  "documentNumber": "1234567890",
  "city": "BOGOTA"
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "documentType": "CC",
    "documentNumber": "1234567890",
    "city": "BOGOTA",
    "courtOfepms": "EPMS EXAMPLE",
    "filingNumber": "2024-000123"
  },
  "signature": {
    "message": "Certified by Verifik.co",
    "dateTime": "March 3, 2022 3:55 PM"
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

### 备注

- API 仅接受 **`documentType`** = **`CC`**。
- **`city`** 须为集成支持的代码。

纯文本 Markdown 参考

### Endpoint

```
GET https://api.verifik.co/v2/co/rama/juzgado/expedientes
```

- Query params: `documentType`, `documentNumber`, `city`
