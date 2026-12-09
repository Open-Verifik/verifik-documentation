# 🇧🇴 ボリビア — 車両情報

> ナンバープレートを用いてボリビアの車両に関する情報を取得する車両検証サービス。
> Canonical docs: https://docs.verifik.co/verifik-ja/vehicle-validation/bolivia/

本サービスは、ナンバープレートを用いてボリビア国内に登録された車両の詳細情報を取得します。保険ポリシー番号、ブランド、クラス（例: 業務用オートバイ）、登録地、サービス種別（例: 自家用）、モデルなどを返します。

### エンドポイント

```
GET https://api.verifik.co/v2/bo/vehicle
```

ナンバープレート（**`plate`**）でボリビアの車両を照会します。車両詳細・登録情報などを返し、**車両検証**や **コンプライアンス**に利用できます。

### ヘッダー

| 名前          | 値                 |
| ------------- | ------------------ |
| Content-Type  | `application/json` |
| Authorization | `Bearer <token>`   |

### パラメーター

| 名前 | 型 | 必須 | 説明 | 例 |
| ---- | ---- | ---- | ---- | ---- |
| `plate` | string | **はい** | 照会するナンバープレート。 | `ABC1234` |

### リクエスト

#### JavaScript

```javascript
import axios from 'axios';

const options = {
  method: 'GET',
  url: 'https://api.verifik.co/v2/bo/vehicle',
  params: {
    plate: 'ABC1234'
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
headers = {}
conn.request("GET", "/v2/bo/vehicle?plate=ABC1234", payload, headers)
res = conn.getresponse()
data = res.read()
print(data.decode("utf-8"))
```

#### PHP

```php
<?php
require_once 'HTTP/Request2.php';
$request = new HTTP_Request2();
$request->setUrl('https://api.verifik.co/v2/bo/vehicle?plate=ABC1234');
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
var request = URLRequest(url: URL(string: "https://api.verifik.co/v2/bo/vehicle?plate=ABC1234")!,timeoutInterval: Double.infinity)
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

### レスポンス

#### 200

```json
{
  "data": {
    "Policy": "180680443",
    "brand": "BAJAJ",
    "clase": "MOTOCICLETA - TRABAJO",
    "declaratory": "GRAL. SAAVEDRA",
    "plate": "1234ZYL",
    "service": "PARTICULAR",
    "type": "BOXER 150"
  },
  "signature": {
    "dateTime": "July 26, 2024 4:55 PM",
    "message": "Certified by Verifik.co"
  },
  "id": "ZX35K"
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

## 機能

- **車両情報の取得**: ボリビアの車両登記から詳細情報を取得します。
- **ナンバープレート検証**: 国内登録のナンバープレートを照会します。
- **保険情報**: 車両の保険ポリシー番号を取得します。
- **車両分類**: クラス（例: 業務用オートバイ）などの詳細を取得します。
- **登録地**: 登録管轄などの情報にアクセスします。
- **サービス種別**: 自家用・商用などの区分を確認します。
- **ブランド・モデル**: メーカーおよびモデル情報を取得します。
- **複数言語のサンプル**: JavaScript、Python、PHP、Swift の例を提供します。
- **リアルタイムデータ**: 最新の車両情報にアクセスします。
- **エラーハンドリング**: 各種シナリオ向けのエラーレスポンスを返します。
