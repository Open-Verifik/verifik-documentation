# 🇨🇱 チリ — 運転免許

> ライセンス番号でチリの運転免許を照会します。免許クラス、制限、管理日、RUT、住所などを公式自動車登録から取得し、フリート管理や労働力のコンプライアンス確認に活用できます。
> Canonical docs: https://docs.verifik.co/verifik-ja/driver-validation/chile-driver-license/

本サービスでは、ライセンス番号をクエリパラメーターとして指定することで、チリの運転免許に関する詳細情報を取得できます。RUT（納税者識別番号）、住所、免許クラス、管理日などの情報を取得でき、運転免許に関する重要なデータを構造化された形式で提供します。

### エンドポイント

```
GET https://api.verifik.co/v2/cl/driver-license
```

チリの運転免許を **ライセンス番号**（クエリ `documentNumber`）で照会します。返却されるフィールドには、登録の可用性に応じて、**RUT**、**免許クラス**、**制限事項**、**管理日**、**自治体**、**住所** などが含まれます。**フリート**、**労働力**、**KYC** チェックで運転資格が重要となる場面で有用です。

### ヘッダー

| 名前          | 値                 |
| ------------- | ------------------ |
| Accept        | `application/json` |
| Authorization | `Bearer <token>`   |

### パラメーター

| 名前 | 型 | 必須 | 説明 | 例 |
| ---- | ---- | ---- | ---- | ---- |
| `documentNumber` | string | **はい** | 照会対象のライセンス番号。スペースやドットを含めずに入力してください。 | `12345678` |

### リクエスト

#### JavaScript

```javascript
import axios from 'axios';

const options = {
  method: 'GET',
  url: 'https://api.verifik.co/v2/cl/driver-license',
  params: {
    documentNumber: '12345678'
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
conn.request("GET", "/v2/cl/driver-license?documentNumber=12345678", payload, headers)
res = conn.getresponse()
data = res.read()
print(data.decode("utf-8"))
```

#### PHP

```php
<?php
require_once 'HTTP/Request2.php';
$request = new HTTP_Request2();
$request->setUrl('https://api.verifik.co/v2/cl/driver-license?documentNumber=12345678');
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
var request = URLRequest(url: URL(string: "https://api.verifik.co/v2/cl/driver-license?documentNumber=12345678")!,timeoutInterval: Double.infinity)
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

### レスポンス

#### 200

```json
{
  "data": {
    "RUT": "12.345.678-9",
    "address": "PEDRO LEON UGALDE 1825",
    "class": "B",
    "controlDate": "23/08/2009",
    "documentNumber": "012345678",
    "lastControlDate": "15/07/2003",
    "lastName": "VERIFIK",
    "license": "CA-12345678",
    "municipality": "SANTIAGO",
    "names": "MATEO",
    "procedure": "DUPLICADO",
    "restrictions": ".USAR LENTES O DE CONTACTO. "
  },
  "signature": {
    "dateTime": "November 2, 2023 3:12 PM",
    "message": "Certified by Verifik.co"
  },
  "id": "1tm6q"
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

## 機能

- **RUT 検証**: チリの納税者識別番号を検証します。
- **免許クラス情報**: 免許クラス（A、B、C など）の詳細を取得します。
- **管理日**: 免許の管理日および直近の管理日を取得できます。
- **運転者情報**: 運転者の氏名、住所、自治体を取得します。
- **免許制限**: 運転に関する制限事項を取得できます。
- **手続き情報**: 免許の手続き（再発行、更新など）の詳細を取得します。
- **複数のプログラミング言語に対応**: JavaScript、Python、PHP、Swift をサポートします。
- **リアルタイムデータ**: 最新の運転免許情報にアクセスできます。
- **包括的なエラーハンドリング**: 各種シナリオに対応した詳細なエラーレスポンスを提供します。
- **構造化されたレスポンス**: 署名検証付きの整形された JSON レスポンスを返します。
- **チリ登録機関との連携**: チリの公式運転免許データベースに直接アクセスできます。
