# 阿根廷身份核验

> 使用 Verifik 的 KYC API 核验阿根廷个人身份。直接对接官方数据源，在数秒内完成个人数据核验。
> Canonical docs: https://docs.verifik.co/verifik-zh/identity/argentina/

Verifik 的身份核验 API 可使用官方政府数据对阿根廷公民进行身份认证。该接口旨在简化您的 KYC（了解您的客户）流程、防范欺诈，并轻松满足合规要求。

我们专为需要快速、安全且自动化确认用户、员工或客户真实身份的企业打造此集成。

## 此 API 验证哪些内容？

我们的 API 直接对接官方记录，验证以下内容：

-   **姓名全称与 DNI 号码**：支持 *Documento Nacional de Identidad*（DNI）。
-   **身份匹配**：确认所提供姓名与 DNI 号码相符。

通过验证这些信息，您可以确信对接的人员真实存在并持有有效证件，从而显著降低身份冒用与欺诈风险。

## API 参考

### 端点

```
GET https://api.verifik.co/v2/ar/cedula
```

使用 **`documentType`** `DNIAR` 与 **`documentNumber`** 核验阿根廷身份。返回身份字段以支持 **KYC** 与 **合规**。

### 请求头

| 名称          | 取值                 |
| ------------- | ------------------ |
| Content-Type  | `application/json` |
| Authorization | `Bearer <token>`   |

### 参数

| 名称             | 类型   | 必填 | 描述                                       |
| ---------------- | ------ | ---- | ------------------------------------------ |
| `documentType`   | string | 是 | 证件类型。允许值：`DNIAR`。          |
| `documentNumber` | string | 是 | 待查询人员的证件号码（不含空格）。     |

### 请求

#### JavaScript

```javascript
import axios from 'axios';

const options = {
  method: 'GET',
  url: 'https://api.verifik.co/v2/ar/cedula',
  params: {documentType: 'DNIAR', documentNumber: '123456789'},
  headers: {
    Accept: 'application/json',
    Authorization: 'jwt <tu_token>'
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

headers = {
    'Accept': "application/json",
    'Authorization': "JWT token"
}

conn.request("GET", "/v2/ar/cedula?documentType=DNIAR&documentNumber=123456789", headers=headers)

res = conn.getresponse()
data = res.read()

print(data.decode("utf-8"))
```

#### PHP

```php
<?php

$client = new \GuzzleHttp\Client();

$response = $client->request('GET', 'https://api.verifik.co/v2/ar/cedula?documentType=DNIAR&documentNumber=123456789', [
  'headers' => [
    'Accept' => 'application/json',
    'Authorization' => 'JWT token',
  ],
]);

echo $response->getBody();
```

#### Swift

```swift
import Foundation

let headers = [
  "Accept": "application/json",
  "Authorization": "JWT token"
]

let request = NSMutableURLRequest(url: NSURL(string: "https://api.verifik.co/v2/ar/cedula?documentType=DNIAR&documentNumber=123456789")! as URL,
                                        cachePolicy: .useProtocolCachePolicy,
                                    timeoutInterval: 10.0)
request.httpMethod = "GET"
request.allHTTPHeaderFields = headers

let session = URLSession.shared
let dataTask = session.dataTask(with: request as URLRequest, completionHandler: { (data, response, error) -> Void in
  if (error != nil) {
    print(error as Any)
  } else {
    let httpResponse = response as? HTTPURLResponse
    print(httpResponse)
  }
})

dataTask.resume()
```

### 响应

#### 200

```json
{
  "data": {
    "documentType": "CCAR",
    "documentNumber": "123456789",
    "fullName": "MATEO VERIFIK",
    "firstName": "MATEO",
    "lastName": "VERIFIK",
    "arrayName": [
      "MATEO",
      "VERIFIK"
    ]
  },
  "signature": {
    "dateTime": "April 11, 2023 12:25 PM",
    "message": "Certified by Verifik.co"
  }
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
    "message": "missing documentType\n. missing documentNumber\n"
}
```

#### 409 (Invalid Type)

```json
{
    "code": "MissingParameter",
    "message": "documentType must be one of: [DNIAR]"
}
```

---

## 常见用例

-   **金融科技与银行**：在开户或贷款申请时即时核验身份。
-   **电商与配送**：在用户或配送员激活前完成认证。
-   **人力资源与招聘**：在招聘流程中验证候选人证件。
-   **保险与医疗**：在签发保单或提供福利前确认身份。

## 官方来源与可靠性

我们直接对接阿根廷官方政府数据源，确保您获得经过核验且最新的信息。
所有查询均严格遵循安全与监管标准处理。

## 主要优势

-   **自动化合规**：简化 KYC 检查，在不增加用户摩擦的情况下防范欺诈。
-   **即时结果**：数秒内完成核验，适用于实时数字化 onboarding。
-   **可信数据**：数据直接来源于官方记录。
-   **易于集成**：通过 REST API 或兼容 SDK 轻松接入。

## 合规与安全

我们优先保障数据安全。Verifik 采用高级加密（HTTPS/TLS 1.3）与严格的隐私管理标准以确保机密性。
服务 7×24 监控可用性，并提供基于角色的访问控制以保护团队访问安全。

## 关于 Verifik

Verifik 是拉丁美洲领先的 identity verification、合规与反欺诈平台。
我们的 API 自动化 KYC、KYB、AML 与生物识别验证流程，将企业与哥伦比亚、墨西哥、秘鲁、智利、乌拉圭、阿根廷等官方数据源连接。
