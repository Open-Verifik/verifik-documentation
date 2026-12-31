# 전화번호로 API 키 받기

> SMS 또는 WhatsApp 전화 OTP 인증을 통해 Verifik JWT 액세스 토큰을 프로그래밍 방식으로 발급받으세요.
> Canonical docs: https://docs.verifik.co/verifik-ko/authentication/api-key-access-via-phone/

두 단계로 Verifik JWT 액세스 토큰을 프로그래밍 방식으로 발급받으세요. 등록된 계정 전화번호로 일회용 비밀번호(OTP)를 요청한 다음, OTP를 확인하여 Bearer JWT를 받습니다.

> **TIP: 대시보드를 통한 더 빠른 방법**
이미 Smart-Agent에 로그인하셨나요? [**Settings → API Keys**](https://ai.verifik.co/settings/api-key)에서 바로 API 토큰을 만들거나 복사할 수 있습니다.

## 1단계: 전화 OTP 요청

### 엔드포인트

```
POST https://api.verifik.co/v2/projects/phone-login
```

전화번호가 등록된 Verifik 고객 계정의 것인지 확인하기 위해 일회용 비밀번호(OTP)를 전송합니다.

### 헤더

| 이름          | 값              |
| ------------- | ------------------ |
| Content-Type  | `application/json` |

### 매개변수

| 이름           | 유형   | 필수 | 설명                                    |
| -------------- | ------ | -------- | ---------------------------------------------- |
| `countryCode`  | string | 예      | 전화번호의 국가 번호             |
| `phone`        | number | 예      | 전화번호                                   |
| `type`         | string | 예      | 요청 유형. 인증에는 "login"을 사용하세요 |

### 요청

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

### 응답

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

## OTP 확인

### 엔드포인트

```
https://api.verifik.co/v2/projects/phone-login/confirm
```

OTP 확인 서비스는 제출된 OTP가 전화로 전송된 OTP와 일치하는지 검증하여 Verifik 계정에 "login"하는 것을 목적으로 합니다. 응답으로 액세스 토큰을 받으며, 사용자는 이를 조회에 사용할 수 있습니다.

### 매개변수

| 이름           | 유형   | 필수 | 설명                                    |
| -------------- | ------ | -------- | ---------------------------------------------- |
| `countryCode`  | string | 예      | 전화번호의 국가 번호             |
| `phone`        | number | 예      | 전화번호                                   |
| `otp`          | string | 예      | 전화로 받은 일회용 비밀번호           |

### 요청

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

### 응답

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

### 기능

-   **전화 인증**: 전화번호와 OTP 인증으로 로그인
-   **OTP 생성**: WhatsApp/SMS로 전송되는 안전한 일회용 비밀번호
-   **토큰 생성**: 인증 성공 시 30일간 유효한 액세스 토큰 발급
-   **구조화된 응답**: 연동하기 쉬운 정리된 데이터 형식
-   **다양한 프로그래밍 언어**: JavaScript, Python, PHP, Swift 지원
-   **오류 처리**: 다양한 시나리오에 대한 포괄적인 오류 응답

**참고**: 이 방법으로 생성한 토큰은 성공 응답을 받은 시점부터 30일간 유효합니다. Verifik은 액세스 토큰의 관리에 대해 책임지지 않습니다. 예기치 않은 사용량 문제를 피하려면 누가 또는 무엇이 토큰을 사용하는지 신중하게 결정하시기 바랍니다.
