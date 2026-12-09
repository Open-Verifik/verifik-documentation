# 🇨🇱 칠레 — 기업 검증

> RUT로 칠레 기업을 조회합니다. 공식 등기소 데이터 기반의 법인명, 사업 분류, 활동, 승인된 서비스 라인을 제공해 KYB 및 공급업체 실사에 활용할 수 있습니다.
> Canonical docs: https://docs.verifik.co/verifik-ko/business-validation/chilean/

Verifik의 기업 검증 API는 정부 공식 데이터를 활용해 칠레 기업의 진위를 확인할 수 있도록 합니다. KYB(Know Your Business) 절차를 자동화하고 사기를 방지하며 규제 요구사항을 손쉽게 충족할 수 있도록 설계되었습니다.

기업, 파트너, 공급업체의 적법성을 빠르고 안전하게 자동으로 확인해야 하는 비즈니스를 위해 만들어졌습니다.

본 서비스는 문서 종류와 번호를 입력해 칠레 기업 정보를 조회할 수 있게 합니다. 응답에는 회사명, 사업 분류, 하위 분류, 경제 활동이 포함되며, 해당 기업이 활동을 승인받은 서비스 목록도 함께 제공됩니다.

### 엔드포인트

```
https://api.verifik.co/v2/cl/company
```

RUT로 칠레 기업을 조회합니다. 공식 등기소 데이터 기반의 법인명, 사업 분류, 활동, 승인된 서비스 라인을 제공해 KYB 및 공급업체 실사에 활용할 수 있습니다.

### 헤더(Headers)

| 이름           | 값                  |
| -------------- | ------------------- |
| Accept         | `application/json`  |
| Authorization  | `Bearer <token>`    |

### 매개변수(Parameters)

| 이름             | 형식    | 필수 | 설명                                                                                                            | 예시          |
| ---------------- | ------- | ---- | --------------------------------------------------------------------------------------------------------------- | ------------- |
| `documentType`   | string  | **예** | 문서 종류. 허용 값: RUT.                                                                                        | `RUT`         |
| `documentNumber` | string  | **예** | 조회할 기업의 RUT. 원문 문서 규정에 따라 점과 하이픈을 포함해 입력합니다.                                       | `33516727409` |

### 요청(Request)

#### JavaScript

```javascript
import axios from 'axios';

const options = {
  method: 'GET',
  url: 'https://api.verifik.co/v2/cl/company',
  params: {
    documentType: 'RUT',
    documentNumber: '212957739'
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
    'Accept': 'application/json',
    'Authorization': 'Bearer <your_token>'
}
conn.request("GET", "/v2/cl/company?documentType=RUT&documentNumber=212957739", payload, headers)
res = conn.getresponse()
data = res.read()
print(data.decode("utf-8"))
```

#### PHP

```php
<?php
require_once 'HTTP/Request2.php';
$request = new HTTP_Request2();
$request->setUrl('https://api.verifik.co/v2/cl/company?documentType=RUT&documentNumber=212957739');
$request->setMethod(HTTP_Request2::METHOD_GET);
$request->setHeader('Accept', 'application/json');
$request->setHeader('Authorization', 'Bearer <your_token>');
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
var request = URLRequest(url: URL(string: "https://api.verifik.co/v2/cl/company?documentType=RUT&documentNumber=212957739")!,
                         timeoutInterval: Double.infinity)
request.httpMethod = "GET"
request.setValue("application/json", forHTTPHeaderField: "Accept")
request.setValue("Bearer <your_token>", forHTTPHeaderField: "Authorization")

let task = URLSession.shared.dataTask(with: request) { data, response, error in
  guard let data = data else {
    print(String(describing: error))
    return
  }
  print(String(data: data, encoding: .utf8)!)
}

task.resume()
```

### 응답(Response)

#### 200

