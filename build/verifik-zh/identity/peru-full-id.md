# 🇵🇪 秘鲁 — DNI（扩展信息）

> 使用 Verifik 的 KYC API 对秘鲁公民进行扩展身份核验，获取 DNI（国民身份证）的详细信息。直接对接官方数据源，在数秒内完成身份验证。
> Canonical docs: https://docs.verifik.co/verifik-zh/identity/peru-full-id/

Verifik 的身份核验 API 可使用秘鲁公民的 DNI（*Documento Nacional de Identidad*）号码进行扩展身份验证。该 API 旨在简化您的 KYC（了解您的客户）流程、防范欺诈，并轻松满足合规要求。

我们专为需要快速、安全且自动化获取扩展个人信息（包括姓名全称、婚姻状态、出生日期、地址明细（大区、省和区）及相关身份字段）的企业打造此集成。

**为安全访问该信息，必须传入 Authorization 头。**

## 此 API 验证哪些内容？

我们的 API 直接对接秘鲁官方记录，验证以下内容：

-   **姓名全称与 DNI 号码**：支持 *Documento Nacional de Identidad*（DNI）证件。
-   **身份匹配**：确认所提供姓名与 DNI 号码相符。
-   **扩展个人信息**：返回婚姻状态、出生日期、性别、地址、大区、省和区。
-   **姓名组成部分**：返回 `firstName`、`lastName`、`paternalLastName`、`maternalLastName` 和 `arrayName`。
-   **证件信息**：返回证件类型和号码。

部分字段始终出现在响应中，但当前返回字符串 `not_available`（不会被省略）：`photo`、`expeditionDate`、`expirationDate`、`ubigeoReniec` 和 `verificationDigit`。此端点当前不提供照片。

通过验证这些信息，您可以确信对接的人员真实存在并持有有效证件，从而显著降低身份冒用与欺诈风险。

### 端点

```
GET https://api.verifik.co/v3/pe/cedula/extra
```

返回秘鲁公民的 **RENIEC DNI 扩展数据**：姓名全称、婚姻状态、出生日期、地址（大区、省和区）及相关身份字段。请传入 `documentType=DNI` 和 8 位 `documentNumber`。

`photo`、`expeditionDate`、`expirationDate`、`ubigeoReniec` 和 `verificationDigit` 包含在响应结构中，但当前返回 `not_available`。

地址字段遵循大区、省、区的官方层级。`department` 是大区或地区（例如 `ANCASH` 或 `LA LIBERTAD`）。`province` 是省（例如 `HUAYLAS` 或 `TRUJILLO`）。`district` 是区（例如 `CARAZ`）。在此端点上，`homeDistrict` 与 `district` 相同。不返回 `area`。

### 请求头（Headers）

| 名称           | 取值                |
| -------------- | ------------------- |
| Content-Type   | `application/json`  |
| Authorization  | `Bearer <token>`    |

### 参数（Parameters）

| 名称 | 类型 | 必填 | 描述 | 示例 |
| ---- | ---- | ---- | ---- | ---- |
| `documentType` | string | **是** | 证件类型。允许值：`DNI`。 | `DNI` |
| `documentNumber` | string | **是** | 8 位 DNI 号码（不含空格）。 | `44868598` |

### 请求示例（Request）

#### JavaScript

```javascript
import axios from 'axios';

const options = {
  method: 'GET',
  url: 'https://api.verifik.co/v3/pe/cedula/extra',
  params: {
    documentType: 'DNI',
    documentNumber: '44868598'
  },
  headers: {
    'Accept': 'application/json',
    'Authorization': 'Bearer <您的_token>'
  }
};

try {
  const { data } = await axios.request(options);
  console.log(data);
} catch (error) {
  console.error(error);
}
```

#### Python

```python
import requests

url = "https://api.verifik.co/v3/pe/cedula/extra?documentType=DNI&documentNumber=44868598"

payload = {}
headers = {
  'Authorization': 'Bearer <token>'
}

response = requests.request("GET", url, headers=headers, data=payload)

print(response.text)
```

#### Ruby

```ruby
require "uri"
require "net/http"

url = URI("https://api.verifik.co/v3/pe/cedula/extra?documentType=DNI&documentNumber=44868598")

https = Net::HTTP.new(url.host, url.port)
https.use_ssl = true

request = Net::HTTP::Get.new(url)
request["Authorization"] = "Bearer <token>"

response = https.request(request)
puts response.read_body
```

#### cURL

