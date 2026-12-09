# 🇨🇱 智利 — 企业核验

> 通过 RUT 查询智利企业：从官方登记数据获取法定名称、行业类别、经营活动以及获许可的服务范围，适用于 KYB 与供应商尽职调查。
> Canonical docs: https://docs.verifik.co/verifik-zh/business-validation/chilean/

Verifik 的企业核验 API 可基于政府官方数据对智利企业进行身份核实。该接口旨在简化您的 KYB（了解您的企业）流程、防范欺诈，并轻松满足合规要求。

我们专为需要快速、安全且自动化确认企业、合作伙伴或供应商合法性的组织打造此集成。

本服务允许您通过提交证件类型与号码来获取智利企业的相关信息。响应将包含企业名称、行业类别与子类别以及经营活动信息，并提供该企业获许可的服务清单。

### Endpoint

```
https://api.verifik.co/v2/cl/company
```

通过 RUT 查询智利企业：从官方登记数据获取法定名称、行业类别、经营活动以及获许可的服务范围，适用于 KYB 与供应商尽职调查。

### 请求头（Headers）

| 名称           | 取值                |
| -------------- | ------------------- |
| Accept         | `application/json`  |
| Authorization  | `Bearer <token>`    |

### 参数（Parameters）

| 名称              | 类型    | 必填   | 描述                                                                                              | 示例           |
| ----------------- | ------- | ------ | ------------------------------------------------------------------------------------------------- | -------------- |
| `documentType`    | string  | **是** | 证件类型。允许取值：RUT。                                                                          | `RUT`          |
| `documentNumber`  | string  | **是** | 待查询企业的 RUT，请按官方文档要求附带圆点与连字符。                                                | `33516727409`  |

### 请求（Request）

#### JavaScript

```javascript
import axios from 'axios';

const options = {
  method: 'GET',
  url: 'https://api.verifik.co/v2/cl/company',
  params: {
    documentType: 'RUT',
    documentNumber: '212957739'
  },
  headers: {
    'Accept': 'application/json',
    'Authorization': 'Bearer <tu_token>'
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
import http.client

conn = http.client.HTTPSConnection("api.verifik.co")
payload = ''
headers = {
    'Accept': 'application/json',
    'Authorization': 'Bearer <your_token>'
}
conn.request("GET", "/v2/cl/company?documentType=RUT&documentNumber=212957739", payload, headers)
res = conn.getresponse()
data = res.read()
print(data.decode("utf-8"))
```

#### PHP

```php
<?php
require_once 'HTTP/Request2.php';
$request = new HTTP_Request2();
$request->setUrl('https://api.verifik.co/v2/cl/company?documentType=RUT&documentNumber=212957739');
$request->setMethod(HTTP_Request2::METHOD_GET);
$request->setHeader('Accept', 'application/json');
$request->setHeader('Authorization', 'Bearer <your_token>');
$request->setConfig(array(
  'follow_redirects' => TRUE
));
try {
  $response = $request->send();
  if ($response->getStatus() == 200) {
    echo $response->getBody();
  }
  else {
    echo 'Unexpected HTTP status: ' . $response->getStatus() . ' ' .
    $response->getReasonPhrase();
  }
}
catch(HTTP_Request2_Exception $e) {
  echo 'Error: ' . $e->getMessage();
}
?>
```

#### Swift

```swift
var request = URLRequest(url: URL(string: "https://api.verifik.co/v2/cl/company?documentType=RUT&documentNumber=212957739")!,
                         timeoutInterval: Double.infinity)
request.httpMethod = "GET"
request.setValue("application/json", forHTTPHeaderField: "Accept")
request.setValue("Bearer <your_token>", forHTTPHeaderField: "Authorization")

let task = URLSession.shared.dataTask(with: request) { data, response, error in
  guard let data = data else {
    print(String(describing: error))
    return
  }
  print(String(data: data, encoding: .utf8)!)
}

task.resume()
```

### 响应（Response）

#### 200

```json
{
  "data": {
    "activities": "Contribuyente presenta Inicio de Actividades: SI",
    "currentEconomicActivities": [
      {
        "activity": "ELABORACION DE PRODUCTOS DE PANADERIA Y PASTELERIA",
        "code": "107100",
        "category": "Primera",
        "affectIVA": "Si",
        "date": "05-09-2014"
      },
      {
        "activity": "VENTA AL POR MENOR DE ALIMENTOS EN COMERCIOS ESPECIALIZADOS (ALMACENES",
        "code": "472101",
        "category": "Primera",
        "affectIVA": "Si",
        "date": "05-09-2014"
      }
    ],
    "documentNumber": "76409396",
    "documentType": "RUT",
    "fullRUT": "76409396-8",
    "name": "PANADERIA R&M SPA",
    "stampedDocuments": [],
    "startDate": "05-09-2014"
  },
  "signature": {
    "dateTime": "September 4, 2023 3:07 PM",
    "message": "Certified by Verifik.co"
  },
  "id": "azbnj"
}
```

#### 404

```json
{
  "code": "NotFound",
  "message": "No existe contribuyente asociado a la CUIT ingresada"
}
```

#### 409

```json
{
  "code": "MissingParameter",
  "message": "missing documentType\n. missing documentNumber\n"
}
```
```json
{
  "code": "MissingParameter",
  "message": "documentType must be one of: [RUT]"
}
```

#### 409 - 校验失败

```json
{
  "code": "MissingParameter",
  "message": "documentType must be one of: [RUT]"
}
```

---

## 此 API 验证哪些内容？

我们的 API 直接对接官方记录，验证以下内容：

-   **公司名称与 RUT 号码**：支持 *Rol Único Tributario*（RUT）。
-   **企业信息**：返回公司名称、经营活动、行业类别及授权信息。
-   **经营活动**：提供包含编码、类别、IVA 状态及日期的详细经营活动信息。
-   **企业匹配**：确认企业信息与 RUT 号码相符。

通过验证这些信息，您可以确信对接的企业真实合法且依法登记，从而显著降低欺诈风险并保障合规。

## 常见使用场景

-   **B2B 客户开通**：在合作伙伴或供应商注册时即时核验企业身份。
-   **金融服务**：在开户或交易前对企业进行身份核验。
-   **合规与尽职调查**：将企业信息核验纳入 KYC/KYB 流程。
-   **电商与平台**：在企业入驻销售前核实其合法身份。

## 官方数据源与可靠性

我们直接对接智利政府官方数据源，确保您获得经过验证且最新的信息。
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

Verifik 是拉丁美洲领先的身份核验、合规与反欺诈平台。
我们的 API 自动化 KYC、KYB、AML 与生物识别验证流程，将企业与哥伦比亚、墨西哥、秘鲁、智利、乌拉圭、阿根廷、巴西及更多地区的官方数据源相连。
