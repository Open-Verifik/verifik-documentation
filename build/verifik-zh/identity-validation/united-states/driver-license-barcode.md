# 美国 — 驾驶证条形码（AAMVA PDF417）

> 通过原始条码字符串或证件背面图像，解析并验证符合 AAMVA 标准的美国驾照 PDF417 条码。
> Canonical docs: https://docs.verifik.co/verifik-zh/identity-validation/united-states/driver-license-barcode/

### Endpoint

**POST** `https://api.verifik.co/v2/usa/driver-license/barcode`

从美国驾照背面条码的载荷或图像中解析并提取结构化身份数据。

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `rawBarcode` | `string` | Conditional | — | 通过硬件二维条码扫描器或客户端 SDK 获取的原始 ANSI/AAMVA PDF417 文本字符串。省略 backImage 时必填。 |
| `backImage` | `string` | Conditional | — | 驾照背面的 Base64 编码图像字符串或公开 HTTPS URL。省略 rawBarcode 时必填。 Example: `https://cdn.example.com/id-back-california.jpg`. |
| `licenseNumber` | `string` | No | — | 预期的驾照号码，用于在解析时确认是否匹配。 |
| `state` | `string` | No | — | 预期的美国州两位邮政缩写（例如 CA、FL、NY、TX）。 |

### Example Request Body

```json
{
  "backImage": "https://cdn.example.com/id-back-california.jpg",
  "state": "CA"
}
```

### Sample Responses

#### 200 (Barcode Decoded Successfully)

```json
{
  "data": {
    "iin": "636014",
    "issuerName": "California",
    "state": "CA",
    "licenseNumber": "D1234567",
    "firstName": "JOHN",
    "middleName": "QUINCY",
    "lastName": "PUBLIC",
    "dateOfBirth": "1990-01-15",
    "age": 36,
    "expirationDate": "2028-01-15",
    "issueDate": "2023-01-15",
    "isExpired": false,
    "isRealIdCompliant": true,
    "address": {
      "street": "123 EL CAMINO REAL",
      "city": "SACRAMENTO",
      "state": "CA",
      "postalCode": "95814"
    },
    "licenseClass": "C",
    "endorsements": "NONE",
    "restrictions": "NONE",
    "sex": "M",
    "height": "5-10",
    "eyeColor": "BRO",
    "rawAamva": {
      "DCA": "C",
      "DCB": "NONE",
      "DCD": "NONE",
      "DBA": "20280115",
      "DCS": "PUBLIC",
      "DAC": "JOHN",
      "DAD": "QUINCY",
      "DBD": "20230115",
      "DBB": "19900115",
      "DBC": "1",
      "DAY": "BRO",
      "DAU": "070 in",
      "DAG": "123 EL CAMINO REAL",
      "DAI": "SACRAMENTO",
      "DAJ": "CA",
      "DAK": "958140000",
      "DAQ": "D1234567"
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
  "message": "Either rawBarcode or backImage must be provided."
}
```

#### 422 (Unprocessable Entity)

```json
{
  "code": "UnreadableBarcode",
  "message": "Could not detect or decode a valid AAMVA PDF417 barcode from the provided image. Please ensure sufficient lighting and focus."
}
```

#### 500 (Internal Server Error)

```json
{
  "code": "InternalServerError",
  "message": "An error occurred while processing the barcode data. Please retry."
}
```

**美国驾照条码 API** 可解码、标准化并验证美国全部 50 个州、哥伦比亚特区及美国属地签发的驾照和身份证背面的 PDF417 二维条码。

该 API 遵循 American Association of Motor Vehicle Administrators（**AAMVA**）的 Card Design Standard（CDS）设计，可从扫描器原始输出或相机拍摄的图像中提取人口信息、证件标识符、到期日期、REAL ID 合规标识以及机读数据子文件。

---

## API 参考

### 说明

- **AAMVA 签发机构识别号（IIN）：** 根据官方机动车管理标准，6 位数字前缀标识签发辖区（例如 `636014` 表示加利福尼亚州，`636010` 表示佛罗里达州，`636001` 表示纽约州）。
- **REAL ID 核验：** 标记为 `isRealIdCompliant: true` 的证件符合 REAL ID Act 关于国内航班登机和进入联邦建筑的联邦法定标准。
- **年龄与到期计算：** 该接口根据解码出的出生日期自动计算持证人年龄，并依据当前 UTC 日期实时计算 `isExpired` 布尔状态。

---

## 沙盒测试

在沙盒模式下使用以下测试参数，可模拟每种响应场景，且不消耗生产额度：

| 场景 | 需传入的参数 | 预期的 HTTP 状态与结果 |
| :--- | :--- | :--- |
| **有效的加利福尼亚州 REAL ID 条形码** | `licenseNumber: "D1234567"`、`state: "CA"`（或示例 `rawBarcode`） | `200 OK` — `verdict: "decoded"`, `firstName: "JOHN"`, `lastName: "DOE"`, `iin: "636014"`, `issuerName: "California"`, `isRealIdCompliant: true` |
| **条码无法读取 / 无效** | `licenseNumber: "UNREADABLE"` or `rawBarcode: "INVALID"` | `404 Not Found` — `code: "NotFound"`, `message: "unreadable_barcode"` |
| **缺少参数** | 省略 `rawBarcode`、`backImage` 和 `licenseNumber` | `409 Conflict` — `code: "MissingParameter"` |

纯文本 Markdown 参考

### 端点

```
POST https://api.verifik.co/v2/usa/driver-license/barcode
```

- 请求体参数：`rawBarcode`、`backImage`、`licenseNumber`、`state`
