# 이메일로 API 키 받기

> 이메일 OTP를 요청하고 확인하여 JWT 액세스 토큰을 발급받으세요
> Canonical docs: https://docs.verifik.co/verifik-ko/authentication/api-key-access-via-email/

두 단계로 Verifik JWT 액세스 토큰을 프로그래밍 방식으로 발급받으세요. 등록된 계정 이메일로 일회용 비밀번호(OTP)를 요청한 다음, OTP를 확인하여 `accessToken`을 받습니다.

> **TIP: 대시보드를 통한 더 빠른 방법**
이미 Smart-Agent에 로그인하셨나요? [**Settings → API Keys**](https://ai.verifik.co/settings/api-key)에서 바로 API 토큰을 만들거나 복사할 수 있습니다.

## 1단계: 이메일 OTP 요청

### 엔드포인트

```
POST https://api.verifik.co/v2/projects/email-login
```

등록된 고객 이메일로 OTP 전송을 요청합니다.

### 헤더

| 이름 | 값 |
| --- | --- |
| Accept | `application/json` |

### 매개변수

| 이름 | 유형 | 필수 | 설명 |
| --- | --- | --- | --- |
| `email` | string | 예 | OTP를 받을 고객 이메일. |

### 요청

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

### 응답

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

## 2단계: OTP 확인 및 JWT 수신

### 엔드포인트

```
POST https://api.verifik.co/v2/projects/email-login/confirm
```

OTP를 확인하고 JWT 액세스 토큰을 발급받습니다.

### 헤더

| 이름 | 값 |
| --- | --- |
| Accept | `application/json` |

### 매개변수

| 이름 | 유형 | 필수 | 설명 |
| --- | --- | --- | --- |
| `email` | string | 예 | OTP 요청에 사용한 이메일. |
| `otp` | string | 예 | 이메일로 받은 OTP. |

### 요청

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

### 응답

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
