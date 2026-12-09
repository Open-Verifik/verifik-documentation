# 厄瓜多尔企业核验

> 使用 Verifik 的 KYB API 核验厄瓜多尔企业。直接对接官方数据源，在数秒内完成企业数据核验。
> Canonical docs: https://docs.verifik.co/verifik-zh/business-validation/ecuador/

Verifik 的企业核验 API 可基于政府官方数据对厄瓜多尔企业进行身份核实。该接口旨在简化您的 KYB（了解您的企业）流程、防范欺诈，并满足合规要求。

我们专为需要快速、安全且自动化确认企业、合作伙伴或供应商合法性的组织打造此集成。

## 此 API 验证哪些内容？

我们的 API 直接对接官方记录，验证以下内容：

-   **商号与 RUCEC**：支持 *Registro Único de Contribuyentes del Ecuador*（RUCEC）。
-   **企业信息**：返回商号、状态、纳税人类型、税制、主要经济活动、会计与预扣标志、纳税人日期及法定代表人。
-   **企业匹配**：确认企业信息与 RUCEC 号码相符。

通过验证这些信息，您可以降低欺诈风险并支持合规工作流。

## API 参考

### Endpoint

```
GET https://api.verifik.co/v3/ec/company
```

使用 **`documentType`** `RUCEC` 与 **`documentNumber`**（13 位数字，无分隔符）查询厄瓜多尔企业。返回面向登记的字段——包括经济活动、税制与法定代表人——以支持 **KYB**、**供应商筛查** 与 **合规**。

### 请求头（Headers）

| 名称           | 取值                |
| -------------- | ------------------- |
| Content-Type   | `application/json`  |
| Authorization  | `Bearer <token>`    |

### 参数（Parameters）

| 名称              | 类型   | 必填 | 描述                                         | 示例            |
| ----------------- | ------ | ---- | -------------------------------------------- | --------------- |
| `documentType`    | string | 是   | 证件类型。允许取值：`RUCEC`。                | `RUCEC`         |
| `documentNumber`  | string | 是   | 13 位 RUCEC，不含空格或句点。                | `1793197955001` |

### 请求（Request）

#### Node.js

```javascript
import axios from "axios";

const { data } = await axios.get("https://api.verifik.co/v3/ec/company", {
  params: { documentType: "RUCEC", documentNumber: "1793197955001" },
  headers: { Accept: "application/json", Authorization: `Bearer ${process.env.VERIFIK_TOKEN}` },
});
console.log(data);
```

#### PHP

```php
<?php
$ch = curl_init("https://api.verifik.co/v3/ec/company");
curl_setopt($ch, CURLOPT_HTTPHEADER, [
    "Accept: application/json",
    "Authorization: Bearer " . getenv("VERIFIK_TOKEN")
]);
$query = http_build_query([
    "documentType" => "RUCEC",
    "documentNumber" => "1793197955001"
]);
curl_setopt($ch, CURLOPT_URL, "https://api.verifik.co/v3/ec/company?".$query);
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
$response = curl_exec($ch);
curl_close($ch);
echo $response;
```

#### Python

```python
import os, requests

url = "https://api.verifik.co/v3/ec/company"
headers = {"Accept": "application/json", "Authorization": f"Bearer {os.getenv('VERIFIK_TOKEN')}"}
params = {"documentType": "RUCEC", "documentNumber": "1793197955001"}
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
    url := "https://api.verifik.co/v3/ec/company?documentType=RUCEC&documentNumber=1793197955001"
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
    "accountingRequired": "SI",
    "businessName": "PANADERÍA Y PASTELERIA 227 S.A.S.",
    "cancellationSuspensionReason": null,
    "category": null,
    "contributorDates": {
      "startOfActivities": "2022-07-19 00:00:00.0",
      "cessation": "",
      "restartOfActivities": "",
      "lastUpdate": "2023-08-09 08:34:14.0"
    },
    "documentNumber": "1793197955001",
    "documentType": "RUCEC",
    "ghostTaxpayer": "NO",
    "legalRepresentatives": [
      {
        "identification": "1708262132",
        "name": "LIZARZABURU CASTILLO PABLO ANDRES"
      }
    ],
    "mainEconomicActivity": "ACTIVIDADES DE PREPARACIÓN Y SERVICIO DE BEBIDAS PARA SU CONSUMO INMEDIATO EN: CAFÉS, TIENDAS DE JUGOS DE FRUTA, VENDEDORES AMBULANTES DE BEBIDAS, ETCÉTERA.",
    "nonexistentTransactions": "NO",
    "regime": "GENERAL",
    "ruc": "1793197955001",
    "specialTaxpayer": "NO",
    "status": "ACTIVO",
    "taxpayerType": "SOCIEDAD",
    "withholdingAgent": "SI"
  },
  "signature": {
    "dateTime": "July 17, 2026 6:15 PM",
    "message": "Certified by Verifik.co"
  },
  "id": "CMPY1"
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
  "message": "documentType must be one of: [RUCEC]"
}
```

```json
{
  "code": "MissingParameter",
  "message": "missing documentNumber\n"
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

### Notes

- `documentNumber` 必须恰好为 13 位数字，且不含分隔符。
- 沙箱演示 RUC：`1790008959001`（ACERO COMERCIAL ECUATORIANO S.A.）。
- 线上示例：`1793197955001`、`1191795453001`。
- 旧版 `GET /v2/ec/company` 仍可用，但响应结构更精简。

---

## 常见使用场景

-   **B2B 入驻**：在合作伙伴或供应商注册时即时核验企业。
-   **金融服务**：在开户或处理交易前对企业进行身份核实。
-   **合规与尽职调查**：在 KYC/KYB 工作流中验证企业信息。
-   **电商与市场平台**：在允许企业上架销售前确认其合法性。

## 官方来源与可靠性

我们直接对接厄瓜多尔政府官方来源，确保您获得经核实且最新的信息。
每笔查询均严格遵循安全与监管标准处理。

## 核心优势

-   **自动化合规**：简化 KYB 检查以防范欺诈，同时避免给业务伙伴增加摩擦。
-   **即时结果**：数秒内完成核验，适合实时企业入驻。
-   **可信数据**：依赖直接来自官方记录的数据。
-   **易于集成**：通过 REST API 轻松连接，或使用兼容 SDK。

## 合规与安全

我们优先保障您的数据安全。Verifik 采用高级加密（HTTPS/TLS 1.3）与严格的隐私管理标准以确保机密性。
服务全天候监控可用性，并提供基于角色的访问控制，保障团队访问安全。

## 关于 Verifik

Verifik 是拉丁美洲领先的身份核验、合规与反欺诈平台。
我们的 API 自动化 KYC、KYB、AML 与生物特征验证流程，将企业与哥伦比亚、墨西哥、秘鲁、智利、厄瓜多尔、阿根廷、巴西等地的官方数据源连接起来。
