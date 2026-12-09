# 西班牙企业核验

> 使用 Verifik 的 KYB API 核验西班牙企业。直接对接官方数据源，在数秒内完成企业数据核验。
> Canonical docs: https://docs.verifik.co/verifik-zh/business-validation/spain/

Verifik 的企业核验 API 可基于政府官方数据对西班牙企业进行身份核实。该接口旨在简化您的 KYB（了解您的企业）流程、防范欺诈，并轻松满足合规要求。

我们专为需要快速、安全且自动化确认企业、合作伙伴或供应商合法性的组织打造此集成。

## 此 API 验证哪些内容？

我们的 API 直接对接官方记录，验证以下内容：

-   **公司名称与企业标识**：支持西班牙企业标识（CIF/NIF）。
-   **企业信息**：返回公司名称及状态。
-   **企业匹配**：确认企业信息与企业标识相符。

通过验证这些信息，您可以确信对接的企业真实合法且依法登记，从而显著降低欺诈风险并保障合规。

## API 参考

### Endpoint

```
GET https://api.verifik.co/v2/es/company
```

使用 **`documentType`**（`CIF` 或 `NIF`）与 **`documentNumber`**（企业税号）查询西班牙法人，返回面向登记的核心字段，适用于 **KYB**、**供应商尽职调查**与**合规**。

### 请求头（Headers）

| 名称           | 取值                |
| -------------- | ------------------- |
| Content-Type   | `application/json`  |
| Authorization  | `Bearer <token>`    |

### 参数（Parameters）

| 名称              | 类型    | 必填 | 描述                              |
| ----------------- | ------- | ---- | --------------------------------- |
| `documentType`    | string  | 是   | 证件类型（`CIF` 或 `NIF`）。      |
| `documentNumber`  | string  | 是   | 企业标识。                        |

### 请求（Request）

#### Node.js

```javascript
import axios from "axios";

const { data } = await axios.get("https://api.verifik.co/v2/es/company", {
  params: { documentType: "CIF", documentNumber: "33011826" },
  headers: { Accept: "application/json", Authorization: `Bearer ${process.env.VERIFIK_TOKEN}` },
});
console.log(data);
```

#### PHP

```php
<?php
$ch = curl_init("https://api.verifik.co/v2/es/company");
curl_setopt($ch, CURLOPT_HTTPHEADER, [
    "Accept: application/json",
    "Authorization: Bearer " . getenv("VERIFIK_TOKEN")
]);
$query = http_build_query([
    "documentType" => "CIF",
    "documentNumber" => "33011826"
]);
curl_setopt($ch, CURLOPT_URL, "https://api.verifik.co/v2/es/company?".$query);
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
$response = curl_exec($ch);
curl_close($ch);
echo $response;
```

#### Python

```python
import os, requests

url = "https://api.verifik.co/v2/es/company"
headers = {"Accept": "application/json", "Authorization": f"Bearer {os.getenv('VERIFIK_TOKEN')}"}
params = {"documentType": "CIF", "documentNumber": "33011826"}
r = requests.get(url, headers=headers, params=params)
print(r.json())
```

#### Go

```go
package main

import (
    "fmt"
    "net/http"
)

func main() {
    url := "https://api.verifik.co/v2/es/company?documentType=CIF&documentNumber=33011826"
    req, _ := http.NewRequest("GET", url, nil)
    req.Header.Set("Accept", "application/json")
    req.Header.Set("Authorization", "Bearer "+getenv("VERIFIK_TOKEN"))
    resp, _ := http.DefaultClient.Do(req)
    defer resp.Body.Close()
    fmt.Println(resp.Status)
}
```

### 响应（Response）

#### 200

```json
{
    "data": {
        "address": "C/ MATEMATICO PEDRAYES, 23 33005, OVIEDO, ASTURIAS",
        "businessName": "SERESCO SA.",
        "cnae": "6209 Otros servicios relacionados con las tecnologías de la información y la informática",
        "constitutionDate": "",
        "documentNumber": "33011826",
        "documentType": "CIF",
        "legalForm": "SOCIEDAD ANONIMA",
        "phone": "985235364",
        "sic": "7379 Servicios relacionados con computación SC",
        "socialObject": ""
    },
    "signature": {
        "dateTime": "May 18, 2026 10:30 PM",
        "message": "Certified by Verifik.co"
    },
    "id": "BC529"
}
```

#### 400

```json
{
    "code": "MissingParameter",
    "message": "documentType must be one of: [NIF,CIF]"
}
```

#### 404

```json
{
    "code": "NotFound",
    "message": "Record not found."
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

### 备注

- 如需获取完整字段集，请联系支持团队。

---

## 常见使用场景

-   **B2B 客户开通**：在合作伙伴或供应商注册时即时核验企业身份。
-   **金融服务**：在开户或交易前对企业进行身份核验。
-   **合规与尽职调查**：将企业信息核验纳入 KYC/KYB 流程。
-   **电商与平台**：在企业入驻销售前核实其合法身份。

## 官方数据源与可靠性

我们直接对接西班牙政府官方数据源，确保您获得经过验证且最新的信息。
每次查询均严格遵循安全与监管标准。

## 主要优势

-   **自动化合规**：在不增加合作方摩擦的前提下简化 KYB 检查并防范欺诈。
-   **即时结果**：在数秒内完成核验，适用于实时企业开通。
-   **可信数据**：采用直接来源于官方记录的数据。
-   **轻松集成**：通过 REST API 或兼容 SDK 即可便捷接入。

## 合规与安全

我们高度重视您的数据安全。Verifik 采用高级加密（HTTPS / TLS 1.3）和严格的隐私管理标准以确保机密性。
我们的服务全天候 24/7 监控可用性，并提供基于角色的访问控制以保障团队访问安全。

## 关于 Verifik

Verifik 是覆盖拉丁美洲与欧洲的领先身份核验、合规与反欺诈平台。
我们的 API 自动化 KYC、KYB、AML 与生物识别验证流程，将企业与哥伦比亚、墨西哥、秘鲁、智利、乌拉圭、阿根廷、巴西、西班牙及更多地区的官方数据源相连。
