# ペルー - 車両差押命令（SATリマ）

> GET /v2/pe/vehiculo/captura-lima でリマ SAT の車両差押命令をナンバープレートから照会します。命令がないプレートも HTTP 200 です。
> Canonical docs: https://docs.verifik.co/verifik-ja/vehicle-validation/peru/captura-lima/

### エンドポイント

```
GET https://api.verifik.co/v2/pe/vehiculo/captura-lima
```

リマの税務機関（**SAT**）に、車両 **`plate`** がリマ県で差押命令を受けているかを照会します。命令がないプレートも成功レスポンスです。`hasCaptureOrder` は `false`、`orders` は空です。命令があるとき、`message` は SAT の公式文で、`orders` の各要素には `concept`、ソル建て `amount`、`period`、`documentNumber` が含まれます。`status` は SAT が送ったときだけ入ります。公開フォームに列名があるとき、`columns` は元の見出しを保持します。

### ヘッダー

| 名前          | 値              |
| ------------- | ------------------ |
| Accept        | `application/json` |
| Authorization | `Bearer <token>`   |

### パラメータ

| 名前    | 型   | 必須 | 説明                                                                 | 例  |
| ------- | ------ | -------- | --------------------------------------------------------------------------- | -------- |
| `plate` | string | はい      | 車両ナンバー。5〜8文字の英数字、スペースなし。`F1E120` には命令があり、`V0R660` にはありません。  | `F1E120` |
| `force` | boolean | いいえ      | 任意。`true` または `1` を送ると保存済みの結果を使わず、SAT を再照会します。  | `true` |

### リクエスト

#### JavaScript

```javascript
import axios from 'axios';

const options = {
  method: 'GET',
  url: 'https://api.verifik.co/v2/pe/vehiculo/captura-lima',
  params: { plate: 'F1E120' },
  headers: {
    Accept: 'application/json',
    Authorization: 'Bearer <あなたのトークン>',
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
    "Authorization": "Bearer <あなたのトークン>",
}
conn.request("GET", "/v2/pe/vehiculo/captura-lima?plate=F1E120", headers=headers)
res = conn.getresponse()
print(res.read().decode("utf-8"))
```

#### Swift

```swift
var request = URLRequest(
  url: URL(string: "https://api.verifik.co/v2/pe/vehiculo/captura-lima?plate=F1E120")!,
  timeoutInterval: Double.infinity
)
request.httpMethod = "GET"
request.setValue("application/json", forHTTPHeaderField: "Accept")
request.setValue("Bearer <あなたのトークン>", forHTTPHeaderField: "Authorization")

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
$request->setUrl('https://api.verifik.co/v2/pe/vehiculo/captura-lima?plate=F1E120');
$request->setMethod(HTTP_Request2::METHOD_GET);
$request->setHeader('Accept', 'application/json');
$request->setHeader('Authorization', 'Bearer <あなたのトークン>');
$response = $request->send();
echo $response->getBody();
```

### レスポンス

#### 命令なし

```json
{
  "data": {
    "hasCaptureOrder": false,
    "message": "El vehículo de placa V0R660 no tiene orden de captura en la provincia de Lima.",
    "orders": [],
    "plate": "V0R660",
    "reportDate": "17/11/2026"
  },
  "signature": {
    "message": "Certified by Verifik.co"
  }
}
```

#### 命令あり

```json
{
  "data": {
    "hasCaptureOrder": true,
    "message": "El vehículo de placa F1E120 TIENE ORDEN DE CAPTURA por los siguientes conceptos:",
    "orders": [
      {
        "concept": "Imp. Vehicular",
        "amount": "S/ 505.86",
        "status": "",
        "period": "2016",
        "documentNumber": "11614986590",
        "date": "",
        "plate": "F1E120"
      }
    ],
    "plate": "F1E120",
    "reportDate": "17/11/2026"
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

### 注意

- 照会範囲はリマ県のみです。
- `plate` はスペースやハイフンなしの 5〜8 文字の英数字で送ってください。
- 差押命令がないプレートも **HTTP 200** です。**404** は 5〜8 文字の英数字でないプレートだけです。
- `amount` はソル表記です（`S/ 505.86`）。SAT が状態を送らないとき `status` は空です。
- `F1E120` には差押命令があります。`V0R660` にはありません。
- SAT を照会できないときは **409** と `Endpoint_out_of_service` を返します。
- **サンドボックス**では、`ABC10001` に命令があり、`ABC10002` にはありません。
