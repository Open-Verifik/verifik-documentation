# 欧盟 — VIES 增值税号验证

> 通过欧洲官方增值税信息交换系统（VIES）实时验证欧盟增值税识别号。
> Canonical docs: https://docs.verifik.co/verifik-zh/business-validation/european-union-vies-vat/

### Endpoint

**GET** `https://api.verifik.co/v2/eu/vat`

查询欧洲税务机关官方登记，确认欧盟增值税识别号的有效性和当前登记状态。

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `countryCode` | `string` | Yes | — | 成员国的两位 ISO 国家代码（例如 IE、FR、ES、DE、IT、NL、XI）。 |
| `vatNumber` | `string` | Yes | — | 不含国家代码前缀的增值税识别号（例如 6388047V）。 |

### Example Query

```json
{
  "countryCode": "IE",
  "vatNumber": "6388047V"
}
```

### Sample Responses

#### 200 (Active VAT Number)

```json
{
  "data": {
    "valid": true,
    "countryCode": "IE",
    "vatNumber": "6388047V",
    "fullVatNumber": "IE6388047V",
    "businessName": "GOOGLE IRELAND LIMITED",
    "address": "3RD FLOOR, GORDON HOUSE, BARROW STREET, DUBLIN 4",
    "status": "ACTIVE"
  },
  "signature": {
    "dateTime": "October 31, 2026 12:00 AM",
    "message": "Certified by Verifik.co"
  }
}
```

#### 200 (Invalid / Inactive VAT Number)

```json
{
  "data": {
    "valid": false,
    "countryCode": "IE",
    "vatNumber": "0000000X",
    "fullVatNumber": "IE0000000X",
    "businessName": null,
    "address": null,
    "status": "INACTIVE"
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
  "code": "InvalidParameter",
  "message": "countryCode must be a valid 2-letter ISO EU country code (e.g., IE, FR, ES, DE, IT)."
}
```

#### 500 (Internal Server Error)

```json
{
  "code": "InternalServerError",
  "message": "The official European authority service is temporarily unavailable. Please retry shortly."
}
```

**欧盟 VIES 增值税验证 API** 可实时核验在欧盟全部 27 个成员国以及北爱尔兰（`XI`）注册企业的增值税（VAT）识别号。

此接口通过查询欧洲官方增值税信息交换系统，确认增值税号是否合法有效、核实已注册的商号，并获取标准化的公司地址，以支持欧盟内部 B2B 开票、Know Your Business（KYB）合规以及税务欺诈防范。

---

## API 参考

### 说明

- **欧盟内部免税：** 要对欧盟成员国之间的跨境交易适用 0% 增值税反向征收，必须通过欧洲官方机构验证增值税登记。
- **国家前缀处理：** `countryCode` 请使用 ISO 代码（例如 `IE`），`vatNumber` 请勿包含国家前缀（例如 `6388047V`）。API 会自动构建 `fullVatNumber`。
- **北爱尔兰议定书：** 在欧盟单一市场框架下进行货物贸易的北爱尔兰企业使用特殊地区代码 `XI`。
- **国家数据保护：** 在某些成员国（如德国或西班牙），除非已登记特定的双边同意，否则主管机关可能不会公开企业名称和地址。

---

## 沙盒测试

在沙盒模式下使用以下测试参数，可模拟每种响应场景，且不消耗生产额度：

| 场景 | 需传入的参数 | 预期的 HTTP 状态与结果 |
| :--- | :--- | :--- |
| **有效的欧盟增值税号（爱尔兰）** | `countryCode: "IE"`, `vatNumber: "6388047V"` | `200 OK` — `valid: true`, `businessName: "GOOGLE IRELAND LIMITED"`, `fullVatNumber: "IE6388047V"` |
| **有效的欧盟增值税号（法国）** | `countryCode: "FR"`, `vatNumber: "81775670417"` | `200 OK` — `valid: true`, `businessName: "SE LVMH MOET HENNESSY LOUIS VUITTON"`, `fullVatNumber: "FR81775670417"` |
| **未找到 / 增值税号无效** | `countryCode: "IE"`, `vatNumber: "999999999"` | `404 Not Found` — `code: "NotFound"`，未找到增值税记录 |
| **参数缺失 / 无效** | 省略 `countryCode` 或 `vatNumber` | `409 Conflict` — `code: "MissingParameter"` |

纯文本 Markdown 参考

### 端点

```
GET https://api.verifik.co/v2/eu/vat
```

- 查询参数：`countryCode`、`vatNumber`
