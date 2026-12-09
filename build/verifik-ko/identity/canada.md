# 캐나다 운전면허 검증

> Verifik의 KYC API로 캐나다 운전면허를 검증합니다. 공식 출처와 직접 연결되어 수 초 내에 면허 데이터를 확인합니다.
> Canonical docs: https://docs.verifik.co/verifik-ko/identity/canada/

Verifik의 운전면허 검증 API는 정부 공식 데이터를 활용해 캐나다 운전면허의 진위를 확인할 수 있도록 합니다. KYC(Know Your Customer) 절차를 자동화하고, 사기를 예방하며, 규제 요구사항을 손쉽게 충족할 수 있도록 설계되었습니다.

온타리오주(州)에서 발급된 운전면허의 유효성을 빠르고 안전하게 자동으로 확인해야 하는 비즈니스를 위해 만들어졌습니다.

## 이 API는 무엇을 검증합니까?

당사의 API는 공식 기록과 직접 연결되어 다음을 검증합니다.

-   **운전면허 번호**: 운전면허 번호의 진위를 확인합니다.
-   **면허 상태**: 현재 면허가 유효한지 확인합니다.

이러한 항목을 검증함으로써 운전면허가 진본이며 유효함을 확신할 수 있고, 사기 위험을 크게 낮출 수 있습니다.

캐나다 신원 검증 서비스는 온타리오주의 운전면허 검증을 포함합니다. 본 서비스를 통해 온타리오주에서 발급된 운전면허의 진위와 유효성을 확인할 수 있습니다.

## 지원되는 주

| 주(州)               | 엔드포인트                                  | 설명                                                           |
|----------------------|---------------------------------------------|----------------------------------------------------------------|
| **온타리오**         | `/v2/ca/ontario/driver-license`             | 문서 번호로 온타리오 운전면허를 검증합니다.                    |

## 온타리오 운전면허

### 엔드포인트

```
GET https://api.verifik.co/v2/ca/ontario/driver-license
```

온타리오 운전면허 서비스는 캐나다 온타리오주에서 발급된 운전면허에 대한 핵심 정보를 신속하게 조회할 수 있도록 합니다. 문서 번호를 제공하면 면허 상태와 관련 검증 번호 등 상세 정보를 확인할 수 있습니다.

본 서비스를 활용해 온타리오 운전면허의 진위와 유효성을 효율적으로 검증할 수 있습니다. 신원 확인이나 규제 목적의 면허 유효성 확인에 적합한 정확하고 최신의 면허 정보를 제공합니다.

### 헤더(Headers)

| 이름           | 값                  |
| -------------- | ------------------- |
| Content-Type   | `application/json`  |
| Authorization  | `Bearer <token>`    |

### 매개변수(Parameters)

| 이름             | 형식    | 필수 | 설명                                                                            | 예시                |
| ---------------- | ------- | ---- | ------------------------------------------------------------------------------- | ------------------- |
| `documentNumber` | string  | **예** | 조회할 운전면허 번호. 모든 데이터는 면허에 표기된 그대로 입력해야 합니다. | `S123456789123456`  |

### 요청(Request)

#### JavaScript

```javascript
import axios from 'axios';

const options = {
  method: 'GET',
  url: 'https://api.verifik.co/v2/ca/ontario/driver-license',
  params: {
    documentNumber: 'S123456789123456'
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
import requests

url = "https://api.verifik.co/v2/ca/ontario/driver-license?documentNumber=S123456789123456"

payload = {}
headers = {}

response = requests.request("GET", url, headers=headers, data=payload)

print(response.text)
```

#### PHP

```php
<?php
require_once 'HTTP/Request2.php';
$request = new HTTP_Request2();
$request->setUrl('https://api.verifik.co/v2/ca/ontario/driver-license?documentNumber=S123456789123456');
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
var request = URLRequest(url: URL(string: "https://api.verifik.co/v2/ca/ontario/driver-license?documentNumber=S123456789123456")!,timeoutInterval: Double.infinity)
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

## 응답 예시

#### 200 - 온타리오

```json
{
  "data": {
    "documentNumber": "S123456789123456",
    "licenceStatus": "Valid",
    "verificationNumber": "123V5"
  },
  "signature": {
    "dateTime": "March 12, 2024 3:47 PM",
    "message": "Certified by Verifik.co"
  },
  "id": "8X9FD"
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

## 일반적인 활용 사례

-   **핀테크 및 은행**: 계좌 개설 또는 대출 신청 시 즉시 운전면허를 검증합니다.
-   **승차 공유 및 배달**: 플랫폼에 활성화되기 전에 운전자의 신원을 확인합니다.
-   **인사 및 채용**: 채용 절차의 일환으로 운전 자격을 검증합니다.
-   **보험 및 자동차**: 보험 가입 또는 보험금 처리 전에 운전면허 유효성을 확인합니다.

## 공식 출처와 신뢰성

캐나다 온타리오주 공식 면허 발급 시스템과 직접 연결되어 검증되고 최신 상태의 정보를 제공합니다.
모든 조회는 보안 및 규제 표준을 엄격히 준수하여 처리됩니다.

## 주요 이점

-   **자동화된 컴플라이언스**: 사용자 경험을 해치지 않으면서 검증 점검을 자동화하고 사기를 방지합니다.
-   **즉각적인 결과**: 수 초 내에 검증을 처리하므로 실시간 디지털 온보딩에 적합합니다.
-   **신뢰할 수 있는 데이터**: 주(州) 공식 기록을 출처로 하는 데이터를 사용합니다.
-   **간편한 통합**: REST API 또는 호환 SDK를 통해 손쉽게 연결할 수 있습니다.

## 컴플라이언스와 보안

Verifik은 데이터 안전을 최우선으로 합니다. 고급 암호화(HTTPS/TLS 1.3)와 엄격한 개인정보 관리 표준을 사용해 기밀성을 보장합니다.
서비스는 24/7 가용성 모니터링을 적용하고, 팀 접근 제어를 위해 역할 기반 접근 제어를 제공합니다.

## Verifik 소개

Verifik은 라틴아메리카 및 북미 지역에서 신원 확인, 컴플라이언스, 사기 예방을 제공하는 선도적인 플랫폼입니다.
저희 API는 KYC, KYB, AML, 생체 인증 절차를 자동화하며, 콜롬비아, 멕시코, 페루, 칠레, 우루과이, 아르헨티나, 브라질, 캐나다 및 그 외 지역의 공식 데이터 소스와 비즈니스를 연결합니다.
