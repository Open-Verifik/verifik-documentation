# 멕시코 기업 검증

> Verifik의 KYB API로 멕시코 기업을 검증합니다. 공식 출처와 직접 연결되어 수 초 내에 기업 데이터를 확인합니다.
> Canonical docs: https://docs.verifik.co/verifik-ko/business-validation/mexican-companies/

Verifik의 기업 검증 API는 정부 공식 데이터를 활용해 멕시코 기업의 진위를 확인할 수 있도록 합니다. KYB(Know Your Business) 절차를 자동화하고 사기를 방지하며 규제 요구사항을 손쉽게 충족할 수 있도록 설계되었습니다.

기업, 파트너, 공급업체의 적법성을 빠르고 안전하게 자동으로 확인해야 하는 비즈니스를 위해 만들어졌습니다.

## 이 API는 무엇을 검증합니까?

당사의 API는 공식 기록과 직접 연결되어 다음을 검증합니다.

-   **회사명 및 FME 번호**: *Folio Mercantil Electrónico*(FME)를 지원합니다.
-   **기업 정보**: 회사명, 도시, 등록 정보를 반환합니다.
-   **회사 일치 여부**: 입력된 기업 정보가 FME 번호와 일치하는지 확인합니다.

이러한 항목을 검증함으로써 거래 상대 기업이 실재하며 정상 등록된 기업임을 확신할 수 있고, 사기 위험을 크게 낮추는 동시에 컴플라이언스를 확보할 수 있습니다.

## API 레퍼런스

### 엔드포인트

```
https://api.verifik.co/v2/mx/company
```

본 엔드포인트는 멕시코 법인을 **FME**(*Folio Mercantil Electrónico*) 식별자로 조회합니다. `documentType=FME`와 `documentNumber`를 사용해 GET 요청을 보내면, 정부 상업 등기소에서 제공하는 법인명, 도시 등 공식 등록 정보를 받아볼 수 있습니다.

### 헤더(Headers)

| 이름           | 값                  |
| -------------- | ------------------- |
| Content-Type   | `application/json`  |
| Authorization  | `Bearer <token>`    |

### 매개변수(Parameters)

| 이름             | 형식    | 필수 | 설명                                       |
| ---------------- | ------- | ---- | ------------------------------------------ |
| `documentType`   | string  | 예   | 문서 종류. 허용 값: `FME`.                 |
| `documentNumber` | string  | 예   | FME 식별자(예: `N-2021007002`).            |

### 요청(Request)

#### Node.js

```javascript
import axios from "axios";

const { data } = await axios.get("https://api.verifik.co/v2/mx/company", {
  params: { documentType: "FME", documentNumber: "N-2021007002" },
  headers: { Accept: "application/json", Authorization: `Bearer ${process.env.VERIFIK_TOKEN}` },
});
console.log(data);
```

#### Python

```python
import os, requests

url = "https://api.verifik.co/v2/mx/company"
headers = {"Accept": "application/json", "Authorization": f"Bearer {os.getenv('VERIFIK_TOKEN')}"}
params = {"documentType": "FME", "documentNumber": "N-2021007002"}
r = requests.get(url, headers=headers, params=params)
print(r.json())
```

### 응답(Response)

#### 200

```json
{
  "data": {
    "business": "AMASIJO INSUMOS",
    "city": "CHIHUAHUA",
    "detail": {
      "acts": [
        {
          "act": "Constitución de Sociedad por Acciones Simplificada",
          "documentNumber": "",
          "entryDate": "09/02/2021",
          "modality": "Inscripción vía web inmediata",
          "nci": "202100022232",
          "preCodedForm": "M47 - Constitución de Sociedad por Acciones Simplificada",
          "registrationDate": "09/02/2021"
        }
      ],
      "businessLine": "",
      "companyDuration": "INDEFINIDA",
      "corporatePurpose": "Comercio al por mayor de pan y pasteles y otros productos de panadería",
      "curp": "",
      "federalEntity": "Chihuahua",
      "fme": "N-2021007002",
      "fmeStatus": "Open",
      "legalName": "AMASIJO INSUMOS",
      "legalRegime": "Sociedad por Acciones Simplificada",
      "mainPartner": "LYDIA ESPARZA VARELA",
      "municipality": "Chihuahua",
      "nationality": "Mexican",
      "personType": "Legal entity",
      "registrationBackground": "",
      "registrationDate": "09/02/2021",
      "registrationOffice": "Chihuahua",
      "rfc": "",
      "socialAddress": "COLEGIO SAN MARCOS  1631,  , MISIONES UNIVERSIDAD, CHIHUAHUA, C. P. 31124"
    },
    "documentNumber": "N-2021007002",
    "documentType": "FME"
  },
  "signature": {
    "dateTime": "June 2, 2026 5:11 PM",
    "message": "Certified by Verifik.co"
  },
  "id": "DG5PL"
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
  "message": "documentType must be one of: [FME]"
}
```
```json
{
  "code": "MissingParameter",
  "message": "missing documentNumber\n"
}
```
```json
{
  "code": "MissingParameter",
  "message": "missing documentType\n"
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

- `documentNumber`는 등록된 FME 기록과 일치해야 합니다.

---

## 일반적인 활용 사례

-   **B2B 온보딩**: 파트너 또는 공급업체 등록 시 즉시 기업을 검증합니다.
-   **금융 서비스**: 계좌 개설 또는 거래 처리 전에 기업의 진위를 확인합니다.
-   **컴플라이언스 및 실사**: KYC/KYB 워크플로우의 일환으로 기업 정보를 검증합니다.
-   **이커머스 및 마켓플레이스**: 입점을 허용하기 전에 기업의 적법성을 확인합니다.

## 공식 출처와 신뢰성

멕시코 정부 공식 데이터 소스와 직접 연결되어 검증되고 최신 상태의 정보를 제공합니다.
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
