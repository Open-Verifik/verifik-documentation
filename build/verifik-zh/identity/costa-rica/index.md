# 哥斯达黎加身份核验

> 通过 GET /v2/cr/cedula 与 documentType、documentNumber 在哥斯达黎加进行 CCCR 国民身份证核验，适用于 KYC 与反欺诈。
> Canonical docs: https://docs.verifik.co/verifik-zh/identity/costa-rica/

### Endpoint

**GET** `https://api.verifik.co/v2/cr/cedula`

该接口基于官方数据源核验 CCCR（*Cédula de Identidad Costarricense*）。请通过 GET 请求传入 documentType 为 CCCR 与 documentNumber（不含空格的 cédula 号码）；响应包含结构化的姓名字段，适用于 KYC、客户开通与反欺诈核查。

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentType` | `string` | Yes | — | 证件类型。允许取值：CCCR。 |
| `documentNumber` | `string` | Yes | — | 不含空格的 cédula 号码。 Example: `010000001`. |

### Example Query

```json
{
  "documentType": "CCCR",
  "documentNumber": "010000001"
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "documentType": "CCCR",
    "documentNumber": "010000001",
    "firstName": "MARIA ELENA",
    "lastName": "LOPEZ GARCIA",
    "fullName": "MARIA ELENA LOPEZ GARCIA"
  },
  "signature": {
    "message": "Certified by Verifik.co",
    "dateTime": "July 27, 2026 3:00 PM"
  }
}
```

#### 200 (需要更新)

```json
{
  "data": {
    "documentType": "CCCR",
    "documentNumber": "020000002",
    "status": "requires_renewal",
    "expired": true,
    "message": {
      "es": "La fecha de vencimiento de su última solicitud, es menor a doce meses, por lo que debe renovar su documento en las oficinas del TSE",
      "en": "The expiration date on file for this citizen's last request is less than twelve months away, so the document must be renewed in person at a TSE office."
    }
  },
  "signature": {
    "message": "Certified by Verifik.co",
    "dateTime": "July 27, 2026 3:00 PM"
  }
}
```

#### 400

```json
{
  "message": "Invalid document number",
  "code": "INVALID_DOCUMENT"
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

Verifik 的身份核验 API 可基于政府官方数据对哥斯达黎加公民进行身份核实。该接口旨在简化您的 KYC（了解您的客户）流程、防范欺诈，并轻松满足合规要求。

我们专为需要快速、安全且自动化确认用户、员工或客户真实身份的企业打造此集成。

## 此 API 验证哪些内容？

我们的 API 直接对接官方记录，验证以下内容：

-   **姓名全称与 CCCR 号码**：支持 *Cédula de Identidad Costarricense*（CCCR）。
-   **身份匹配**：确认所提供姓名与 CCCR 号码相符。

通过验证这些信息，您可以确信对接的人员真实存在并持有有效证件，从而显著降低身份冒用与欺诈风险。

## API 参考

### 备注

- 提交编号时请勿包含空格或圆点。
- 根据TSE的更新规则不符合在线补办资格的身份证（cédula）仍会成功返回（`200`），包含 `status: "requires_renewal"` 和 `expired: true`，而不是返回错误。双语（`es`/`en`）的 `message` 对象说明该公民必须亲自前往TSE办公室办理证件更新。

---

## 常见使用场景

-   **金融科技与银行**：在开户或贷款申请过程中即时核验身份。
-   **电商与配送**：在用户与配送员入驻您的平台前完成身份核验。
-   **人力资源与招聘**：将候选人证件核验纳入招聘流程。
-   **保险与医疗**：在出单或提供医疗福利前确认身份。

## 官方数据源与可靠性

我们直接对接哥斯达黎加政府官方数据源，确保您获得经过验证且最新的信息。
每次查询均严格遵循安全与监管标准。

## 主要优势

-   **自动化合规**：在不增加用户摩擦的前提下简化 KYC 检查并防范欺诈。
-   **即时结果**：在数秒内完成核验，适用于实时数字化开通。
-   **可信数据**：采用直接来源于官方记录的数据。
-   **轻松集成**：通过 REST API 或兼容 SDK 即可便捷接入。

## 合规与安全

我们高度重视您的数据安全。Verifik 采用高级加密（HTTPS / TLS 1.3）和严格的隐私管理标准以确保机密性。
我们的服务全天候 24/7 监控可用性，并提供基于角色的访问控制以保障团队访问安全。

## 关于 Verifik

Verifik 是拉丁美洲领先的身份核验、合规与反欺诈平台。
我们的 API 自动化 KYC、KYB、AML 与生物识别验证流程，将企业与哥伦比亚、墨西哥、秘鲁、智利、乌拉圭、阿根廷、巴西、哥斯达黎加及更多地区的官方数据源相连。

纯文本 Markdown 参考

### Endpoint

```
GET https://api.verifik.co/v2/cr/cedula
```

- Query params: `documentType`, `documentNumber`
