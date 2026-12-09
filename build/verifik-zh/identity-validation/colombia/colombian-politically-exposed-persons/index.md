# 🇨🇴 哥伦比亚 — PEP 查询（AML）

> 通过 CC / NIT 查询政治公众人物（PEP），用于 AML。
> Canonical docs: https://docs.verifik.co/verifik-zh/identity-validation/colombia/colombian-politically-exposed-persons/

### Endpoint

**GET** `https://api.verifik.co/v2/co/politically-exposed-persons`

用于 AML 的政治公众人物（PEP）筛查。与移民类 PEP（特别居留许可）不同 — 见 哥伦比亚 PEP（特别居留）。

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentType` | `string` | Yes | — | CC（个人）或 NIT（企业）。 |
| `documentNumber` | `string` | Yes | — | 无空格、无标点的号码。 Example: `123456789`. |

### Example Query

```json
{
  "documentType": "CC",
  "documentNumber": "123456789"
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "documentType": "CC",
    "documentNumber": "123456789",
    "detail": []
  },
  "signature": {
    "message": "Certified by Verifik.co",
    "dateTime": "August 22, 2023 8:02 PM"
  },
  "id": "PEP001"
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
  "message": "documentType must be one of: [CC, NIT]"
}
```

### 备注

- **PEP（AML）** 与移民类 **PEP** 不是同一服务。
- **`documentType`** 仅 **`CC`** 或 **`NIT`**。

纯文本 Markdown 参考

### Endpoint

```
GET https://api.verifik.co/v2/co/politically-exposed-persons
```

- Query params: `documentType`, `documentNumber`
