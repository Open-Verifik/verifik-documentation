# メールで API キーを取得

> メール OTP をリクエストして確認し、JWT アクセストークンを取得します
> Canonical docs: https://docs.verifik.co/verifik-ja/authentication/api-key-access-via-email/

Verifik の JWT アクセストークンを、2 つのステップでプログラムから取得できます。登録済みアカウントのメールアドレス宛にワンタイムパスワード（OTP）をリクエストし、その OTP を確認して `accessToken` を受け取ります。

> **TIP: より早い方法: ダッシュボードから取得**
すでに Smart-Agent にサインインしていますか？[**Settings → API Keys**](https://ai.verifik.co/settings/api-key) で API トークンを直接作成またはコピーできます。

## ステップ 1: メール OTP をリクエストする

### エンドポイント

```
POST https://api.verifik.co/v2/projects/email-login
```

登録済みクライアントのメールアドレス宛に OTP の送信をリクエストします。

### ヘッダー

| 名前 | 値 |
| --- | --- |
| Accept | `application/json` |

### パラメータ

| 名前 | 型 | 必須 | 説明 |
| --- | --- | --- | --- |
| `email` | string | はい | OTP を受け取るクライアントのメールアドレス。 |

### リクエスト

#### cURL

```bash
curl -X POST "https://api.verifik.co/v2/projects/email-login?email=user@example.com" \
  -H "Accept: application/json"
```

#### Node.js

```javascript
import axios from "axios";

const { data } = await axios.post("https://api.verifik.co/v2/projects/email-login", null, {
  params: { email: "user@example.com" },
  headers: { Accept: "application/json" },
});
console.log(data);
```

#### PHP

```php
<?php
$ch = curl_init("https://api.verifik.co/v2/projects/email-login?email=user@example.com");
curl_setopt($ch, CURLOPT_HTTPHEADER, ["Accept: application/json"]);
curl_setopt($ch, CURLOPT_POST, true);
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
$response = curl_exec($ch);
curl_close($ch);
echo $response;
```

#### Python

```python
import requests

r = requests.post("https://api.verifik.co/v2/projects/email-login", params={"email": "user@example.com"}, headers={"Accept": "application/json"})
print(r.json())
```

#### Go

```go
package main

import ("net/http"; "fmt")

func main() {
    url := "https://api.verifik.co/v2/projects/email-login?email=user@example.com"
    req, _ := http.NewRequest("POST", url, nil)
    req.Header.Set("Accept", "application/json")
    resp, _ := http.DefaultClient.Do(req)
    defer resp.Body.Close()
    fmt.Println(resp.Status)
}
```

### レスポンス

#### 200

```json
{
  "data": {
    "status": "sent",
    "email": "user@example.com",
    "expiresAt": "2025-06-13T17:24:58.000Z"
  },
  "signature": {"message": "Certified by Verifik.co", "dateTime": "January 16, 2024 3:44 PM"},
  "id": "EML01"
}
```

#### 404

```json
{
  "code": "NotFound",
  "message": "invalid_email"
}
```

---

## ステップ 2: OTP を確認して JWT を受け取る

### エンドポイント

```
POST https://api.verifik.co/v2/projects/email-login/confirm
```

OTP を確認し、JWT アクセストークンを取得します。

### ヘッダー

| 名前 | 値 |
| --- | --- |
| Accept | `application/json` |

### パラメータ

| 名前 | 型 | 必須 | 説明 |
| --- | --- | --- | --- |
| `email` | string | はい | OTP のリクエストに使用したメールアドレス。 |
| `otp` | string | はい | メールで受け取った OTP。 |

### リクエスト

#### cURL

```bash
curl -X POST "https://api.verifik.co/v2/projects/email-login/confirm" \
  -H "Accept: application/json" \
  -H "Content-Type: application/json" \
  -d '{"email":"user@example.com","otp":"123456"}'
```

#### Node.js

```javascript
import axios from "axios";

const { data } = await axios.post("https://api.verifik.co/v2/projects/email-login/confirm", { email: "user@example.com", otp: "123456" }, { headers: { Accept: "application/json" } });
console.log(data);
```

#### PHP

```php
<?php
$ch = curl_init("https://api.verifik.co/v2/projects/email-login/confirm");
curl_setopt($ch, CURLOPT_HTTPHEADER, ["Accept: application/json", "Content-Type: application/json"]);
curl_setopt($ch, CURLOPT_POSTFIELDS, json_encode(["email"=>"user@example.com", "otp"=>"123456"]));
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
$response = curl_exec($ch);
curl_close($ch);
echo $response;
```

#### Python

```python
import requests

r = requests.post("https://api.verifik.co/v2/projects/email-login/confirm", json={"email": "user@example.com", "otp": "123456"}, headers={"Accept": "application/json"})
print(r.json())
```

#### Go

```go
package main

import ("bytes"; "net/http"; "fmt")

func main() {
    body := bytes.NewBufferString(`{"email":"user@example.com","otp":"123456"}`)
    req, _ := http.NewRequest("POST", "https://api.verifik.co/v2/projects/email-login/confirm", body)
    req.Header.Set("Accept", "application/json")
    req.Header.Set("Content-Type", "application/json")
    resp, _ := http.DefaultClient.Do(req)
    defer resp.Body.Close()
    fmt.Println(resp.Status)
}
```

### レスポンス

#### 200

```json
{
  "data": {
    "accessToken": "<jwt>",
    "tokenType": "bearer"
  }
}
```

#### 400

```json
{
  "message": "invalid_otp",
  "code": "ERROR"
}
```
