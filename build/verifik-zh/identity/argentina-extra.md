# 阿根廷身份核验（扩展）

> 核验阿根廷 DNI 持有人，返回出生日期、性别及生存状态等扩展字段。
> Canonical docs: https://docs.verifik.co/verifik-zh/identity/argentina-extra/

Verifik 身份核验 API 可使用官方政府数据认证阿根廷公民。本端点返回标准 cédula 响应之外的扩展身份字段，包括 **出生日期**、**性别**、结构化姓名片段及 **生存状态**（`isAlive`）。

## 此 API 验证哪些内容？

我们的 API 直接对接官方记录，验证以下内容：

-   **姓名全称与 DNI 号码**：支持 *Documento Nacional de Identidad*（DNI），证件类型 `DNIAR`。
-   **身份匹配**：确认证件号码对应已登记人员。
-   **扩展数据**：返回 **出生日期**、**性别**、**firstName**、**lastName**、**fullName**、**arrayName**（姓名片段）及 **isAlive**。

通过验证这些信息，您可以确信对接的人员真实存在并持有有效证件，从而显著降低身份冒用与欺诈风险。

## API 参考

### 端点

```
https://api.verifik.co/v2/ar/cedula/extra
```

### 请求头

| 名称          | 取值              |
| ------------- | ------------------ |
| Content-Type  | `application/json` |
| Authorization | `Bearer <token>`   |

### 参数

| 名称             | 类型   | 必填 | 描述                                                                 |
| ---------------- | ------ | -------- | --------------------------------------------------------------------------- |
| `documentType`   | string | 是      | 证件类型。允许值：`DNIAR`。                                      |
| `documentNumber` | string | 是      | 待查询 DNI 号码（不含空格）。                                        |

### 请求

#### JavaScript

```javascript
import axios from 'axios';

const options = {
  method: 'GET',
  url: 'https://api.verifik.co/v2/ar/cedula/extra',
  params: { documentType: 'DNIAR', documentNumber: '44768756' },
  headers: {
    Accept: 'application/json',
    Authorization: 'Bearer <token>',
  },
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
    'Authorization': "Bearer <token>"
}

conn.request(
    "GET",
    "/v2/ar/cedula/extra?documentType=DNIAR&documentNumber=44768756",
    headers=headers
)

res = conn.getresponse()
data = res.read()

print(data.decode("utf-8"))
```

#### PHP

```php
<?php

$client = new \GuzzleHttp\Client();

$response = $client->request('GET', 'https://api.verifik.co/v2/ar/cedula/extra', [
  'query' => [
    'documentType' => 'DNIAR',
    'documentNumber' => '44768756',
  ],
  'headers' => [
    'Accept' => 'application/json',
    'Authorization' => 'Bearer <token>',
  ],
]);

echo $response->getBody();
```

#### Swift

```swift
import Foundation

let headers = [
  "Accept": "application/json",
  "Authorization": "Bearer <token>"
]

let request = NSMutableURLRequest(
  url: NSURL(string: "https://api.verifik.co/v2/ar/cedula/extra?documentType=DNIAR&documentNumber=44768756")! as URL,
  cachePolicy: .useProtocolCachePolicy,
  timeoutInterval: 10.0
)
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
        "documentType": "DNIAR",
        "documentNumber": "44768756",
        "firstName": "MARIA LOURDES",
        "lastName": "ARCE",
        "fullName": "MARIA LOURDES ARCE",
        "arrayName": [
            "MARIA",
            "LOURDES",
            "ARCE"
        ],
        "gender": "F",
        "dateOfBirth": "2003-03-25",
        "isAlive": true
    },
    "signature": {
        "dateTime": "April 15, 2026 5:43 PM",
        "message": "Certified by Verifik.co"
    },
    "id": "B7T6Y"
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

### 说明

- `documentType` 必须为 `DNIAR`。
- 可用时 `gender` 以单字母代码返回（例如 `F` 或 `M`）。
- `isAlive` 表示查询时登记处是否报告该人员存活。

---

## 常见用例

-   **金融科技与银行**：以出生日期与生存状态检查丰富 onboarding。
-   **电商与配送**：对配送员或高价值账户持有人进行更强身份信号验证。
-   **人力资源与招聘**：对照官方记录确认候选人身份详情。
-   **保险与医疗**：以经核验的出生日期支持资格与年龄相关规则。

## 官方来源与可靠性

我们直接对接阿根廷官方政府数据源，确保您获得经过核验且最新的信息。
所有查询均严格遵循安全与监管标准处理。

## 主要优势

-   **更丰富的身份信号**：除姓名与证件号外还提供出生日期、性别与生存状态。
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
