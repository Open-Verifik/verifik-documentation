# 美国企业核验

> 使用 Verifik 的 KYB API 验证美国企业。连接官方来源，数秒内核验企业数据。
> Canonical docs: https://docs.verifik.co/verifik-zh/business-validation/united-states/

### Endpoint

**GET** `https://api.verifik.co/v2/usa/company`

使用 SEC EDGAR 数据，按完整或部分企业名称查询美国公司。目录名称：United States - United States Business Verification (usa_api_company)。请在 GET 请求中发送必填查询参数 business。标价为每次调用 $0.30，订阅套餐的价格可能更低。

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `business` | `string` | Yes | — | 完整或部分公司名称。 Example: `APPLE INC`. |

### Example Query

```json
{
  "business": "APPLE INC"
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "addresses": {
      "mailing": {
        "street1": "ONE APPLE PARK WAY",
        "street2": null,
        "city": "CUPERTINO",
        "stateOrCountry": "CA",
        "zipCode": "95014",
        "stateOrCountryDescription": "CA",
        "isForeignLocation": 0,
        "foreignStateTerritory": null,
        "country": null,
        "countryCode": null
      },
      "business": {
        "street1": "ONE APPLE PARK WAY",
        "street2": null,
        "city": "CUPERTINO",
        "stateOrCountry": "CA",
        "zipCode": "95014",
        "stateOrCountryDescription": "CA",
        "isForeignLocation": null,
        "foreignStateTerritory": null,
        "country": null,
        "countryCode": null
      }
    },
    "categor": "Large accelerated filer",
    "cik": "0000320193",
    "description": "",
    "ein": "942404110",
    "entityType": "operating",
    "exchanges": [
      "Nasdaq"
    ],
    "fiscalYearEnd": "0927",
    "flags": "",
    "formerNames": [
      {
        "name": "APPLE INC",
        "from": "2007-01-10T05:00:00.000Z",
        "to": "2019-08-05T04:00:00.000Z"
      },
      {
        "name": "APPLE COMPUTER INC",
        "from": "1994-01-26T05:00:00.000Z",
        "to": "2007-01-04T05:00:00.000Z"
      },
      {
        "name": "APPLE COMPUTER INC/ FA",
        "from": "1997-07-28T04:00:00.000Z",
        "to": "1997-07-28T04:00:00.000Z"
      }
    ],
    "investorWebsite": "",
    "name": "Apple Inc.",
    "phone": "(408) 996-1010",
    "sic": "3571",
    "sicDescription": "Electronic Computers",
    "stateOfIncorporation": "CA",
    "stateOfIncorporationDescription": "CA",
    "tickers": [
      "AAPL"
    ],
    "website": "",
    "business": "APPLE INC"
  },
  "signature": {
    "dateTime": "October 10, 2025 5:45 PM",
    "message": "Certified by Verifik.co"
  },
  "id": "N2A12"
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
  "message": "missing business\n"
}
```

#### 500

```json
{
  "code": "InternalServerError",
  "message": "Server error."
}
```

Verifik 的企业核验 API 帮助您使用 SEC EDGAR 的官方政府数据核实美国公司。它旨在简化您的 KYB（Know Your Business）流程、防范欺诈，并确保您轻松满足所有监管要求。

此集成面向需要以快速、安全、自动化的方式确认公司、合作伙伴或供应商合法性的企业。

## 此 API 验证哪些内容？

我们的 API 直接连接 SEC EDGAR 官方记录，以验证：

-   **公司名称和信息**：支持按企业名称查询美国公司。
-   **企业信息**：返回公司名称、CIK、EIN、地址、实体类型、交易所、股票代码、SIC 代码等。
-   **公司匹配**：确认公司信息与 SEC 官方记录一致。

通过核验这些信息，您可以确信对方企业合法且正式注册，从而显著降低欺诈风险并确保合规。

## API 参考

### 说明

- 使用准确名称可获得更好的匹配效果；也接受部分名称，但可能返回多个结果。

---

## 常见使用场景

-   **B2B 入驻**：在合作伙伴或供应商注册时即时核验企业。
-   **金融服务**：在开户或处理交易前验证企业身份。
-   **合规与尽职调查**：在 KYC/KYB 流程中验证企业信息。
-   **电商与交易平台**：在允许企业在您的平台销售之前确认其合法性。

## 官方来源与可靠性

我们直接连接 SEC EDGAR 官方来源，确保您获得经过核实的最新信息。
每次查询都严格遵守安全和监管标准。

## 主要优势

-   **自动化合规**：简化 KYB 检查，在不给业务伙伴增加阻力的情况下防范欺诈。
-   **即时结果**：数秒内完成核验，非常适合实时企业入驻。
-   **可信数据**：数据直接来自 SEC 官方记录。
-   **轻松集成**：通过我们的 REST API 轻松连接，或使用兼容的 SDK。

## 合规与安全

我们优先保障您的数据安全。Verifik 采用高级加密（HTTPS/TLS 1.3）和严格的隐私管理标准来确保机密性。
我们的服务全天候监控可用性，并提供基于角色的访问控制，保障团队访问安全。

## 关于 Verifik

Verifik 是面向拉丁美洲、北美及其他地区的领先身份核验、合规与反欺诈平台。
我们的 API 自动化 KYC、KYB、AML 和生物识别验证流程，将企业与哥伦比亚、墨西哥、秘鲁、智利、乌拉圭、阿根廷、巴西、美国等国的官方数据源连接起来。

纯文本 Markdown 参考

### 端点

```
GET https://api.verifik.co/v2/usa/company
```

- 查询参数：`business`
