# Europol 身元照会

> Europol の犯罪記録データベースに対するリアルタイム照会サービス。文書タイプと文書番号、または氏名を指定することで、Europol のシステム内のエントリと一致するかを確認できます。
> Canonical docs: https://docs.verifik.co/verifik-ja/background-check/international/europol-background-check/

## API リファレンス

### エンドポイント

```
https://api.verifik.co/v2/europol
```

`documentType` と `documentNumber`、または `fullName` 単独で、Europol の犯罪記録データをリアルタイムに照会します。レスポンスでは該当の有無を示し、該当する場合は Europol への直接参照 URL が含まれることがあります。

**注:** 日付（生年月日や発行日）は `dd/mm/yyyy` 形式で指定してください。

### ヘッダー

| 名前          | 値                 |
| ------------- | ------------------ |
| Content-Type  | `application/json` |
| Authorization | `Bearer <token>`   |

### パラメーター

> **INFO**
対応する **文書タイプ** とそれぞれの必須パラメーターの一覧については、[文書タイプ](/background-check/document-types) ガイドをご参照ください。

| 名前             | 型     | 必須   | 説明                                                                                              |
| ---------------- | ------ | ------ | ------------------------------------------------------------------------------------------------- |
| `documentType`   | string | いいえ | 照会する文書タイプ。                                                                              |
| `documentNumber` | string | いいえ | 照会する文書番号。スペースやドットを含めずに入力してください。                                    |
| `fullName`       | string | いいえ | documentType と documentNumber の代わりに、対象者または企業の氏名を直接指定できます。              |

### ユースケース

- **不正防止:** 機微な取引の前に、Europol の犯罪データベースで指摘された個人を特定します。
- **本人確認:** 提示された個人情報が正当であることを検証します。
- **コンプライアンス:** 銀行・金融・不動産における KYC および AML チェックを支援します。

### リクエスト

#### JavaScript

```javascript
import axios from "axios";

const options = {
  method: "GET",
  url: "https://api.verifik.co/v2/europol",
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

headers = {
    'Accept': "application/json",
    'Authorization': "JWT token"
}

conn.request("GET", "/v2/europol?fullName=Mateo%20Verifik", headers=headers)

res = conn.getresponse()
data = res.read()

print(data.decode("utf-8"))
```

#### PHP

```php
<?php

$client = new \GuzzleHttp\Client();

$response = $client->request('GET', 'https://api.verifik.co/v2/europol?fullName=Mateo Verifik', [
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

let request = NSMutableURLRequest(url: NSURL(string: "https://api.verifik.co/v2/europol?fullName=Mateo%20Verifik")! as URL,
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
    "foundInEuropol": true,
    "urlEuropol": "https://eumostwanted.eu/es#/es/node/162"
  },
  "signature": {
    "dateTime": "June 28, 2022 12:40 PM",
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

### 注意事項

- **Europol データベース照会**: 文書ベースまたは氏名ベースの照会に対応します。
- **マッチ検出**: 該当時には Europol への直接 URL が含まれる場合があります。
- **構造化されたレスポンス**: 統合に適しており、上記のとおり JavaScript、Python、PHP、Swift のサンプルをサポートします。
