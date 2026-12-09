# 🇵🇾 パラグアイ — 車両情報

> ナンバープレートを用いてパラグアイの車両に関する包括的な情報を取得する車両検証サービス。
> Canonical docs: https://docs.verifik.co/verifik-ja/vehicle-validation/paraguay/

本サービスは、ナンバープレートを用いてパラグアイの車両に関する詳細情報を提供します。レスポンスには、ブランド、シャーシ、種別、年式、車軸数、所有者氏名、サービス種別、車両の現在状況、ナンバープレートなどの詳細が含まれます。

これらの情報は、車両検証、所有権確認、コンプライアンス監視などさまざまな用途に役立ちます。

### エンドポイント

```
GET https://api.verifik.co/v2/py/vehicle
```

ナンバープレート（**`plate`**）でパラグアイの車両を照会します。車両詳細・所有者情報などを返し、**車両検証**や **コンプライアンス**に利用できます。

### ヘッダー

| 名前          | 値                 |
| ------------- | ------------------ |
| Content-Type  | `application/json` |
| Authorization | `Bearer <token>`   |

### パラメーター

| 名前 | 型 | 必須 | 説明 | 例 |
| ---- | ---- | ---- | ---- | ---- |
| `plate` | string | **はい** | 照会するナンバープレート。 | `ABC123` |

### リクエスト

#### JavaScript

```javascript
import axios from 'axios';

const options = {
  method: 'GET',
  url: 'https://api.verifik.co/v2/py/vehicle',
  params: {
    plate: 'ABC123'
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
conn.request("GET", "/v2/py/vehicle?plate=ABC123", payload, headers)
res = conn.getresponse()
data = res.read()
print(data.decode("utf-8"))
```

#### PHP

```php
<?php
require_once 'HTTP/Request2.php';
$request = new HTTP_Request2();
$request->setUrl('https://api.verifik.co/v2/py/vehicle?plate=ABC123');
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
var request = URLRequest(url: URL(string: "https://api.verifik.co/v2/py/vehicle?plate=ABC123")!,timeoutInterval: Double.infinity)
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
    "axles": "3",
    "brand": "MERCEDES BENZ",
    "chassis": "9BM958207GB012345",
    "owner": "CI086-COOPERATIVA CHORTITZER LTDA.",
    "plate": "ABC123",
    "service": "CARGA NACIONAL",
    "situation": "VENCIDA",
    "type": "CAMION CISTERNA",
    "year": "2023"
  },
  "signature": {
    "dateTime": "June 24, 2024 7:34 PM",
    "message": "Certified by Verifik.co"
  },
  "id": "Z4ALR"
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

## 機能

- **車両情報の取得**: パラグアイの車両登記簿から包括的な車両詳細を取得します。
- **ナンバープレート検証**: パラグアイで登録された車両のナンバープレートを検証します。
- **車両仕様**: 以下を含む詳細な車両仕様にアクセスできます。
  - ブランドおよび製造元情報
  - 車両識別のためのシャーシ番号
  - 車両種別および分類
  - 製造年式およびモデル詳細
  - 車両構成の車軸数
- **所有者情報**: 車両の現在の所有者情報を取得します。
- **サービス種別の分類**: 車両のサービス種別（例: CARGA NACIONAL）に関する情報を取得します。
- **車両ステータスの監視**: 車両の現在状況とステータスにアクセスできます。
- **コンプライアンス検証**: 車両のコンプライアンスおよび登録状況を検証します。
- **複数のプログラミング言語に対応**: JavaScript、Python、PHP、Swift をサポートします。
- **リアルタイムデータ**: 最新の車両情報にアクセスできます。
- **包括的なエラーハンドリング**: 各種シナリオに対応した詳細なエラーレスポンスを提供します。
- **パラグアイ登録機関との連携**: パラグアイの公式車両データベースに直接アクセスできます。
- **車両種別の分類**: トラック、タンカー、商用車など各種車両に対応しています。
- **所有権確認**: 法的・商業的目的のために車両所有権を検証します。
