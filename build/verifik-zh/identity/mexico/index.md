# 墨西哥身份核验

> 使用 Verifik 的 KYC API 通过 CURP 核验墨西哥个人身份。直接对接官方数据源，在数秒内完成个人数据核验。
> Canonical docs: https://docs.verifik.co/verifik-zh/identity/mexico/

Verifik 的身份核验 API 可使用人口唯一登记编码（CURP）对墨西哥公民进行身份核实。该接口旨在简化您的 KYC（了解您的客户）流程、防范欺诈，并轻松满足合规要求。

我们专为需要快速、安全且自动化确认用户、员工或客户真实身份的企业打造此集成。

## 此 API 验证哪些内容？

我们的 API 直接对接官方记录，验证以下内容：

-   **姓名全称与 CURP**：支持 *Clave Única de Registro de Población*（CURP）。
-   **个人详情**：返回出生日期、性别与国籍。
-   **身份匹配**：确认所提供姓名与 CURP 编码相符。

通过验证这些信息，您可以确信对接的人员真实存在并持有有效证件，从而显著降低身份冒用与欺诈风险。

## API 参考

### Endpoint

```
https://api.verifik.co/v2/mx/curp
```

该接口基于官方记录核验墨西哥公民的 **CURP**（*Clave Única de Registro de Población*）。请通过 GET 请求传入 `documentType` 与 `documentNumber`；当 CURP 被识别时，成功响应将确认身份记录并返回经过校验的姓名与传记字段。

### 请求头（Headers）

| 名称 | 取值 |
| --- | --- |
| Accept | `application/json` |
| Authorization | `Bearer <token>` |

### 参数（Parameters）

| 名称 | 类型 | 必填 | 描述 |
| --- | --- | --- | --- |
| `documentType` | string | 是 | 允许取值：`CURP`。 |
| `documentNumber` | string | 是 | 待核验的 CURP 数值。 |

### 请求（Request）

#### Node.js

```javascript
import axios from "axios";

const { data } = await axios.get("https://api.verifik.co/v2/mx/curp", {
  params: { documentNumber: "ABCD890513ABCDEF09", documentType: "CURP" },
  headers: { Accept: "application/json", Authorization: `Bearer ${process.env.VERIFIK_TOKEN}` },
});
console.log(data);
```

#### Python

```python
import os, requests

url = "https://api.verifik.co/v2/mx/curp"
headers = {"Accept": "application/json", "Authorization": f"Bearer {os.getenv('VERIFIK_TOKEN')}"}
params = {"documentNumber": "ABCD890513ABCDEF09", "documentType": "CURP"}
r = requests.get(url, headers=headers, params=params)
print(r.json())
```

### CURP 格式 {#curp-format}

CURP 为 18 个字符。Verifik 在查询登记机关之前会检查结构和 RENAPO 校验位。

| 位置 | 含义 |
| --- | --- |
| 1–4 | 取自姓名的字母 |
| 5–10 | 出生日期，格式为 `YYMMDD` |
| 11 | 性别：`H` 或 `M` |
| 12–13 | 出生州（在墨西哥境外出生为 `NE`） |
| 14–16 | 姓名中的内部辅音 |
| 17 | 世纪同音字：1931–1999 年出生为 `0–9`，2000–2030 年出生为 `A–J` |
| 18 | 校验位 |

校验位由前 17 个字符和 RENAPO 字典 `0123456789ABCDEFGHIJKLMNÑOPQRSTUVWXYZ` 计算。每个字符的字典值依次乘以 `18` 到 `2`，校验位为 `(10 - (合计 % 10)) % 10`。

长度、字符结构、日期、性别、州代码、世纪同音字或校验位任一不符合时，返回 HTTP 409。校验位的说明中包含期望字符。`documentation` 始终指向英文页面：

```json
{
  "code": "InvalidCurp",
  "message": "CURP check digit is invalid. The last character should be 0.",
  "documentation": "https://docs.verifik.co/identity/mexico#curp-format"
}
```

### 响应（Response）

#### 200

```json
{
  "data": {
    "documentType": "CURP",
    "documentNumber": "ABCD890513ABCDEF09",
    "firstName": "Juan",
    "lastName": "Pérez",
    "fullName": "Juan Pérez",
    "dateOfBirth": "1989-05-13",
    "nationality": "Mexican"
  },
  "signature": {"message": "Certified by Verifik.co", "dateTime": "January 16, 2024 3:44 PM"},
  "id": "MX001"
}
```

#### 409

```json
{
  "code": "InvalidCurp",
  "message": "CURP check digit is invalid. The last character should be 0.",
  "documentation": "https://docs.verifik.co/identity/mexico#curp-format"
}
```

### 备注

-   `documentNumber` 必须符合 [CURP 格式](#curp-format)。结构或校验位不正确时返回 409 `InvalidCurp`，不会查询登记机关。

---

## 常见使用场景

-   **金融科技与银行**：在开户或贷款申请过程中即时核验身份。
-   **电商与配送**：在用户与配送员入驻您的平台前完成身份核验。
-   **人力资源与招聘**：将候选人证件核验纳入招聘流程。
-   **保险与医疗**：在出单或提供医疗福利前确认身份。

## 官方数据源与可靠性

我们直接对接墨西哥政府官方数据源（RENAPO），确保您获得经过验证且最新的信息。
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
我们的 API 自动化 KYC、KYB、AML 与生物识别验证流程，将企业与哥伦比亚、墨西哥、秘鲁、智利、乌拉圭、阿根廷及更多地区的官方数据源相连。
