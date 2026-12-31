# 英国 — 公司查询

> 通过官方企业登记查询和核验英国公司、董事、状态、LEI 和公告。
> Canonical docs: https://docs.verifik.co/verifik-zh/business-validation/uk-company-lookup/

### Endpoint

**GET** `https://api.verifik.co/v2/gb/company`

通过公司注册号或已注册的公司名称查询英国官方企业登记。

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `companyNumber` | `string` | Conditional | — | 8 位字母数字英国公司注册号（例如 00048839、SC123456、NI123456）。省略 companyName 时必填。 |
| `companyName` | `string` | Conditional | — | 已注册的公司名称（例如 BARCLAYS PLC）。省略 companyNumber 时必填。 |

### Example Query

```json
{
  "companyNumber": "00048839"
}
```

### Sample Responses

#### 200 (Company Found)

```json
{
  "data": {
    "companyNumber": "00048839",
    "businessName": "BARCLAYS PLC",
    "lei": "213800LBQA1Y9L22JB70",
    "status": "ACTIVE",
    "creationDate": "1896-07-20T00:00:00Z",
    "jurisdiction": "GB",
    "legalAddress": {
      "addressLine1": "1 Churchill Place",
      "locality": "London",
      "postalCode": "E14 5HP",
      "country": "United Kingdom"
    },
    "publicNotices": [
      {
        "date": "2024-05-10",
        "type": "ANNUAL_RETURN",
        "description": "Confirmation statement with updates"
      }
    ]
  },
  "signature": {
    "dateTime": "October 31, 2026 12:00 AM",
    "message": "Certified by Verifik.co"
  }
}
```

#### 400 (Bad Request)

```json
{
  "code": "MissingParameter",
  "message": "Either companyNumber or companyName must be provided."
}
```

#### 404 (Not Found)

```json
{
  "code": "NotFound",
  "message": "No British corporate record found for the provided query."
}
```

#### 500 (Internal Server Error)

```json
{
  "code": "InternalServerError",
  "message": "The official corporate registry service is temporarily unavailable. Please retry shortly."
}
```

**英国公司查询 API** 通过大不列颠官方企业登记，核验在英格兰、威尔士、苏格兰和北爱尔兰注册成立的企业。

实时获取法律状态、8 位公司编号、Legal Entity Identifier（LEI）、公司成立日期、注册办公地址和官方监管申报文件，实现 KYB 核验和供应商筛查自动化。

---

## API 参考

### 说明

- **公司编号规范化：** 标准英格兰公司编号为 8 位数字，并保留前导零（例如 `00048839`）。苏格兰公司以 `SC` 开头，北爱尔兰公司以 `NI` 开头，Limited Liability Partnership 以 `OC` 开头。
- **全球 LEI 集成：** 如有数据，响应会关联该实体的 20 位 ISO 17442 Legal Entity Identifier（`lei`），以满足 MiFID II 和 EMIR 的金融报告合规要求。
- **公司申报：** `publicNotices` 列表包括官方企业登记记录的最新确认声明、账目申报和状态变更。

---

## 沙盒测试

在沙盒模式下使用以下测试参数，可模拟每种响应场景，且不消耗生产额度：

| 场景 | 需传入的参数 | 预期的 HTTP 状态与结果 |
| :--- | :--- | :--- |
| **存续的英国 PLC（按公司编号）** | `companyNumber: "00048839"` | `200 OK` — `businessName: "BARCLAYS PLC"`、`lei: "213800LBQA1Y9L22JB70"`、`status: "ACTIVE"`，伦敦地址与法定公告 |
| **存续的英国 PLC（按名称）** | `companyName: "BARCLAYS PLC"` | `200 OK` — `businessName: "BARCLAYS PLC"`, `companyNumber: "00048839"` |
| **未找到** | `companyNumber: "99999999"` | `404 Not Found` — `code: "NotFound"` |
| **缺少参数** | 同时省略 `companyNumber` 和 `companyName` | `409 Conflict` — `code: "MissingParameter"` |

纯文本 Markdown 参考

### 端点

```
GET https://api.verifik.co/v2/gb/company
```

- 查询参数：`companyNumber`、`companyName`
