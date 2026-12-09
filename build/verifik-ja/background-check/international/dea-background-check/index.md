# DEA 身元照会

> 米国 DEA のウォッチリストとの照合サービス。
> Canonical docs: https://docs.verifik.co/verifik-ja/background-check/international/dea-background-check/

## API リファレンス

### エンドポイント

```
https://api.verifik.co/v2/dea
```

`documentType` と `documentNumber`、または `fullName` を用いて、米国麻薬取締局（DEA）のウォッチリストに対して個人または法人を照合します。本 API は、該当の有無に加え、該当する場合は公式 DEA 記録への URL を返します。

**注:** 日付（生年月日や発行日）は `dd/mm/yyyy` 形式で指定してください。

### ヘッダー

| 名前          | 値                 |
| ------------- | ------------------ |
| Content-Type  | `application/json` |
| Authorization | `Bearer <token>`   |

### パラメーター

> **INFO**
対応する **文書タイプ** とそれぞれの必須パラメーターの一覧については、[文書タイプ](/background-check/document-types) ガイドをご参照ください。

| 名前             | 型     | 必須 | 説明                                                                                              |
| ---------------- | ------ | ---- | ------------------------------------------------------------------------------------------------- |
| `documentType`   | string | いいえ | 照会する文書タイプ。                                                                              |
| `documentNumber` | string | いいえ | 照会する文書番号。スペースやドットを含めずに入力してください。                                    |
| `fullName`       | string | いいえ | documentType と documentNumber の代わりに、対象者または企業の氏名を直接指定できます。              |

### ユースケース

- **規制遵守:** 米国連邦規則のもとでの DEA 関連フラグの確認。
- **不正防止:** 規制薬物取締記録に関連するリスクの特定。
- **KYC および AML:** 医療、製薬、物流、金融プログラムを支援します。

### リクエスト

#### JavaScript

```javascript
import axios from "axios";

const options = {
  method: "GET",
  url: "https://api.verifik.co/v2/dea",
  params: { documentType: "CC", documentNumber: "80251972" },
  headers: {
    Accept: "application/json",
    Authorization: "jwt <tu_token>",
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
payload = ''
headers = {}
conn.request("GET", "/v2/dea?fullName=", payload, headers)
res = conn.getresponse()
data = res.read()
print(data.decode("utf-8"))
```

#### Swift

```swift
var request = URLRequest(url: URL(string: "https://api.verifik.co/v2/dea?fullName=")!,timeoutInterval: Double.infinity)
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

#### PHP

```php
<?php
require_once 'HTTP/Request2.php';
$request = new HTTP_Request2();
$request->setUrl('https://api.verifik.co/v2/dea?fullName=');
$request->setMethod(HTTP_Request2::METHOD_GET);
$request->setConfig(array(
  'follow_redirects' => TRUE
));
$request->setBody('');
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
```

### レスポンス

#### 200

```json
{
  "data": {
    "documentType": "CC",
    "documentNumber": "123456789",
    "fullName": "MATEO VERIFIK",
    "firstName": "MATEO",
    "lastName": "VERIFIK",
    "arrayName": ["MATEO", "VERIFIK"],
    "foundInDEA": true,
    "urlDEA": "https://www.dea.gov/fugitives/ismael-zambada-garcia"
  },
  "signature": {
    "dateTime": "June 28, 2022 11:41 AM",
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

### 注意事項

- 公開された DEA 参照が存在する場合、`foundInDEA` および任意の `urlDEA` を返します。
