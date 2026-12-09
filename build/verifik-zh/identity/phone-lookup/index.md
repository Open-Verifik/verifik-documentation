# 全球 — 电话号码查询

> 通过 GET 或 POST /v2/look-ups/phone 查询全球电话号码。返回名册上的机主姓名及相关资料字段（如有）。
> Canonical docs: https://docs.verifik.co/verifik-zh/identity/phone-lookup/

### Endpoint

**GET** `https://api.verifik.co/v2/look-ups/phone`

电话号码查询服务将全球手机或固话号码解析为 名册上的机主姓名 及相关资料字段（源有匹配时）。通过 GET（查询参数）或 POST（JSON 正文）发送 countryCode（数字国际区号）和 phone（不含国家前缀的国内号码）。成功的 data 包含 name、phone、countryCode，还可能包含 score、gender、about、jobTitle、companyName、phones、addresses、internetAddresses、imId、access、enhanced。适用于入职、反欺诈和联系人核验，不能作为 OTP 持机证明。

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `countryCode` | `string` | Yes | — | 数字国际区号，不是 ISO2。例如哥伦比亚 57、美国 1。 |
| `phone` | `string` | Yes | — | 待查询线路的国内号码，不含国家前缀、空格或标点。 Example: `3006094511`. |

### Example Query

```json
{
  "countryCode": "57",
  "phone": "3006094511"
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "about": "",
    "access": "",
    "addresses": [],
    "companyName": {},
    "countryCode": "57",
    "enhanced": "",
    "gender": "",
    "imId": "",
    "internetAddresses": [],
    "jobTitle": "",
    "name": "JANE DOE",
    "phone": "3006094511",
    "phones": [],
    "score": 0.9
  },
  "signature": {
    "dateTime": "March 13, 2024 10:48 PM",
    "message": "Certified by Verifik.co"
  }
}
```

#### 404

```json
{
  "code": "NotFound",
  "message": "Record not found."
}
```

#### 409（缺少参数）

```json
{
  "code": "MissingParameter",
  "message": "countryCode|phone is missing"
}
```

#### 409（上游不可用）

```json
{
  "code": "Conflict",
  "message": "Endpoint out of service."
}
```

## API 参考

### 备注（Notes）

- 同时支持 **GET** 和 **POST**。POST 在 JSON 正文中发送相同字段。
- `countryCode` 是 **数字国际区号**（例如 `57`），不是 `CO` 这类 ISO2。
- `phone` 只发送 **国内号码**，不要再次加上国家区号。
- 除 `name`、`phone`、`countryCode` 外的资料字段为可选；源可能省略。
- 此路由没有沙箱固定数据。查询会打到线上源。临时故障返回 **409**，消息为 `Endpoint out of service.`
- **404** 表示没有名册（或区号未知）。付费客户的 404 **不扣费**。
- 此接口 **不能** 证明呼叫方持有该手机。OTP 验证请使用 [电话验证](/verifik-zh/resources/phone-validations)。

纯文本 Markdown 参考

### Endpoint

```
GET https://api.verifik.co/v2/look-ups/phone
```

- Query params: `countryCode`, `phone`
