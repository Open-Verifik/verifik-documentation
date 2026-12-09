# 背景核查 (CPF)

> 使用 CPF 对巴西个人进行背景核查。
> Canonical docs: https://docs.verifik.co/verifik-zh/background-check/brazil/

### Endpoint

**GET** `https://api.verifik.co/v2/br/background-check`

巴西个人背景筛查：使用 CPF 与出生日期进行查询。成功响应包含与身份相关的字段，且当数据提供方提供时，还会返回 base64 编码的 PDF 报告。该接口面向雇佣审核、尽职调查与合规等场景；请按照您自身的法律和数据留存要求处理 PDF 与元数据。

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentType` | `string` | Yes | — | 证件类型。允许取值：CPF。 |
| `documentNumber` | `string` | Yes | — | 待查询人员的证件号码。 Example: `012.345.678-01`. |
| `dateOfBirth` | `string` | Yes | — | 待查询人员的出生日期，格式为 dd/mm/yyyy。 Example: `17/02/2002`. |

### Example Query

```json
{
  "documentType": "CPF",
  "documentNumber": "012.345.678-01",
  "dateOfBirth": "17/02/2002"
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "documentType": "CPF",
    "documentNumber": "012.345.678-01",
    "firstName": "João",
    "lastName": "Silva",
    "fullName": "João Silva",
    "dateOfBirth": "17/02/2002",
    "certificationNumber": "123456789",
    "canIssueReports": true,
    "associatedNames": [
      "João Silva Santos"
    ],
    "pdfReport": "base64_encoded_pdf_content",
    "status": "clear"
  },
  "signature": {
    "dateTime": "April 11, 2023 12:25 PM",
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

#### 409

```json
{
  "code": "MissingParameter",
  "message": "missing documentType\n. missing documentNumber\n. missing dateOfBirth\n"
}
```

#### 409（无效类型）

```json
{
  "code": "MissingParameter",
  "message": "documentType must be one of: [CPF]"
}
```

> **INFO**
有关支持的**证件类型**及其专属必填参数的完整清单，请参阅 [证件类型](/background-check/document-types) 指南。

## API 参考

### 功能特性

-   **CPF 核验**：核验巴西 CPF 证件的真实性。
-   **完整的背景数据**：返回完整姓名、证件信息、认证编号及 PDF 报告。
-   **结构化响应**：数据格式整齐、便于集成。
-   **多语言支持**：兼容 JavaScript、Python、PHP 与 Swift。
-   **错误处理**：覆盖多种场景的完善错误响应。

纯文本 Markdown 参考

### Endpoint

```
GET https://api.verifik.co/v2/br/background-check
```

- Query params: `documentType`, `documentNumber`, `dateOfBirth`
