# 全球 - 电话身份信息补充

> 通过 GET 或 POST /v2/look-ups/id-enrichment 查询全球电话号码的机主身份：登记姓名、性别和已知地址。每次成功查询固定价格。
> Canonical docs: https://docs.verifik.co/verifik-zh/identity/phone-identity-enrichment/

### Endpoint

**GET** `https://api.verifik.co/v2/look-ups/id-enrichment`

Phone Identity Enrichment 服务返回与全球电话号码关联的机主身份：登记姓名、性别和已知地址。不返回线路信息或在线足迹。请通过 GET（查询参数）或 POST（JSON 请求体）发送 countryCode（数字国家区号）和 phone（国内号码，不含国家区号）。

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `countryCode` | `string` | Yes | — | 数字国际区号，而非 ISO2。例如：哥伦比亚为 57，美国为 1。 |
| `phone` | `string` | Yes | — | 待查询线路的国内号码，不含国家区号、空格或标点。 Example: `3006094511`. |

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
    "addresses": [
      {
        "address": "Calle 1 # 2-3, Bogota, CO",
        "countryCode": "CO",
        "type": "address"
      }
    ],
    "countryCode": "57",
    "gender": "FEMALE",
    "name": "JANE DOE",
    "phone": "3006094511",
    "phones": [
      {
        "countryCode": "CO",
        "dialingCode": 57,
        "e164Format": "+573006094511",
        "nationalFormat": "3006094511"
      }
    ]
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

#### 409 (Missing Parameters)

```json
{
  "code": "MissingParameter",
  "message": "countryCode|phone is missing"
}
```

#### 409 (Upstream Unavailable)

```json
{
  "code": "Conflict",
  "message": "Endpoint out of service."
}
```

## API 参考

#### 定价

**每次成功查询固定价格** — 与 [Phone Lookup](/verifik-zh/identity/phone-lookup) 的**身份**组件价格相同。如果您只需要这些数据，并希望每次调用的成本可预测，请使用此接口。**404**（未找到结果）从不计费。

[电话查询](/verifik-zh/identity/phone-lookup)（`/v2/look-ups/phone`）会一并返回身份、线路详情和在线信息，采用**动态定价**（按返回的每个组成部分付费）。单一组成部分的接口如下：

| 端点 | 返回内容 | 价格 |
| --- | --- | --- |
| [`/v2/look-ups/id-enrichment`](/verifik-zh/identity/phone-identity-enrichment) | 机主身份：`name`、`gender`、`addresses` | 固定 |
| [`/v2/look-ups/phone-basic`](/verifik-zh/identity/phone-basic) | 线路详情：运营商、线路类型、活跃度、携号转网 | 固定 |
| [`/v2/look-ups/phone-social`](/verifik-zh/identity/phone-social) | 在线足迹：已注册的在线服务 | 固定 |
| [`/v2/look-ups/phone`](/verifik-zh/identity/phone-lookup) | 以上全部（如可用） | 动态（返回组成部分之和） |

各套餐价格列于控制台的定价页面。

### 说明

- 同时支持 **GET** 和 **POST**。POST 在 JSON 请求体中接受相同字段。
- `countryCode` 是**数字国际区号**（例如 `57`），而不是 `CO` 这样的 ISO2 国家代码。
- `phone` 仅发送**国内号码**，不要再次添加国家区号。
- `gender` 和 `addresses` 未知时会省略。没有身份匹配的号码返回 **404**，且不计费。
- 每次成功查询按**固定价格**计费。**404** 表示未找到结果，**绝不收费**。
- 请求会在 55 秒内响应。查询过慢时返回 **409** 及 `Endpoint timed out, try again later.`，且不收费。
- 此接口**不能**证明调用方拥有该手机。如需 OTP 验证，请使用[电话验证](/verifik-zh/resources/phone-validations)。

纯文本 Markdown 参考

### 端点

```
GET https://api.verifik.co/v2/look-ups/id-enrichment
```

- 查询参数：`countryCode`、`phone`
