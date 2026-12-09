# 🇨🇱 智利 — 车辆信息

> 通过车牌核验智利车辆：技术参数、罚款标记，并在可用时返回车主 RUT —— 适用于车队、保险与资产核查。
> Canonical docs: https://docs.verifik.co/verifik-zh/vehicle-validation/chile/

智利车辆核验服务可提供完善的车辆信息核验能力，可用于获取在智利登记车辆的详细信息。

相关智利车辆 endpoint：

- **车辆信息 (`v2/cl/vehicle`)**：一般车辆登记信息。
- **车辆技术检验 (`v3/cl/vehicle`)**：技术检验状态和历史。请参阅 [智利 - 车辆技术检验](/verifik-zh/vehicle-validation/chile/vehicle-technical-review)。
- **车辆 SOAP (`v2/cl/vehicle-soap`)**：强制保险证书。请参阅 [智利 - 车辆 SOAP](/verifik-zh/vehicle-validation/chile/vehicle-soap)。

## 车辆信息查询

### Endpoint

```
https://api.verifik.co/v2/cl/vehicle
```

通过 **车牌**（`plate`，不含空格或圆点）查询。返回字段通常包含 **品牌**、**车型**、**年份**、**VIN/底盘号**、**发动机号**、**颜色**、**车辆类型**、**罚款汇总**，并在登记数据公开时返回 **车主 RUT** —— 适用于 **车队接入**、**抵押核查** 与 **理赔** 工作流。

### 请求头（Headers）

| 名称           | 取值                |
| -------------- | ------------------- |
| Accept         | `application/json`  |
| Authorization  | `Bearer <token>`    |

### 参数（Parameters）

| 名称 | 类型 | 必填 | 描述 | 示例 |
| ---- | ---- | ---- | ---- | ---- |
| `plate` | string | **是** | 现行格式 `BB-CC-12`（以 `BBCC12` 发送，四字母+两位数字，不含空格或圆点）。 | `BBCC12` |

### 请求（Request）

#### Node.js

```javascript
import axios from "axios";

const { data } = await axios.get("https://api.verifik.co/v2/cl/vehicle", {
  params: { plate: "BBCC12" },
  headers: { Accept: "application/json", Authorization: `Bearer ${process.env.VERIFIK_TOKEN}` },
});
console.log(data);
```

#### JavaScript

```javascript
import axios from 'axios';

const options = {
  method: 'GET',
  url: 'https://api.verifik.co/v2/cl/vehicle',
  params: {
    plate: 'BBCC12'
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
    "Accept": "application/json",
    "Authorization": "Bearer <tu_token>",
}
conn.request("GET", "/v2/cl/vehicle?plate=BBCC12", payload, headers)
res = conn.getresponse()
data = res.read()
print(data.decode("utf-8"))
```

#### PHP

```php
<?php
require_once 'HTTP/Request2.php';
$request = new HTTP_Request2();
$request->setUrl('https://api.verifik.co/v2/cl/vehicle?plate=BBCC12');
$request->setMethod(HTTP_Request2::METHOD_GET);
$request->setHeader('Accept', 'application/json');
$request->setHeader('Authorization', 'Bearer <tu_token>');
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
var request = URLRequest(url: URL(string: "https://api.verifik.co/v2/cl/vehicle?plate=BBCC12")!,timeoutInterval: Double.infinity)
request.httpMethod = "GET"
request.setValue("application/json", forHTTPHeaderField: "Accept")
request.setValue("Bearer <tu_token>", forHTTPHeaderField: "Authorization")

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
    "chasisNumber": "ME1KG0447E2066723",
    "color": "NEGRO",
    "engineNumber": "1ES3032465",
    "fines": "NO POSEE MULTAS",
    "manufacturer": "NO DISPONIBLE",
    "mark": "YAMAHA",
    "model": "FZ 16",
    "orderTheft": "NO DISPONIBLE",
    "origin": "NO DISPONIBLE",
    "owner": "",
    "plate": "BBCC12",
    "publicTrans": "NO DISPONIBLE",
    "revision": "NO DISPONIBLE",
    "rut": "26043542-6",
    "type": "MOTO",
    "typeTransPub": "NO DISPONIBLE",
    "year": "2014"
  },
  "signature": {
    "dateTime": "April 21, 2023 8:32 PM",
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
  "message": "missing plate\n"
}
```

#### 500

```json
{
  "code": "InternalServerError",
  "message": "Server error."
}
```

## 功能特性

### 车辆信息查询
- **车辆登记**：核验智利车辆登记信息。
- **技术参数**：获取底盘号、发动机号、制造商与车型。
- **车辆详情**：获取年份、颜色与类型信息。
- **车主信息**：获取车主 RUT 与相关详情。
- **罚款状态**：检查与车辆相关的未结罚款。
- **盗抢状态**：核验车辆是否存在盗抢记录。
- **公共交通**：查询公共交通分类信息。

### 通用特性
- **多语言支持**：兼容 JavaScript、Python、PHP 与 Swift。
- **实时数据**：访问最新信息。
- **完善错误处理**：针对多种场景返回详细错误响应。
- **结构化响应**：JSON 响应格式规整且带有签名校验。
- **智利登记接入**：直接对接智利官方车辆数据库。
