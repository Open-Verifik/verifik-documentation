# 아르헨티나 신원 검증

> Verifik KYC API로 아르헨티나 개인의 신원을 검증합니다. 공식 출처와 직접 연결되어 수 초 내에 개인 데이터를 확인합니다.
> Canonical docs: https://docs.verifik.co/verifik-ko/identity/argentina/

Verifik의 신원 확인 API는 공식 정부 데이터를 사용해 아르헨티나 국민을 인증할 수 있도록 합니다. KYC(Know Your Customer) 절차를 자동화하고, 사기를 예방하며, 규제 요구사항을 손쉽게 충족할 수 있도록 설계되었습니다.

사용자, 직원, 고객의 진짜 신원을 빠르고 안전하게 자동으로 확인해야 하는 비즈니스를 위해 만들어졌습니다.

## 이 API는 무엇을 검증합니까?

당사 API는 공식 기록과 직접 연결되어 다음을 검증합니다.

-   **성명 및 DNI 번호**: *Documento Nacional de Identidad*(DNI)를 지원합니다.
-   **신원 일치**: 제공된 이름이 DNI 번호와 일치하는지 확인합니다.

이러한 항목을 검증함으로써 거래 상대가 실존하며 유효한 문서를 보유하고 있음을 확신할 수 있고, 신원 도용 및 사기 위험을 크게 낮출 수 있습니다.

## API 레퍼런스

### 엔드포인트

```
GET https://api.verifik.co/v2/ar/cedula
```

**`documentType`** `DNIAR`와 **`documentNumber`**로 아르헨티나 신원을 검증합니다. **KYC** 및 **컴플라이언스**를 지원하는 신원 필드를 반환합니다.

### 헤더

| 이름          | 값                 |
| ------------- | ------------------ |
| Content-Type  | `application/json` |
| Authorization | `Bearer <token>`   |

### 매개변수

| 이름             | 형식   | 필수 | 설명                                       |
| ---------------- | ------ | ---- | ------------------------------------------ |
| `documentType`   | string | 예 | 문서 유형. 허용 값: `DNIAR`.          |
| `documentNumber` | string | 예 | 조회할 사람의 문서 번호(공백 없음).     |

### 요청

#### JavaScript

```javascript
import axios from 'axios';

const options = {
  method: 'GET',
  url: 'https://api.verifik.co/v2/ar/cedula',
  params: {documentType: 'DNIAR', documentNumber: '123456789'},
  headers: {
    Accept: 'application/json',
    Authorization: 'jwt <tu_token>'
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

headers = {
    'Accept': "application/json",
    'Authorization': "JWT token"
}

conn.request("GET", "/v2/ar/cedula?documentType=DNIAR&documentNumber=123456789", headers=headers)

res = conn.getresponse()
data = res.read()

print(data.decode("utf-8"))
```

#### PHP

```php
<?php

$client = new \GuzzleHttp\Client();

$response = $client->request('GET', 'https://api.verifik.co/v2/ar/cedula?documentType=DNIAR&documentNumber=123456789', [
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

let request = NSMutableURLRequest(url: NSURL(string: "https://api.verifik.co/v2/ar/cedula?documentType=DNIAR&documentNumber=123456789")! as URL,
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

### 응답

#### 200

```json
{
  "data": {
    "documentType": "CCAR",
    "documentNumber": "123456789",
    "fullName": "MATEO VERIFIK",
    "firstName": "MATEO",
    "lastName": "VERIFIK",
    "arrayName": [
      "MATEO",
      "VERIFIK"
    ]
  },
  "signature": {
    "dateTime": "April 11, 2023 12:25 PM",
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

#### 409 (Invalid Type)

```json
{
    "code": "MissingParameter",
    "message": "documentType must be one of: [DNIAR]"
}
```

---

## 일반적인 사용 사례

-   **핀테크 및 은행**: 계좌 개설 또는 대출 신청 시 즉시 신원을 검증합니다.
-   **전자상거래 및 배송**: 사용자와 배송 기사를 활성화하기 전에 인증합니다.
-   **HR 및 채용**: 채용 워크플로의 일부로 후보자 문서를 검증합니다.
-   **보험 및 헬스케어**: 보험 발급 또는 혜택 제공 전에 신원을 확인합니다.

## 공식 출처 및 신뢰성

아르헨티나 공식 정부 출처와 직접 연결하여 검증되고 최신 정보를 제공합니다.
모든 조회는 엄격한 보안 및 규제 기준에 따라 처리됩니다.

## 주요 이점

-   **자동화된 컴플라이언스**: 사용자 경험을 해치지 않고 KYC 검사를 간소화하여 사기를 예방합니다.
-   **즉시 결과**: 수 초 내에 검증을 처리하여 실시간 디지털 온보딩에 적합합니다.
-   **신뢰할 수 있는 데이터**: 공식 기록에서 직접 가져온 데이터를 사용합니다.
-   **쉬운 통합**: REST API 또는 호환 SDK를 통해 쉽게 연결할 수 있습니다.

## 컴플라이언스 및 보안

데이터 안전을 최우선으로 합니다. Verifik은 고급 암호화(HTTPS/TLS 1.3)와 엄격한 개인정보 관리 기준을 사용하여 기밀성을 보장합니다.
서비스는 24/7 가용성을 모니터링하며, 팀 접근을 안전하게 유지하는 역할 기반 액세스 제어를 제공합니다.

## Verifik 소개

Verifik은 라틴 아메리카 전역에서 신원 확인, 컴플라이언스, 사기 방지를 위한 선도 플랫폼입니다.
당사 API는 KYC, KYB, AML 및 생체 인증 프로세스를 자동화하여 기업을 콜롬비아, 멕시코, 페루, 칠레, 우루과이, 아르헨티나 등의 공식 데이터 소스와 연결합니다.
