# 堪萨斯驾照

> GET /v2/usa/kansas/driver-license。查询堪萨斯驾照状态。
> Canonical docs: https://docs.verifik.co/verifik-zh/driver-validation/kansas-driver-license/

使用持证人的身份证明信息，查询堪萨斯州驾照的**状态、有效期、限制、背书和指定信息**。

### 接口地址

```
GET https://api.verifik.co/v2/usa/kansas/driver-license
```

### 请求头

| 名称 | 值 |
| --- | --- |
| Content-Type | `application/json` |
| Authorization | `Bearer <token>` |

### 参数

| 名称 | 类型 | 必填 | 说明 | 示例 |
| --- | --- | --- | --- | --- |
| `documentNumber` | string | 是 | 堪萨斯驾照号码。 | `K12345678` |
| `dateOfBirth` | string | 是 | 出生日期，格式为 `DD/MM/YYYY`。 | `29/01/1974` |
| `firstName` | string | 是 | 持证人名字。 | `MATEO` |
| `lastName` | string | 是 | 持证人姓氏。 | `VERIFIK` |

### 请求

```bash
curl "https://api.verifik.co/v2/usa/kansas/driver-license?documentNumber=K12345678&dateOfBirth=29/01/1974&firstName=MATEO&lastName=VERIFIK" \
  -H "Authorization: Bearer <token>"
```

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
