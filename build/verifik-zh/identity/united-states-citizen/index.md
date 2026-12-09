# 美国 — 公民身份与个体经营者核验 (KYC)

> 美国公民身份与个体经营者核验按该标识（NPI）的官方来源核验个人或个体经营者。请将该号码作为 `documentNumber` 发送。当开户需要法定姓名、登记状态以及来源公布的身份属性时使用。
> Canonical docs: https://docs.verifik.co/verifik-zh/identity/united-states-citizen/

### Endpoint

**GET** `https://api.verifik.co/v2/us/citizen`

使用 documentNumber 查询美国的官方身份与个体经营者来源。documentType 选择标识种类（NPI）。成功响应包含法定姓名、登记状态、所发送的标识，以及来源公布的官方身份属性。用于个人或个体经营者的 KYC 开户。下方示例展示这些字段。实际值来自官方来源。

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <yourtoken>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentNumber` | `string` | Yes | — | 个人或个体经营者的官方身份或纳税人号码（NPI）。 Example: `1234567893`. |
| `documentType` | `string` | No | — | 证件类型标识。默认值为 NPI。 |

### Example Query

```json
{
  "documentType": "NPI",
  "documentNumber": "1234567893"
}
```

### Sample Responses

#### 200 (查有记录)

```json
{
  "data": {
    "documentType": "NPI",
    "documentNumber": "1234567893",
    "fullName": "Alex Example",
    "registrationStatus": "ACTIVE",
    "attributes": {
      "locality": "Austin",
      "postalCode": "78701",
      "country": "United States"
    }
  },
  "signature": {
    "dateTime": "November 27, 2026 12:00 PM",
    "message": "Certified by Verifik.co"
  }
}
```

#### 409 (缺少参数)

```json
{
  "code": "MissingParameter",
  "message": "missing documentNumber"
}
```

#### 404 (未找到)

```json
{
  "code": "NotFound",
  "message": "Record not found."
}
```

#### 401 (未认证)

```json
{
  "code": "UNAUTHORIZED",
  "message": "Authentication required"
}
```

#### 500 (登记机关暂不可用)

```json
{
  "code": "InternalServerError",
  "message": "The official registry is temporarily unavailable. Please retry shortly."
}
```

**美国公民身份与个体经营者核验**按该标识（NPI）的官方来源核验个人或个体经营者。请将该号码作为 `documentNumber` 发送。当开户需要法定姓名、登记状态以及来源公布的身份属性时使用。

`documentNumber` 为必填。`documentType` 默认为 `NPI`。省略即使用该默认值，也可以显式发送 `NPI`。

## 登记机关返回的内容

- 个人或个体经营者的法定姓名
- 登记状态
- 所查询的标识
- 来源公布的官方身份属性

## 使用场景

- 在开户时确认美国的个体经营者或已登记个人。
- 将档案中的法定姓名与官方标识核对。
- 保存登记状态以及官方来源公布的身份属性。

---

## API 参考

### 备注

- **标识格式.** NPI 是个人执业者或个体经营者的 10 位 National Provider Identifier。只发送这 10 位数字。此接口查询 NPI 登记。
- 证件类型标识。默认值为 `NPI`。
- 示例中的状态标签用于说明字段。实际登记机关返回其自身标签，可能是当地语言。
- 此接口的客户参数是 `documentNumber`，以及需要标明标识种类时的 `documentType`。
- JSON 示例说明上述字段。实际调用返回所发送标识对应的登记记录。

---

## 沙盒探测

账户处于沙盒模式时，用相同参数调用此接口。表中说明每种情况对应的已记录响应。

| 场景 | 参数 | 结果 |
| :--- | :--- | :--- |
| **已有标识** | `documentType: "NPI"`, `documentNumber: "1234567893"` | 来源持有该号码时返回 200，以及法定名称、状态、标识和地址或身份属性。 |
| **缺少 documentNumber** | 省略 `documentNumber` | 省略 `documentNumber` 时返回 409 `MissingParameter`。 |
| **未知号码** | `documentNumber: "000000000"` | 登记机关没有该号码的记录时返回 404 `NotFound`。 |

缺少或拒绝 bearer 令牌时返回 401。

纯文本 Markdown 参考

### Endpoint

```
GET https://api.verifik.co/v2/us/citizen
```

- Query params: `documentNumber`, `documentType`
