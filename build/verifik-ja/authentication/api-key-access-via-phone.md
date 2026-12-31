# 電話番号で API キーを取得

> SMS または WhatsApp による電話番号の OTP 認証で、Verifik の JWT アクセストークンをプログラムから取得します。
> Canonical docs: https://docs.verifik.co/verifik-ja/authentication/api-key-access-via-phone/

Verifik の JWT アクセストークンを、2 つのステップでプログラムから取得できます。登録済みアカウントの電話番号宛にワンタイムパスワード（OTP）をリクエストし、その OTP を確認して Bearer JWT を受け取ります。

> **TIP: より早い方法: ダッシュボードから取得**
すでに Smart-Agent にサインインしていますか？[**Settings → API Keys**](https://ai.verifik.co/settings/api-key) で API トークンを直接作成またはコピーできます。

## ステップ 1: 電話番号の OTP をリクエストする

### エンドポイント

```
POST https://api.verifik.co/v2/projects/phone-login
```

電話番号が登録済みの Verifik クライアントアカウントのものであることを確認するため、ワンタイムパスワード（OTP）を送信します。

### ヘッダー

| 名前          | 値              |
| ------------- | ------------------ |
| Content-Type  | `application/json` |

### パラメータ

| 名前           | 型   | 必須 | 説明                                    |
| -------------- | ------ | -------- | ---------------------------------------------- |
| `countryCode`  | string | はい      | 電話番号の国番号             |
| `phone`        | number | はい      | 電話番号                                   |
| `type`         | string | はい      | リクエストの種類。認証には "login" を使用します |

### リクエスト

#### JavaScript

```javascript
import axios from 'axios';

const options = {
  method: 'POST',
  url: 'https://api.verifik.co/v2/projects/phone-login',
  headers: {
    'Content-Type': 'application/json'
  },
  data: {
    countryCode: '+1',
    phone: 1234566663,
    type: 'login'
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
import json

conn = http.client.HTTPSConnection("api.verifik.co")

payload = json.dumps({
    "countryCode": "+1",
    "phone": 1234566663,
    "type": "login"
})

headers = {
    'Content-Type': 'application/json'
}

conn.request("POST", "/v2/projects/phone-login", payload, headers)

res = conn.getresponse()
data = res.read()

print(data.decode("utf-8"))
```

#### Swift

```swift
import Foundation

let headers = [
  "Content-Type": "application/json"
]

let parameters = [
    "countryCode": "+1",
    "phone": 1234566663,
    "type": "login"
] as [String : Any]

let postData = try JSONSerialization.data(withJSONObject: parameters, options: [])

let request = NSMutableURLRequest(url: NSURL(string: "https://api.verifik.co/v2/projects/phone-login")! as URL,
                                        cachePolicy: .useProtocolCachePolicy,
                                    timeoutInterval: 10.0)
request.httpMethod = "POST"
request.allHTTPHeaderFields = headers
request.httpBody = postData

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

#### PHP

```php
<?php

$client = new \GuzzleHttp\Client();

$response = $client->request('POST', 'https://api.verifik.co/v2/projects/phone-login', [
  'headers' => [
    'Content-Type' => 'application/json',
  ],
  'json' => [
    'countryCode' => '+1',
    'phone' => 1234566663,
    'type' => 'login'
  ]
]);

echo $response->getBody();
```

### レスポンス

#### 200

```json
{
    "data": {
        "client": "613375a1eab2fe08527f81e2",
        "project": "6266193db77ccc8111730c90",
        "projectFlow": "658ed28b0990f300134d7b78",
        "status": "sent",
        "countryCode": "+1",
        "phone": "1234566663",
        "phoneGateway": "whatsapp",
        "otp": "$2a$10$fdoxDgtv6J7E4nnZoCORSOiUbpCGOOE5JWghrvAUNZIoX5h81zJLq",
        "expiresAt": "2024-05-29T03:51:26.000Z",
        "phoneData": {
            "title": "Verifik Client"
        },
        "type": "login",
        "redirectUrl": "https://verifik.co",
        "requires2FA": false,
        "language": "en",
        "_id": "6656a3e6eb43abfd7146abb6",
        "updatedAt": "2024-05-29T03:41:27.009Z",
        "createdAt": "2024-05-29T03:41:27.009Z",
        "__v": 0,
        "new": true,
        "providerConfirmation": {}
    },
    "signature": {
        "dateTime": "May 29, 2024 3:41 AM",
        "message": "Certified by Verifik.co"
    },
    "id": "Y0628"
}
```

#### 400

```json
{
    "code": "BadRequest",
    "message": "Invalid phone number format.",
    "signature": {
        "dateTime": "August 31, 2022 3:24 PM",
        "message": "Certified by Verifik.co"
    }
}
```

#### 409

```json
{
    "code": "MissingParameter",
    "message": "missing countryCode\n. missing phone\n. missing type\n"
}
```

## OTP の確認

### エンドポイント

```
https://api.verifik.co/v2/projects/phone-login/confirm
```

OTP 確認サービスは、入力された OTP が電話に送信されたものと一致することを検証し、Verifik アカウントへの "login" を行うためのものです。レスポンスとしてアクセストークンが返され、ユーザーはこれを照会に使用できます。

### パラメータ

| 名前           | 型   | 必須 | 説明                                    |
| -------------- | ------ | -------- | ---------------------------------------------- |
| `countryCode`  | string | はい      | 電話番号の国番号             |
| `phone`        | number | はい      | 電話番号                                   |
| `otp`          | string | はい      | 電話で受け取ったワンタイムパスワード           |

### リクエスト

#### JavaScript

```javascript
import axios from 'axios';

const options = {
  method: 'POST',
  url: 'https://api.verifik.co/v2/projects/phone-login/confirm',
  headers: {
    'Content-Type': 'application/json'
  },
  data: {
    countryCode: '+1',
    phone: 1234566663,
    otp: '123456'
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
import json

conn = http.client.HTTPSConnection("api.verifik.co")

payload = json.dumps({
    "countryCode": "+1",
    "phone": 1234566663,
    "otp": "123456"
})

headers = {
    'Content-Type': 'application/json'
}

conn.request("POST", "/v2/projects/phone-login/confirm", payload, headers)

res = conn.getresponse()
data = res.read()

print(data.decode("utf-8"))
```

#### Swift

```swift
import Foundation

let headers = [
  "Content-Type": "application/json"
]

let parameters = [
    "countryCode": "+1",
    "phone": 1234566663,
    "otp": "123456"
] as [String : Any]

let postData = try JSONSerialization.data(withJSONObject: parameters, options: [])

let request = NSMutableURLRequest(url: NSURL(string: "https://api.verifik.co/v2/projects/phone-login/confirm")! as URL,
                                        cachePolicy: .useProtocolCachePolicy,
                                    timeoutInterval: 10.0)
request.httpMethod = "POST"
request.allHTTPHeaderFields = headers
request.httpBody = postData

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

#### PHP

```php
<?php

$client = new \GuzzleHttp\Client();

$response = $client->request('POST', 'https://api.verifik.co/v2/projects/phone-login/confirm', [
  'headers' => [
    'Content-Type' => 'application/json',
  ],
  'json' => [
    'countryCode' => '+1',
    'phone' => 1234566663,
    'otp' => '123456'
  ]
]);

echo $response->getBody();
```

### レスポンス

#### 200

```json
{
    "data": {
        "accessToken": "eyJhbGcpXVCJ9.eyJjbGllbnR...JZCIYiUzNjEaIWxYShWeBaRs",
        "tokenType": "bearer"
    }
}
```

#### 400

```json
{
    "code": "BadRequest",
    "message": "Invalid OTP code.",
    "signature": {
        "dateTime": "August 31, 2022 3:24 PM",
        "message": "Certified by Verifik.co"
    }
}
```

#### 409

```json
{
    "code": "MissingParameter",
    "message": "missing countryCode\n. missing phone\n. missing otp\n"
}
```

### 機能

-   **電話番号認証**: 電話番号と OTP 認証でログイン
-   **OTP の生成**: 安全なワンタイムパスワードを WhatsApp/SMS で送信
-   **トークンの生成**: 認証に成功すると、30 日間有効なアクセストークンを発行
-   **構造化されたレスポンス**: 連携しやすい整理されたデータ形式
-   **複数のプログラミング言語**: JavaScript、Python、PHP、Swift に対応
-   **エラー処理**: さまざまなケースに対応した詳細なエラーレスポンス

**注**: この方法で生成されたトークンは、成功レスポンスを受け取った時点から 30 日間有効です。Verifik はアクセストークンの取り扱いについて責任を負いません。意図しない消費を避けるため、誰が、または何がトークンを使用するのかを慎重に判断することをお勧めします。
