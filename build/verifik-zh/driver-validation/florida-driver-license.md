# 佛罗里达驾照

> GET /v2/usa/florida/driver-license。查询佛罗里达驾照状态和限制。
> Canonical docs: https://docs.verifik.co/verifik-zh/driver-validation/florida-driver-license/

### Endpoint

**GET** `https://api.verifik.co/v2/usa/florida/driver-license`

GET /v2/usa/florida/driver-license。查询佛罗里达驾照状态和限制。

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentNumber` | `string` | Yes | — | 佛罗里达驾照号码。 Example: `B123-456-78-910-0`. |

### Example Query

```json
{
  "documentNumber": "B123-456-78-910-0"
}
```

使用驾照号码查询佛罗里达州签发驾照的**状态、限制、背书和指定信息**。

### 200 响应

```json
{
  "data": {
    "documentNumber": "B123-456-78-910-0",
    "status": "Valid",
    "restrictions": "None on Record",
    "endorsements": "None on Record",
    "designations": "None on Record"
  }
}
```

纯文本 Markdown 参考

### Endpoint

```
GET https://api.verifik.co/v2/usa/florida/driver-license
```

- Query params: `documentNumber`
