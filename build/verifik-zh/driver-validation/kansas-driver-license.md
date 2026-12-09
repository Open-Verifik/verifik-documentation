# 堪萨斯驾照

> GET /v2/usa/kansas/driver-license。查询堪萨斯驾照状态。
> Canonical docs: https://docs.verifik.co/verifik-zh/driver-validation/kansas-driver-license/

### Endpoint

**GET** `https://api.verifik.co/v2/usa/kansas/driver-license`

GET /v2/usa/kansas/driver-license。查询堪萨斯驾照状态。

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentNumber` | `string` | Yes | — | 堪萨斯驾照号码。 Example: `K12345678`. |
| `dateOfBirth` | `string` | Yes | — | 出生日期，格式为 DD/MM/YYYY。 Example: `29/01/1974`. |
| `firstName` | `string` | Yes | — | 持证人名字。 Example: `MATEO`. |
| `lastName` | `string` | Yes | — | 持证人姓氏。 Example: `VERIFIK`. |

### Example Query

```json
{
  "documentNumber": "K12345678",
  "dateOfBirth": "29/01/1974",
  "firstName": "MATEO",
  "lastName": "VERIFIK"
}
```

使用持证人的身份证明信息，查询堪萨斯州驾照的**状态、有效期、限制、背书和指定信息**。

### 200 响应

```json
{
  "data": {
    "documentNumber": "K12345678",
    "dlStatus": "Valid",
    "firstName": "MATEO",
    "lastName": "VERIFIK"
  }
}
```

纯文本 Markdown 参考

### Endpoint

```
GET https://api.verifik.co/v2/usa/kansas/driver-license
```

- Query params: `documentNumber`, `dateOfBirth`, `firstName`, `lastName`
