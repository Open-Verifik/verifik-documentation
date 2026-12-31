# 萨尔瓦多身份核验

> 使用 Verifik 的 KYC API 验证萨尔瓦多个人的身份。连接官方来源，数秒内完成个人数据核验。
> Canonical docs: https://docs.verifik.co/verifik-zh/identity/el-salvador/

### Endpoint

**GET** `https://api.verifik.co/v2/sv/dui`

使用 Verifik 的 KYC API 验证萨尔瓦多个人的身份。连接官方来源，数秒内完成个人数据核验。

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentNumber` | `string` | Yes | — | 不含空格的 DUI 号码。 Example: `123456789`. |
| `dateOfBirth` | `string` | Yes | — | DD/MM/YYYY 格式的出生日期。 Example: `01/12/1995`. |

### Example Query

```json
{
  "documentNumber": "123456789",
  "dateOfBirth": "01/12/1995"
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "documentNumber": "123456789",
    "fullName": "Juan Pérez"
  },
  "signature": {
    "message": "Certified by Verifik.co",
    "dateTime": "January 16, 2024 3:44 PM"
  },
  "id": "SV001"
}
```

#### 409

```json
{
  "code": "MissingParameter",
  "message": "missing dateOfBirth"
}
```

#### 401

```json
{
  "message": "Authentication required",
  "code": "UNAUTHORIZED"
}
```

#### 500

```json
{
  "code": "InternalServerError",
  "message": "Server error."
}
```

Verifik 的身份核验 API 使用官方政府数据，帮助您验证萨尔瓦多公民的身份。它旨在简化您的 KYC（Know Your Customer）流程、防范欺诈，并确保您轻松满足所有监管要求。

此集成面向需要以快速、安全、自动化的方式确认用户、员工或客户真实身份的企业。

## 此 API 验证哪些内容？

我们的 API 直接连接官方记录，以验证：

-   **全名与 DUI 号码**：支持 *Documento Único de Identidad*（DUI）。
-   **身份匹配**：确认所提供的姓名与 DUI 号码一致。
-   **出生日期核验**：验证出生日期是否与官方记录一致。

通过核验这些信息，您可以确信对方真实存在并持有有效证件，从而显著降低冒充和欺诈风险。

## API 参考

### 说明

- 出生日期为必填项，且必须为 `DD/MM/YYYY` 格式。

---

## 常见使用场景

-   **金融科技与银行**：在开户或贷款申请时即时核验身份。
-   **电商与配送**：在用户和配送员上线之前完成身份认证。
-   **人力资源与招聘**：在招聘流程中验证候选人的证件。
-   **保险与医疗**：在签发保单或提供医疗福利前确认身份。

## 官方来源与可靠性

我们直接连接萨尔瓦多政府官方来源，确保您获得经过核实的最新信息。
每次查询都严格遵守安全和监管标准。

## 主要优势

-   **自动化合规**：简化 KYC 检查，在不给用户增加阻力的情况下防范欺诈。
-   **即时结果**：数秒内完成核验，非常适合实时数字化开户。
-   **可信数据**：数据直接来自官方记录。
-   **轻松集成**：通过我们的 REST API 轻松连接，或使用兼容的 SDK。

## 合规与安全

我们优先保障您的数据安全。Verifik 采用高级加密（HTTPS/TLS 1.3）和严格的隐私管理标准来确保机密性。
我们的服务全天候监控可用性，并提供基于角色的访问控制，保障团队访问安全。

## 关于 Verifik

Verifik 是拉丁美洲领先的身份核验、合规与反欺诈平台。
我们的 API 自动化 KYC、KYB、AML 和生物识别验证流程，将企业与哥伦比亚、墨西哥、秘鲁、智利、乌拉圭、阿根廷、巴西、萨尔瓦多等国的官方数据源连接起来。

纯文本 Markdown 参考

### 端点

```
GET https://api.verifik.co/v2/sv/dui
```

- 查询参数：`documentNumber`、`dateOfBirth`
