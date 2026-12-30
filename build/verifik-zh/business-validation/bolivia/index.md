# 玻利维亚企业核验

> 使用 Verifik 的 KYB API 验证玻利维亚企业。连接官方来源，数秒内核验企业数据。
> Canonical docs: https://docs.verifik.co/verifik-zh/business-validation/bolivia/

### Endpoint

**GET** `https://api.verifik.co/v2/bo/company`

使用 documentType NIT 和 documentNumber 查询玻利维亚公司。返回登记字段，支持 KYB、供应商筛查和合规。

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentNumber` | `string` | Yes | — | 公司标识符。 Example: `1234567`. |
| `documentType` | `string` | Yes | — | 证件类型。允许的值：NIT。 Values: `NIT`. |

### Example Query

```json
{
  "documentNumber": "1234567",
  "documentType": "NIT"
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "businessName": "INETYF AUTOMATIZACION",
    "dateLastState": "",
    "documentNumber": "5287278014",
    "documentType": "NIT",
    "status": "ACTIVO"
  },
  "signature": {
    "dateTime": "October 10, 2025 10:47 AM",
    "message": "Certified by Verifik.co"
  },
  "id": "80NJ4"
}
```

#### 404

```json
{
  "code": "NotFound",
  "message": "Record not found."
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

Verifik 的企业核验 API 帮助您使用官方政府数据核实玻利维亚企业。它旨在简化您的 KYB（Know Your Business）流程、防范欺诈，并确保您轻松满足所有监管要求。

此集成面向需要以快速、安全、自动化的方式确认公司、合作伙伴或供应商合法性的企业。

## 此 API 验证哪些内容？

我们的 API 直接连接官方记录，以验证：

-   **公司名称与 NIT 号码**：支持 *Número de Identificación Tributaria*（NIT）。
-   **企业信息**：返回公司名称、状态和登记详情。
-   **公司匹配**：确认公司信息与 NIT 号码一致。

通过核验这些信息，您可以确信对方企业合法且正式注册，从而显著降低欺诈风险并确保合规。

## API 参考

### 说明

- 如需完整数据字段，请联系支持团队。

---

## 常见使用场景

-   **B2B 入驻**：在合作伙伴或供应商注册时即时核验企业。
-   **金融服务**：在开户或处理交易前验证企业身份。
-   **合规与尽职调查**：在 KYC/KYB 流程中验证企业信息。
-   **电商与交易平台**：在允许企业在您的平台销售之前确认其合法性。

## 官方来源与可靠性

我们直接连接玻利维亚官方政府来源，确保您获得经过核实的最新信息。
每次查询都严格遵守安全和监管标准。

## 主要优势

-   **自动化合规**：简化 KYB 检查，在不给业务伙伴增加阻力的情况下防范欺诈。
-   **即时结果**：数秒内完成核验，非常适合实时企业入驻。
-   **可信数据**：数据直接来自官方记录。
-   **轻松集成**：通过我们的 REST API 轻松连接，或使用兼容的 SDK。

## 合规与安全

我们优先保障您的数据安全。Verifik 采用高级加密（HTTPS/TLS 1.3）和严格的隐私管理标准来确保机密性。
我们的服务全天候监控可用性，并提供基于角色的访问控制，保障团队访问安全。

## 关于 Verifik

Verifik 是拉丁美洲领先的身份核验、合规与反欺诈平台。
我们的 API 自动化 KYC、KYB、AML 和生物识别验证流程，将企业与哥伦比亚、墨西哥、秘鲁、智利、乌拉圭、阿根廷、巴西、玻利维亚等国的官方数据源连接起来。

纯文本 Markdown 参考

### 端点

```
GET https://api.verifik.co/v2/bo/company
```

- 查询参数：`documentNumber`、`documentType`
