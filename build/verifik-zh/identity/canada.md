# 加拿大驾驶证核验

> 使用 Verifik 的 KYC API 核验加拿大驾驶证。直接对接官方数据源，在数秒内完成驾驶证数据核验。
> Canonical docs: https://docs.verifik.co/verifik-zh/identity/canada/

Verifik 的驾驶证核验 API 可基于政府官方数据对加拿大驾驶证进行身份核实。该接口旨在简化您的 KYC（了解您的客户）流程、防范欺诈，并轻松满足合规要求。

我们专为需要快速、安全且自动化确认安大略省签发的驾驶证有效性的企业打造此集成。

## 此 API 验证哪些内容？

我们的 API 直接对接官方记录，验证以下内容：

-   **驾驶证号码**：核验驾驶证号的真实性。
-   **证件状态**：确认驾驶证当前是否有效。

通过验证这些信息，您可以确信驾驶证真实有效，从而显著降低欺诈风险。

加拿大身份核验服务包含安大略省的驾驶证核验。这些服务可帮助您核实在安大略省签发的驾驶证的真实性与有效性。

## 支持的省份

| 省份 | 端点 | 描述 |
|------|------|------|
| **安大略（Ontario）** | `/v2/ca/ontario/driver-license` | 通过证件号核验安大略省驾驶证 |

## 安大略（Ontario）驾驶证

### Endpoint

```
GET https://api.verifik.co/v2/ca/ontario/driver-license
```

安大略驾驶证服务可帮助您快速获取加拿大安大略省签发的驾驶证关键信息。提交证件号后，可获取驾驶证状态及关联的核验编号等信息。

借助该服务，您可以高效核验安大略省驾驶证的真实性。无论是用于身份识别或合规目的核实驾驶证有效性，本服务均可提供准确且最新的证件信息。

### 请求头（Headers）

| 名称           | 取值                |
| -------------- | ------------------- |
| Content-Type   | `application/json`  |
| Authorization  | `Bearer <token>`    |

### 参数（Parameters）

| 名称              | 类型    | 必填   | 描述                                                            | 示例                  |
| ----------------- | ------- | ------ | --------------------------------------------------------------- | --------------------- |
| `documentNumber`  | string  | **是** | 待查询的驾驶证号；所有数据须严格按照该证件原文录入。              | `S123456789123456`    |

### 请求（Request）

#### JavaScript

```javascript
import axios from 'axios';

const options = {
  method: 'GET',
  url: 'https://api.verifik.co/v2/ca/ontario/driver-license',
  params: {
    documentNumber: 'S123456789123456'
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
import requests

url = "https://api.verifik.co/v2/ca/ontario/driver-license?documentNumber=S123456789123456"

payload = {}
headers = {}

response = requests.request("GET", url, headers=headers, data=payload)

print(response.text)
```

#### PHP

```php
<?php
require_once 'HTTP/Request2.php';
$request = new HTTP_Request2();
$request->setUrl('https://api.verifik.co/v2/ca/ontario/driver-license?documentNumber=S123456789123456');
$request->setMethod(HTTP_Request2::METHOD_GET);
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
var request = URLRequest(url: URL(string: "https://api.verifik.co/v2/ca/ontario/driver-license?documentNumber=S123456789123456")!,timeoutInterval: Double.infinity)
request.httpMethod = "GET"

let task = URLSession.shared.dataTask(with: request) { data, response, error in
  guard let data = data else {
    print(String(describing: error))
    return
  }
  print(String(data: data, encoding: .utf8)!)
}

task.resume()
```

## 响应示例（Response Examples）

#### 200 - 安大略

```json
{
  "data": {
    "documentNumber": "S123456789123456",
    "licenceStatus": "Valid",
    "verificationNumber": "123V5"
  },
  "signature": {
    "dateTime": "March 12, 2024 3:47 PM",
    "message": "Certified by Verifik.co"
  },
  "id": "8X9FD"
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
  "message": "missing documentNumber\n"
}
```

## 常见使用场景

-   **金融科技与银行**：在开户或贷款申请过程中即时核验驾驶证。
-   **网约车与配送**：在驾驶员入驻您的平台前完成身份核验。
-   **人力资源与招聘**：将驾驶资质核验纳入招聘流程。
-   **保险与汽车行业**：在出单或处理理赔前确认驾驶证有效性。

## 官方数据源与可靠性

我们直接对接安大略省驾照管理系统，确保您获得经过验证且最新的信息。
每次查询均严格遵循安全与监管标准。

## 主要优势

-   **自动化合规**：在不增加用户摩擦的前提下简化核验流程并防范欺诈。
-   **即时结果**：在数秒内完成核验，适用于实时数字化开通。
-   **可信数据**：采用直接来源于省级官方记录的数据。
-   **轻松集成**：通过 REST API 或兼容 SDK 即可便捷接入。

## 合规与安全

我们高度重视您的数据安全。Verifik 采用高级加密（HTTPS / TLS 1.3）和严格的隐私管理标准以确保机密性。
我们的服务全天候 24/7 监控可用性，并提供基于角色的访问控制以保障团队访问安全。

## 关于 Verifik

Verifik 是覆盖拉丁美洲与北美的领先身份核验、合规与反欺诈平台。
我们的 API 自动化 KYC、KYB、AML 与生物识别验证流程，将企业与哥伦比亚、墨西哥、秘鲁、智利、乌拉圭、阿根廷、巴西、加拿大及更多地区的官方数据源相连。
