# 西班牙身份核验

> 使用 Verifik 的 KYC API 核验西班牙个人身份。直接对接官方数据源，在数秒内完成个人数据核验。
> Canonical docs: https://docs.verifik.co/verifik-zh/identity/spain-citizen/

Verifik 的身份核验 API 可基于政府官方数据对西班牙公民与居民进行身份核实。该接口旨在简化您的 KYC（了解您的客户）流程、防范欺诈，并轻松满足合规要求。

我们专为需要快速、安全且自动化确认用户、员工或客户真实身份的企业打造此集成。

## 此 API 验证哪些内容？

我们的 API 直接对接官方记录，验证以下内容：

-   **姓名全称与证件号码**：支持 *Documento Nacional de Identidad*（DNI）与 *Número de Identidad de Extranjero*（NIE）。
-   **身份匹配**：确认所提供姓名与证件号码相符。
-   **到期日期核验**：核验证件到期日期。

通过验证这些信息，您可以确信对接的人员真实存在并持有有效证件，从而显著降低身份冒用与欺诈风险。

## API 参考

### Endpoint

```
GET https://api.verifik.co/v2/es/cedula
```

在官方来源核验西班牙自然人身份：需提供 **`documentType`**（`DNIES` 或 `NIE`）、无空格的 **`documentNumber`**，以及用于 `DNIES` 和不以 `X`、`Y`、`Z` 开头的 `NIE`（如 `M` 开头 NIE）的有效日期 **`expirationDate`**（`DD/MM/YYYY`）。以 `X`、`Y` 或 `Z` 开头的 `NIE` 必须提供 **`supportNumber`**（欧盟登记证明为 `C` + 8 位数字，TIE 为 `E` + 8 位数字）。适用于 **KYC**、**反欺诈**与**受监管入驻**。

### 请求头（Headers）

| 名称           | 取值                |
| -------------- | ------------------- |
| Content-Type   | `application/json`  |
| Authorization  | `Bearer <token>`    |

### 参数（Parameters）

| 名称              | 类型    | 必填 | 描述                                          |
| ----------------- | ------- | ---- | --------------------------------------------- |
| `documentType`    | string  | 是   | 证件类型。允许取值：`DNIES`、`NIE`。           |
| `documentNumber`  | string  | 是   | 证件号码，不含空格。                            |
| `expirationDate`  | string  | 条件必填 | 有效日期，格式为 `DD/MM/YYYY`。`DNIES` 以及不以 `X`、`Y`、`Z` 开头的 `NIE`（如 `M` 开头 NIE）必填。以 `X`、`Y`、`Z` 开头的 `NIE` 不能仅凭此日期验证。 |
| `supportNumber`   | string  | 条件必填 | 以 `X`、`Y`、`Z` 开头的 `NIE` 必填。支持格式：`C` + 8 位数字（欧盟登记证明）或 `E` + 8 位数字（居留卡 TIE）。`C` 或 `E` 后有 1–7 位数字时会在字母后补零，空格与连字符会被忽略。 |

### 请求（Request）

#### Node.js

```javascript
import axios from "axios";

// DNIES 或不以 X/Y/Z 开头的 NIE（需提供 expirationDate）
const { data } = await axios.get("https://api.verifik.co/v2/es/cedula", {
  params: { documentType: "DNIES", documentNumber: "123456789", expirationDate: "17/07/2024" },
  headers: { "Content-Type": "application/json", Authorization: `Bearer ${process.env.VERIFIK_TOKEN}` },
});
console.log(data);

// 以 X/Y/Z 开头的 NIE（需提供 supportNumber：C + 8 位数字 或 E + 8 位数字）
// params: { documentType: "NIE", documentNumber: "X1234567L", supportNumber: "E25758657" }
```

#### Python

```python
import os, requests

url = "https://api.verifik.co/v2/es/cedula"
headers = {"Content-Type": "application/json", "Authorization": f"Bearer {os.getenv('VERIFIK_TOKEN')}"}
# DNIES 或不以 X/Y/Z 开头的 NIE（需提供 expirationDate）
params = {"documentType": "DNIES", "documentNumber": "123456789", "expirationDate": "17/07/2024"}
r = requests.get(url, headers=headers, params=params)
print(r.json())

# 以 X/Y/Z 开头的 NIE（需提供 supportNumber：C + 8 位数字 或 E + 8 位数字）
# params = {"documentType": "NIE", "documentNumber": "X1234567L", "supportNumber": "E25758657"}
```

### 响应（Response）

#### 200

```json
{
  "data": {
    "documentType": "DNIES",
    "documentNumber": "123456789",
    "fullName": "Juan Pérez",
    "names": ["Juan", "Pérez"]
  },
  "signature": {"message": "Certified by Verifik.co", "dateTime": "January 16, 2024 3:44 PM"},
  "id": "ES001"
}
```

#### 401

```json
{
  "message": "Authentication required",
  "code": "UNAUTHORIZED"
}
```

#### 403

```json
{
  "message": "Access forbidden",
  "code": "FORBIDDEN"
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
  "message": "supportNumber is required for NIE numbers starting with X, Y or Z. Use C followed by 8 digits for the EU registration certificate, or E followed by 8 digits for the TIE. expirationDate is not accepted as proof for this NIE type."
}
```

```json
{
  "code": "InvalidParameter",
  "message": "supportNumber must be C or E followed by 8 digits (C + 8 digits for the EU registration certificate, E + 8 digits for the TIE)."
}
```

```json
{
  "code": "MissingParameter",
  "message": "expirationDate is required for DNIES"
}
```

```json
{
  "code": "MissingParameter",
  "message": "missing documentType\n"
}
```

```json
{
  "code": "MissingParameter",
  "message": "missing documentNumber\n"
}
```

```json
{
  "code": "MissingParameter",
  "message": "documentType must be one of: [DNIES, NIE]"
}
```

### 备注

- `expirationDate` 必须遵循 `DD/MM/YYYY` 格式，且为 `DNIES` 与不以 `X`、`Y`、`Z` 开头的 `NIE`（如 `M` 开头 NIE）的必填项。
- 以 `X`、`Y` 或 `Z` 开头的 `NIE` 必须提供 `supportNumber`（欧盟登记证明为 `C` + 8 位数字，TIE 为 `E` + 8 位数字）。缺少或格式无效时将返回不计费的 `409`。

---

## 常见使用场景

-   **金融科技与银行**：在开户或贷款申请过程中即时核验身份。
-   **电商与配送**：在用户与配送员入驻您的平台前完成身份核验。
-   **人力资源与招聘**：将候选人证件核验纳入招聘流程。
-   **保险与医疗**：在出单或提供医疗福利前确认身份。

## 官方数据源与可靠性

我们直接对接西班牙政府官方数据源，确保您获得经过验证且最新的信息。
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

Verifik 是覆盖拉丁美洲与欧洲的领先身份核验、合规与反欺诈平台。
我们的 API 自动化 KYC、KYB、AML 与生物识别验证流程，将企业与哥伦比亚、墨西哥、秘鲁、智利、乌拉圭、阿根廷、巴西、西班牙及更多地区的官方数据源相连。
