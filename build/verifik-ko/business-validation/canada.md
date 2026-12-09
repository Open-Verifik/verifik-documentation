# 캐나다 기업 검증

> Verifik의 KYB API로 캐나다 기업을 검증합니다. 공식 출처와 직접 연결되어 수 초 내에 기업 데이터를 확인합니다.
> Canonical docs: https://docs.verifik.co/verifik-ko/business-validation/canada/

Verifik의 기업 검증 API는 정부 공식 데이터를 활용해 캐나다 기업의 진위를 확인할 수 있도록 합니다. KYB(Know Your Business) 절차를 자동화하고 사기를 방지하며 규제 요구사항을 손쉽게 충족할 수 있도록 설계되었습니다.

기업, 파트너, 공급업체의 적법성을 빠르고 안전하게 자동으로 확인해야 하는 비즈니스를 위해 만들어졌습니다.

## 이 API는 무엇을 검증합니까?

당사의 API는 공식 기록과 직접 연결되어 다음을 검증합니다.

-   **회사명 및 사업자 번호**: 캐나다 기업 등기소를 회사명과 주(州) 단위로 조회할 수 있습니다.
-   **기업 정보**: 회사명, 사업자 번호, 사업 형태, 상태, 등록 정보, 주소를 반환합니다.
-   **회사 일치 여부**: 입력된 기업 정보가 등기소 기록과 일치하는지 확인합니다.

이러한 항목을 검증함으로써 거래 상대 기업이 실재하며 정상 등록된 기업임을 확신할 수 있고, 사기 위험을 크게 낮추는 동시에 컴플라이언스를 확보할 수 있습니다.

## API 레퍼런스

### 엔드포인트

```
GET https://api.verifik.co/v2/ca/company
```

캐나다 **주별 기업 등기**를 **`business`**(기업명)와 **`province`**(주 코드)로 조회합니다. 일치 시 사업자 번호, 상태, 등기 식별자, 주소 등이 반환됩니다. **KYB**, **공급업체 실사**, **컴플라이언스**에 활용하세요.

### 헤더(Headers)

| 이름           | 값                  |
| -------------- | ------------------- |
| Content-Type   | `application/json`  |
| Authorization  | `Bearer <token>`    |

### 매개변수(Parameters)

| 이름       | 형식    | 필수 | 설명                |
| ---------- | ------- | ---- | ------------------- |
| `business` | string  | 예   | 회사명.             |
| `province` | string  | 예   | 캐나다 주(州) 코드. |

### 요청(Request)

#### Node.js

```javascript
import axios from "axios";

const { data } = await axios.get("https://api.verifik.co/v2/ca/company", {
  params: { business: "BAI HENG PACKAGING SUPPLIES INC", province: "ON" },
  headers: { Accept: "application/json", Authorization: `Bearer ${process.env.VERIFIK_TOKEN}` },
});
console.log(data);
```

#### PHP

```php
<?php
$ch = curl_init("https://api.verifik.co/v2/ca/company");
curl_setopt($ch, CURLOPT_HTTPHEADER, [
    "Accept: application/json",
    "Authorization: Bearer " . getenv("VERIFIK_TOKEN")
]);
$query = http_build_query([
    "business" => "BAI HENG PACKAGING SUPPLIES INC",
    "province" => "ON"
]);
curl_setopt($ch, CURLOPT_URL, "https://api.verifik.co/v2/ca/company?".$query);
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
$response = curl_exec($ch);
curl_close($ch);
echo $response;
```

#### Python

```python
import os, requests

url = "https://api.verifik.co/v2/ca/company"
headers = {"Accept": "application/json", "Authorization": f"Bearer {os.getenv('VERIFIK_TOKEN')}"}
params = {"business": "BAI HENG PACKAGING SUPPLIES INC", "province": "ON"}
r = requests.get(url, headers=headers, params=params)
print(r.json())
```

#### Go

```go
package main

import (
    "fmt"
    "net/http"
)

func main() {
    url := "https://api.verifik.co/v2/ca/company?business=BAI%20HENG%20PACKAGING%20SUPPLIES%20INC&province=ON"
    req, _ := http.NewRequest("GET", url, nil)
    req.Header.Set("Accept", "application/json")
    req.Header.Set("Authorization", "Bearer "+getenv("VERIFIK_TOKEN"))
    resp, _ := http.DefaultClient.Do(req)
    defer resp.Body.Close()
    fmt.Println(resp.Status)
}
```

### 응답(Response)

#### 200

```json
{
    "data": {
        "business": "BAI HENG PACKAGING SUPPLIES INC",
        "businessNumber": "783439201",
        "businessType": "ONTARIO BUSINESS CORP.",
        "compayName": "BAI HENG PACKAGING SUPPLIES INC.",
        "province": "ON",
        "regOfficeCity": "Richmond Hill",
        "regOfficeProvince": "Ontario",
        "registryId": "2859292",
        "status": "Active",
        "statusDate": "2021-08-10"
    },
    "signature": {
        "dateTime": "October 10, 2025 4:19 PM",
        "message": "Certified by Verifik.co"
    },
    "id": "1J9CJ"
}
```

#### 404

```json
{
    "code": "NotFound",
    "message": "Record not found."
}
```

#### 401

```json
{
  "message": "Authentication required",
  "code": "UNAUTHORIZED"
}
```

#### 500

```json
{
    "code": "InternalServerError",
    "message": "Server error."
}
```

### 비고

- 전체 데이터셋 필드는 지원팀에 문의해 주십시오.

---

## 일반적인 활용 사례

-   **B2B 온보딩**: 파트너 또는 공급업체 등록 시 즉시 기업을 검증합니다.
-   **금융 서비스**: 계좌 개설 또는 거래 처리 전에 기업의 진위를 확인합니다.
-   **컴플라이언스 및 실사**: KYC/KYB 워크플로우의 일환으로 기업 정보를 검증합니다.
-   **이커머스 및 마켓플레이스**: 입점을 허용하기 전에 기업의 적법성을 확인합니다.

## 공식 출처와 신뢰성

캐나다 정부 공식 데이터 소스와 직접 연결되어 검증되고 최신 상태의 정보를 제공합니다.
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

Verifik은 라틴아메리카 전역 및 그 외 지역에서 신원 확인, 컴플라이언스, 사기 예방을 제공하는 선도적인 플랫폼입니다.
저희 API는 KYC, KYB, AML, 생체 인증 절차를 자동화하며, 콜롬비아, 멕시코, 페루, 칠레, 우루과이, 아르헨티나, 브라질, 캐나다 및 그 외 지역의 공식 데이터 소스와 비즈니스를 연결합니다.