```json
{
  "data": {
    "activities": "Contribuyente presenta Inicio de Actividades: SI",
    "currentEconomicActivities": [
      {
        "activity": "ELABORACION DE PRODUCTOS DE PANADERIA Y PASTELERIA",
        "code": "107100",
        "category": "Primera",
        "affectIVA": "Si",
        "date": "05-09-2014"
      },
      {
        "activity": "VENTA AL POR MENOR DE ALIMENTOS EN COMERCIOS ESPECIALIZADOS (ALMACENES",
        "code": "472101",
        "category": "Primera",
        "affectIVA": "Si",
        "date": "05-09-2014"
      }
    ],
    "documentNumber": "76409396",
    "documentType": "RUT",
    "fullRUT": "76409396-8",
    "name": "PANADERIA R&M SPA",
    "stampedDocuments": [],
    "startDate": "05-09-2014"
  },
  "signature": {
    "dateTime": "September 4, 2023 3:07 PM",
    "message": "Certified by Verifik.co"
  },
  "id": "azbnj"
}
```

#### 404

```json
{
  "code": "NotFound",
  "message": "No existe contribuyente asociado a la CUIT ingresada"
}
```

#### 409

```json
{
  "code": "MissingParameter",
  "message": "missing documentType\n. missing documentNumber\n"
}
```
```json
{
  "code": "MissingParameter",
  "message": "documentType must be one of: [RUT]"
}
```

#### 409 — 검증 오류

```json
{
  "code": "MissingParameter",
  "message": "documentType must be one of: [RUT]"
}
```

---

## 이 API는 무엇을 검증합니까?

당사의 API는 공식 기록과 직접 연결되어 다음을 검증합니다.

-   **회사명 및 RUT 번호**: *Rol Único Tributario*(RUT)를 지원합니다.
-   **기업 정보**: 회사명, 경제 활동, 사업 분류, 승인 정보를 반환합니다.
-   **경제 활동**: 코드, 분류, IVA(부가세) 적용 여부, 일자가 포함된 상세 경제 활동 정보를 제공합니다.
-   **회사 일치 여부**: 입력된 기업 정보가 RUT 번호와 일치하는지 확인합니다.

이러한 항목을 검증함으로써 거래 상대 기업이 실재하며 정상 등록된 기업임을 확신할 수 있고, 사기 위험을 크게 낮추는 동시에 컴플라이언스를 확보할 수 있습니다.

## 일반적인 활용 사례

-   **B2B 온보딩**: 파트너 또는 공급업체 등록 시 즉시 기업을 검증합니다.
-   **금융 서비스**: 계좌 개설 또는 거래 처리 전에 기업의 진위를 확인합니다.
-   **컴플라이언스 및 실사**: KYC/KYB 워크플로우의 일환으로 기업 정보를 검증합니다.
-   **이커머스 및 마켓플레이스**: 입점을 허용하기 전에 기업의 적법성을 확인합니다.

## 공식 출처와 신뢰성

칠레 정부 공식 데이터 소스와 직접 연결되어 검증되고 최신 상태의 정보를 제공합니다.
모든 조회는 보안 및 규제 표준을 엄격히 준수하여 처리됩니다.

## 주요 이점

-   **자동화된 컴플라이언스**: 거래 파트너에게 마찰을 더하지 않으면서 KYB 점검을 자동화하고 사기를 방지합니다.
-   **즉각적인 결과**: 수 초 내에 검증을 처리하므로 실시간 비즈니스 온보딩에 적합합니다.
-   **신뢰할 수 있는 데이터**: 공식 기록을 직접 참조한 데이터를 사용합니다.
-   **간편한 통합**: REST API 또는 호환 SDK를 통해 손쉽게 연결할 수 있습니다.

## 컴플라이언스와 보안

Verifik은 데이터 안전을 최우선으로 합니다. 고급 암호화(HTTPS/TLS 1.3)와 엄격한 개인정보 관리 표준을 사용해 기밀성을 보장합니다.
서비스는 24/7 가용성 모니터링을 적용하고, 팀 접근 제어를 위해 역할 기반 접근 제어를 제공합니다.

## Verifik 소개

Verifik은 라틴아메리카 전역에서 신원 확인, 컴플라이언스, 사기 예방을 제공하는 선도적인 플랫폼입니다.
저희 API는 KYC, KYB, AML, 생체 인증 절차를 자동화하며, 콜롬비아, 멕시코, 페루, 칠레, 우루과이, 아르헨티나, 브라질 및 그 외 지역의 공식 데이터 소스와 비즈니스를 연결합니다.
