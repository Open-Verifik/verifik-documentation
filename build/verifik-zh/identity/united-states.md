# 美国 SSN 核验

> 使用 Verifik 的 KYC API 验证美国社会安全号码（SSN）。连接官方来源，数秒内完成 SSN 数据核验。
> Canonical docs: https://docs.verifik.co/verifik-zh/identity/united-states/

### Endpoint

**GET** `https://api.verifik.co/v2/usa/ssn`

验证美国社会安全号码（SSN）。通过 documentNumber 查询参数传入 SSN（格式与证件上一致）。

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentNumber` | `string` | Yes | — | 要查询的 SSN，必须与证件上显示的完全一致。 Example: `123-45-678`. |

### Example Query

```json
{
  "documentNumber": "123-45-678"
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "firstYearIssued": "1936",
    "issuingState": "Oklahoma (OK)",
    "SSN": "123-45-678",
    "valid": true
  },
  "signature": {
    "dateTime": "April 11, 2023 3:42 PM",
    "message": "Certified by Verifik.co"
  }
}
```

#### 401

```json
{
  "message": "Authentication required",
  "code": "UNAUTHORIZED"
}
```

#### 403

```json
{
  "message": "Access forbidden",
  "code": "FORBIDDEN"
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
  "message": "missing documentNumber\n"
}
```

Verifik 的 SSN 核验 API 使用官方政府数据，帮助您验证美国签发的社会安全号码（SSN）。它旨在简化您的 KYC（Know Your Customer）流程、防范欺诈，并确保您轻松满足所有监管要求。

此集成面向需要以快速、安全、自动化的方式确认社会安全号码有效性的企业。

## 此 API 验证哪些内容？

我们的 API 直接连接官方记录，以验证：

-   **SSN 号码**：核验社会安全号码的真实性。
-   **签发州**：识别签发该 SSN 的州。
-   **首次签发年份**：返回该 SSN 首次签发的年份。
-   **有效状态**：确认该 SSN 是否有效且处于活动状态。

通过核验这些信息，您可以确信该社会安全号码真实有效，从而显著降低欺诈风险。

SSN 核验服务是一款功能强大的工具，用于核验美国签发的社会安全号码（SSN）。该服务通过提供签发州和首次签发年份等信息，让用户快速验证 SSN。响应包含 SSN 本身、首次签发年份、签发州以及 SSN 的有效状态。该工具对于确保社会安全号码的准确性和真实性至关重要。

## 常见使用场景

-   **金融科技与银行**：在开户或贷款申请时即时核验 SSN。
-   **雇佣与背景调查**：在招聘和核验流程中验证 SSN。
-   **保险与医疗**：在签发保单或提供医疗福利前确认 SSN 的有效性。
-   **政府服务**：为满足合规与监管要求验证 SSN。

## 官方来源与可靠性

我们直接连接美国 Social Security Administration 的官方数据源，确保您获得经过核实的最新信息。
每次查询都严格遵守安全和监管标准。

## 主要优势

-   **自动化合规**：简化核验检查，在不给用户增加阻力的情况下防范欺诈。
-   **即时结果**：数秒内完成核验，非常适合实时数字化开户。
-   **可信数据**：数据直接来自 Social Security Administration 的官方记录。
-   **轻松集成**：通过我们的 REST API 轻松连接，或使用兼容的 SDK。

## 合规与安全

我们优先保障您的数据安全。Verifik 采用高级加密（HTTPS/TLS 1.3）和严格的隐私管理标准来确保机密性。
我们的服务全天候监控可用性，并提供基于角色的访问控制，保障团队访问安全。

## 关于 Verifik

Verifik 是拉丁美洲和北美领先的身份核验、合规与反欺诈平台。
我们的 API 自动化 KYC、KYB、AML 和生物识别验证流程，将企业与哥伦比亚、墨西哥、秘鲁、智利、乌拉圭、阿根廷、巴西、美国等国的官方数据源连接起来。

纯文本 Markdown 参考

### 端点

```
GET https://api.verifik.co/v2/usa/ssn
```

- 查询参数：`documentNumber`
