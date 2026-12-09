# 秘鲁 - 车辆技术检验证书 (CITV)

> 通过 GET /v2/pe/vehiculo/inspeccion-tecnica 按车牌查询秘鲁交通部（MTC）车辆技术检验证书（CITV）。返回认证机构、证书编号、有效期、检验结果和状态。
> Canonical docs: https://docs.verifik.co/verifik-zh/vehicle-validation/peru/inspeccion-tecnica/

### 接口

```
GET https://api.verifik.co/v2/pe/vehiculo/inspeccion-tecnica
```

按车牌 **`plate`** 查询秘鲁交通部（**MTC**）登记的车辆技术检验证书（**CITV**）。响应包含是否找到证书（`found`）、是否有当前有效证书（`hasValidCertificate`）、最近一张证书（`latestCertificate`）以及来源返回的全部证书（`certificates`）。

### 请求头

| 名称          | 值              |
| ------------- | ------------------ |
| Accept        | `application/json` |
| Authorization | `Bearer <token>`   |

### 参数

| 名称    | 类型   | 必填 | 说明                                                                 | 示例  |
| ------- | ------ | -------- | --------------------------------------------------------------------------- | -------- |
| `plate` | string | 是      | 车辆牌照，5 到 8 位字母或数字，不含空格。示例：`V0R660`。  | `V0R660` |
| `force` | boolean | 否      | 可选。传 `true` 或 `1` 可跳过已保存的结果并重新查询 MTC。  | `true` |

### 请求

#### JavaScript

```javascript
import axios from 'axios';

const options = {
  method: 'GET',
  url: 'https://api.verifik.co/v2/pe/vehiculo/inspeccion-tecnica',
  params: { plate: 'V0R660' },
  headers: {
    Accept: 'application/json',
    Authorization: 'Bearer <您的令牌>',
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
    "Accept": "application/json",
    "Authorization": "Bearer <您的令牌>",
}
conn.request("GET", "/v2/pe/vehiculo/inspeccion-tecnica?plate=V0R660", headers=headers)
res = conn.getresponse()
print(res.read().decode("utf-8"))
```

#### Swift

```swift
var request = URLRequest(
  url: URL(string: "https://api.verifik.co/v2/pe/vehiculo/inspeccion-tecnica?plate=V0R660")!,
  timeoutInterval: Double.infinity
)
request.httpMethod = "GET"
request.setValue("application/json", forHTTPHeaderField: "Accept")
request.setValue("Bearer <您的令牌>", forHTTPHeaderField: "Authorization")

let task = URLSession.shared.dataTask(with: request) { data, response, error in
  guard let data = data else { return }
  print(String(data: data, encoding: .utf8)!)
}
task.resume()
```

#### PHP

```php
<?php
require_once 'HTTP/Request2.php';
$request = new HTTP_Request2();
$request->setUrl('https://api.verifik.co/v2/pe/vehiculo/inspeccion-tecnica?plate=V0R660');
$request->setMethod(HTTP_Request2::METHOD_GET);
$request->setHeader('Accept', 'application/json');
$request->setHeader('Authorization', 'Bearer <您的令牌>');
$response = $request->send();
echo $response->getBody();
```

### 响应

#### 200

```json
{
  "data": {
    "certificates": [
      {
        "address": "AV.NICOLAS DE PIEROLA N° 375 - SANTA CLARA - LIMA - LIMA - ATE",
        "certificateNumber": "C-2026-365-657-000392",
        "certifyingCompany": "CENTRO DE INSPECCIONES TECNICO VEHICULARES J&L SOCIEDAD ANÓNIMA CERRADA - C.I.T.V GRUPO J&L S.A.C.",
        "documentType": "NRO DE CERTIFICADO",
        "observations": "Sin observaciones",
        "plate": "V0R660",
        "result": "APROBADO",
        "scope": "NINGUNO",
        "serviceType": "PARTICULAR",
        "status": "VIGENTE",
        "validFrom": "08/03/2026",
        "validUntil": "08/03/2027"
      }
    ],
    "found": true,
    "hasValidCertificate": true,
    "latestCertificate": {
      "address": "AV.NICOLAS DE PIEROLA N° 375 - SANTA CLARA - LIMA - LIMA - ATE",
      "certificateNumber": "C-2026-365-657-000392",
      "certifyingCompany": "CENTRO DE INSPECCIONES TECNICO VEHICULARES J&L SOCIEDAD ANÓNIMA CERRADA - C.I.T.V GRUPO J&L S.A.C.",
      "documentType": "NRO DE CERTIFICADO",
      "observations": "Sin observaciones",
      "plate": "V0R660",
      "result": "APROBADO",
      "scope": "NINGUNO",
      "serviceType": "PARTICULAR",
      "status": "VIGENTE",
      "validFrom": "08/03/2026",
      "validUntil": "08/03/2027"
    },
    "plate": "V0R660"
  },
  "signature": {
    "message": "Certified by Verifik.co"
  }
}
```

#### 404

```json
{
  "code": "NotFound",
  "message": "Placa no encontrada"
}
```

#### 409

```json
{
  "code": "Endpoint_out_of_service",
  "message": "Endpoint_out_of_service"
}
```

### 说明

- `plate` 请去掉空格和连字符（5 到 8 位字母或数字）。
- 至少有一张证书状态为 `VIGENTE` 时，`hasValidCertificate` 为 `true`。
- `latestCertificate` 是 MTC 返回的第一张证书。`certificates` 列出该车牌的全部记录。`V0R660` 目前有两张有效证书。
- 没有证书的车牌，或不是 5 到 8 位字母或数字的车牌，返回 **404**。
- MTC 来源不可用时，接口返回 **409** 和 `Endpoint_out_of_service`。
- **沙盒模式**下，`ABC10001` 返回有效（`VIGENTE`）证书，`ABC10002` 返回已过期（`VENCIDO`）证书。