```bash
curl --location --request GET 'https://api.verifik.co/v3/pe/cedula/extra?documentType=DNI&documentNumber=44868598' \
--header 'Authorization: Bearer <token>'
```

### 响应（Response）

#### 200

```json
{
  "data": {
    "address": "SAN MARTIN-SAN MARTIN-SHAPAJA",
    "arrayName": [
      "JORGE",
      "EDUARDO",
      "VARGAS",
      "RAMIREZ"
    ],
    "civilStatus": "SOLTERO",
    "dateOfBirth": "03-04-1986",
    "documentNumber": "44868598",
    "documentType": "DNI",
    "expeditionDate": "not_available",
    "expirationDate": "not_available",
    "firstName": "JORGE EDUARDO",
    "fullName": "JORGE EDUARDO VARGAS RAMIREZ",
    "lastName": "VARGAS RAMIREZ",
    "maternalLastName": "RAMIREZ",
    "paternalLastName": "VARGAS",
    "photo": "not_available",
    "sex": "M",
    "ubigeoReniec": "not_available",
    "verificationDigit": "not_available",
    "department": "SAN MARTIN",
    "province": "SAN MARTIN",
    "district": "SHAPAJA",
    "homeDistrict": "SHAPAJA"
  },
  "signature": {
    "dateTime": "October 5, 2026 7:00 PM",
    "message": "Certified by Verifik.co"
  },
  "id": "G2ZOZ"
}
```

#### 404

```json
{
    "code": "NotFound",
    "message": "Record not found."
}
```

#### 409 - 缺少参数

```json
{
  "code": "MissingParameter",
  "message": "missing documentType\n. missing documentNumber\n"
}
```

#### 409 - 无效的 documentType

```json
{
  "code": "MissingParameter",
  "message": "documentType must be one of: [DNI]"
}
```

### 响应字段

| 字段 | 典型值 | 说明 |
| ---- | ------ | ---- |
| `address`、`department`、`province`、`district`、`homeDistrict` | 已填充的字符串 | 官方层级：`department`（大区或地区，例如 `ANCASH`）、`province`（省，例如 `HUAYLAS`）、`district`（区，例如 `CARAZ`）。`homeDistrict` 与 `district` 相同。不返回 `area`。 |
| `arrayName`、`firstName`、`lastName`、`paternalLastName`、`maternalLastName`、`fullName` | 已填充的字符串 | 姓名组成部分。 |
| `civilStatus`、`dateOfBirth`、`sex` | 已填充的字符串 | 人口统计数据。 |
| `documentType`、`documentNumber` | 已填充的字符串 | DNI 标识符。 |
| `photo`、`expeditionDate`、`expirationDate`、`ubigeoReniec`、`verificationDigit` | `not_available` | 出现在响应中，但在当前产品层级未填充。 |

---

## 常见使用场景

-   **进阶 KYC 流程**：执行全面身份核验以加强合规与欺诈检测。
-   **金融服务**：为银行及金融服务申请验证详细身份信息。
-   **雇佣验证**：在招聘流程中确认完整的个人信息。
-   **合规与尽职调查**：满足秘鲁要求扩展身份数据的法规要求。
-   **欺诈检测**：使用扩展的人口统计与地址数据进行高级反欺诈。

## 官方数据源与可靠性

我们直接对接秘鲁政府的官方数据源（RENIEC），确保您获得经过验证且最新的信息。
每次查询均严格遵循安全与监管标准。

## 主要优势

-   **自动化合规**：在不增加用户摩擦的前提下简化 KYC 检查并防范欺诈。
-   **扩展数据访问**：获取包含地址、婚姻状态及人口学信息在内的完整身份数据。
-   **即时结果**：在数秒内完成核验，适用于实时身份验证。
-   **可信数据**：采用直接来源于 RENIEC 官方记录的数据。
-   **轻松集成**：通过 REST API 或兼容 SDK 即可便捷接入。

## 合规与安全

我们高度重视您的数据安全。Verifik 采用高级加密（HTTPS / TLS 1.3）和严格的隐私管理标准以确保机密性。
我们的服务全天候 24/7 监控可用性，并提供基于角色的访问控制以保障团队访问安全。

## 关于 Verifik

Verifik 是拉丁美洲领先的身份核验、合规与反欺诈平台。
我们的 API 自动化 KYC、KYB、AML 与生物识别验证流程，将企业与哥伦比亚、墨西哥、秘鲁、智利、乌拉圭、阿根廷、巴西及更多地区的官方数据源相连。
