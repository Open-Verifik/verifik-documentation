# 美国 — 驾驶证条形码交叉核验

> 将解码后的 AAMVA PDF417 条码数据与证件正面 OCR 或用户申报的身份属性交叉核对，以验证美国驾照的真实性。
> Canonical docs: https://docs.verifik.co/verifik-zh/identity-validation/united-states/driver-license-cross-check/

### Endpoint

**POST** `https://api.verifik.co/v2/usa/driver-license/cross-check`

将用户提供或正面 OCR 获取的身份字段与背面 AAMVA 条码的加密结构化载荷进行交叉核验。

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `licenseNumber` | `string` | Yes | — | 证件正面印刷的驾照号码或证件号码（例如 D1234567）。 |
| `firstName` | `string` | Yes | — | 持证人的名字（例如 JOHN）。 |
| `lastName` | `string` | Yes | — | 持证人的姓氏（例如 DOE）。 |
| `backImage` | `string` | Conditional | — | 背面条码的 Base64 编码图像或公开 HTTPS URL。省略 rawBarcode 时必填。 Example: `https://cdn.example.com/id-back-california.jpg`. |
| `rawBarcode` | `string` | Conditional | — | 原始 ANSI/AAMVA PDF417 条码文本载荷。省略 backImage 时必填。 |
| `dateOfBirth` | `string` | No | — | YYYY-MM-DD 格式的出生日期（例如 1990-01-15）。 |
| `state` | `string` | No | — | 预期的美国州两位缩写（例如 CA）。 |

### Example Request Body

```json
{
  "licenseNumber": "D1234567",
  "firstName": "JOHN",
  "lastName": "DOE",
  "dateOfBirth": "1990-01-15",
  "state": "CA",
  "backImage": "https://cdn.example.com/id-back-california.jpg"
}
```

### Sample Responses

#### 200 (Verified Match / Confirmed)

```json
{
  "data": {
    "verdict": "confirmed",
    "isAuthentic": true,
    "matchScore": 1,
    "fieldScores": {
      "licenseNumber": 1,
      "firstName": 1,
      "lastName": 1,
      "dateOfBirth": 1,
      "state": 1
    },
    "discrepancies": [],
    "barcodeData": {
      "iin": "636014",
      "issuerName": "California",
      "licenseNumber": "D1234567",
      "firstName": "JOHN",
      "lastName": "DOE",
      "dateOfBirth": "1990-01-15",
      "expirationDate": "2028-01-15",
      "isExpired": false,
      "isRealIdCompliant": true
    }
  },
  "signature": {
    "dateTime": "October 31, 2026 12:00 AM",
    "message": "Certified by Verifik.co"
  }
}
```

#### 200 (Discrepancy / Tampering Suspected)

```json
{
  "data": {
    "verdict": "discrepancy",
    "isAuthentic": false,
    "matchScore": 0.65,
    "fieldScores": {
      "licenseNumber": 1,
      "firstName": 0.3,
      "lastName": 1,
      "dateOfBirth": 0,
      "state": 1
    },
    "discrepancies": [
      {
        "field": "dateOfBirth",
        "expected": "1990-01-15",
        "barcodeValue": "1985-06-20",
        "message": "Date of birth in barcode does not match input value."
      },
      {
        "field": "firstName",
        "expected": "JOHN",
        "barcodeValue": "JONATHAN",
        "message": "First name variation exceeds similarity threshold."
      }
    ],
    "barcodeData": {
      "iin": "636014",
      "issuerName": "California",
      "licenseNumber": "D1234567",
      "firstName": "JONATHAN",
      "lastName": "DOE",
      "dateOfBirth": "1985-06-20",
      "expirationDate": "2028-01-15",
      "isExpired": false,
      "isRealIdCompliant": true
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
  "message": "licenseNumber, firstName, lastName, and either backImage or rawBarcode are required."
}
```

#### 500 (Internal Server Error)

```json
{
  "code": "InternalServerError",
  "message": "An error occurred while cross-referencing document fields. Please retry."
}
```

**美国驾照交叉核对 API** 将证件正面的数据与背面编码的 AAMVA PDF417 二维条码进行数学关联比对，以打击实体证件欺诈和合成身份伪造。

在身份欺诈中，不法分子常常篡改正面的文字或照片，却不改动背面条码，或伪造不匹配的条码。本服务对驾照号码、全名、出生日期、签发辖区和到期日期逐个子字段进行比对，生成确定性的字段匹配分数、不一致警报以及总体真实性判定。

---

## API 参考

### 说明

- **欺诈与篡改防御：** 攻击者常用图像编辑软件篡改证件正面信息（如姓名，或为绕过年龄限制而修改出生年份），却不会重新编码背面复杂的二维条码。交叉核对可 100% 识别这类仅改动正面的篡改。
- **判定分类：** 当所有关键字段都达到高置信度阈值时，`verdict` 属性为 `"confirmed"`；当一个或多个关键字段不一致时为 `"discrepancy"`；如果背面条码载荷格式错误或无法读取，则为 `"invalid_barcode"`。
- **确定性字段评分：** `fieldScores` 为每个比对的标识符提供细粒度的置信度值，范围从 `0.0`（完全不匹配）到 `1.0`（规范化后完全匹配）。

---

## 沙盒测试

在沙盒模式下使用以下测试参数，可模拟每种响应场景，且不消耗生产额度：

| 场景 | 需传入的参数 | 预期的 HTTP 状态与结果 |
| :--- | :--- | :--- |
| **确认真实匹配** | `licenseNumber: "D1234567"`, `firstName: "JOHN"`, `lastName: "DOE"`, `dateOfBirth: "1990-01-15"`, `state: "CA"` | `200 OK` — `verdict: "confirmed"`, `isAuthentic: true`, `matchScore: 1`, `discrepancies: []` |
| **篡改 / 伪造导致不匹配** | `licenseNumber: "TAMPERED999"`, `firstName: "JOHN"`, `lastName: "DOE"`, `state: "CA"` | `200 OK` — `verdict: "mismatch"`, `isAuthentic: false`, `discrepancies: ["licenseNumber"]` |
| **条形码无法读取** | `licenseNumber: "UNREADABLE"` | `404 Not Found` — `code: "NotFound"`, `message: "unreadable_barcode"` |
| **缺少参数** | 省略必填的正面/条码字段 | `409 Conflict` — `code: "MissingParameter"` |

纯文本 Markdown 参考

### 端点

```
POST https://api.verifik.co/v2/usa/driver-license/cross-check
```

- 请求体参数：`licenseNumber`、`firstName`、`lastName`、`backImage`、`rawBarcode`、`dateOfBirth`、`state`
