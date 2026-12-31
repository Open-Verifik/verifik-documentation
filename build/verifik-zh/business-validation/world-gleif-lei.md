# 全球 — 法人实体识别编码（GLEIF LEI）

> 通过 20 位 ISO 17442 LEI 登记，核验全球企业法律实体、母公司关系和跨境监管标识。
> Canonical docs: https://docs.verifik.co/verifik-zh/business-validation/world-gleif-lei/

### Endpoint

**GET** `https://api.verifik.co/v2/world/lei`

通过 20 位 ISO 17442 LEI 代码、当地企业注册号、公司名称或司法辖区查询经国际验证的实体。

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `lei` | `string` | Conditional | — | 20 位字母数字 ISO 17442 Legal Entity Identifier（例如 5493006MHB84DD0ZWV18）。未提供其他条件时必填。 |
| `companyName` | `string` | Conditional | — | 要搜索的企业法定名称（例如 ALPHABET INC.）。 |
| `registrationNumber` | `string` | No | — | 当地企业登记号或商会编号（例如 5786925）。 |
| `countryCode` | `string` | No | — | 司法辖区的两位 ISO 3166-1 alpha-2 国家代码（例如 US、GB、DE）。 |

### Example Query

```json
{
  "lei": "5493006MHB84DD0ZWV18"
}
```

### Sample Responses

#### 200 (Active LEI Record)

```json
{
  "data": {
    "lei": "5493006MHB84DD0ZWV18",
    "businessName": "ALPHABET INC.",
    "status": "ACTIVE",
    "jurisdiction": "US-DE",
    "registrationNumber": "5786925",
    "legalAddress": {
      "addressLine1": "1600 Amphitheatre Parkway",
      "city": "Mountain View",
      "region": "CA",
      "postalCode": "94043",
      "country": "US"
    },
    "headquartersAddress": {
      "addressLine1": "1600 Amphitheatre Parkway",
      "city": "Mountain View",
      "region": "CA",
      "postalCode": "94043",
      "country": "US"
    }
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
  "message": "At least one search parameter (lei, companyName, or registrationNumber) must be supplied."
}
```

#### 404 (Not Found)

```json
{
  "code": "NotFound",
  "message": "No entity found matching the specified LEI identifier."
}
```

#### 500 (Internal Server Error)

```json
{
  "code": "InternalServerError",
  "message": "The official global corporate registry is temporarily unavailable. Please retry shortly."
}
```

**Global Legal Entity Identifier（LEI）API** 查询由 Global Legal Entity Identifier Foundation（GLEIF）依据国际标准 **ISO 17442** 管理的全球企业登记。

核验 200 多个司法辖区的国际金融交易对手、跨国公司、子公司和机构交易实体，以满足 Dodd-Frank、EMIR、MiFID II 和巴塞尔协议 III 等强制性全球金融要求。

---

## API 参考

### 说明

- **ISO 17442 结构：** LEI 代码是 20 位字母数字字符串：4 位标识 Local Operating Unit（LOU），2 位保留字符（`00`），12 位为实体标识，另有 2 位校验码（模 97）。
- **司法辖区 ISO 代码：** `jurisdiction` 字符串在适用时采用 ISO 3166-2 行政区划代码（例如美国特拉华州为 `US-DE`）。
- **年度续期审核：** Legal Entity Identifier 必须由登记人每年续期。`status` 字段反映其在官方全球企业登记中的当前有效状态。

---

## 沙盒测试

在沙盒模式下使用以下测试参数，可模拟每种响应场景，且不消耗生产额度：

| 场景 | 需传入的参数 | 预期的 HTTP 状态与结果 |
| :--- | :--- | :--- |
| **存续实体（按 20 位 LEI）** | `lei: "5493006MHB84DD0ZWV18"` | `200 OK` — `businessName: "ALPHABET INC."`, `status: "ACTIVE"`, `jurisdiction: "US-DE"`, `registrationNumber: "5786925"` |
| **存续实体（按公司名称）** | `companyName: "ALPHABET INC."` | `200 OK` — `lei: "5493006MHB84DD0ZWV18"`, `businessName: "ALPHABET INC."` |
| **未找到** | `lei: "00000000000000000000"` | `404 Not Found` — `code: "NotFound"` |
| **缺少参数** | 省略 `lei`、`registrationNumber` 和 `companyName` | `409 Conflict` — `code: "MissingParameter"` |

纯文本 Markdown 参考

### 端点

```
GET https://api.verifik.co/v2/world/lei
```

- 查询参数：`lei`、`companyName`、`registrationNumber`、`countryCode`
