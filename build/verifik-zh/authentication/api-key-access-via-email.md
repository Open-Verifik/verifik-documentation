# 通过邮箱获取 API 密钥

> 请求并确认邮箱 OTP，以获取您的 JWT 访问令牌
> Canonical docs: https://docs.verifik.co/verifik-zh/authentication/api-key-access-via-email/

通过两个步骤以编程方式获取 Verifik JWT 访问令牌：先请求将一次性密码（OTP）发送到您账户的注册邮箱，然后确认 OTP 以获取您的 `accessToken`。

> **TIP: 通过控制台的更快方式**
已登录 Smart-Agent？您可以直接在 [**Settings → API Keys**](https://ai.verifik.co/settings/api-key) 中创建或复制 API 令牌。

## 步骤 1：请求邮箱 OTP

### 端点

```
POST https://api.verifik.co/v2/projects/email-login
```

请求将 OTP 发送到已注册的客户邮箱。

### 请求头

| 姓名 | 值 |
| --- | --- |
| Accept | `application/json` |

### 参数

| 姓名 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| `email` | string | 是 | 用于接收 OTP 的客户邮箱。 |

### 请求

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

### 响应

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

## 步骤 2：确认 OTP 并接收 JWT

### 端点

```
POST https://api.verifik.co/v2/projects/email-login/confirm
```

确认 OTP 并获取 JWT 访问令牌。

### 请求头

| 姓名 | 值 |
| --- | --- |
| Accept | `application/json` |

### 参数

| 姓名 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| `email` | string | 是 | 请求 OTP 时使用的邮箱。 |
| `otp` | string | 是 | 通过邮件收到的 OTP。 |

### 请求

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

### 响应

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
