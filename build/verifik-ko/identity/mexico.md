# 멕시코 신원 검증

> Verifik의 KYC API로 CURP를 사용해 멕시코 본인을 검증합니다. 공식 출처와 직접 연결되어 수 초 내에 개인 데이터를 확인합니다.
> Canonical docs: https://docs.verifik.co/verifik-ko/identity/mexico/

Verifik의 신원 확인 API는 인구 등록 고유 번호(CURP, *Clave Única de Registro de Población*)를 사용해 멕시코 국민의 신원을 인증할 수 있도록 합니다. KYC(Know Your Customer) 절차를 자동화하고, 사기를 예방하며, 규제 요구사항을 손쉽게 충족할 수 있도록 설계되었습니다.

사용자, 직원, 고객의 진짜 신원을 빠르고 안전하게 자동으로 확인해야 하는 비즈니스를 위해 만들어졌습니다.

## 이 API는 무엇을 검증합니까?

당사의 API는 공식 기록과 직접 연결되어 다음을 검증합니다.

-   **전체 성명 및 CURP**: *Clave Única de Registro de Población*(CURP)을 지원합니다.
-   **개인 상세 정보**: 출생일, 성별, 국적을 반환합니다.
-   **신원 일치 여부**: 제공된 이름이 CURP 번호와 일치하는지 확인합니다.

이러한 항목을 검증함으로써 거래 상대가 실존하며 유효한 문서를 보유하고 있음을 확신할 수 있고, 신원 도용 및 사기 위험을 크게 낮출 수 있습니다.

## API 레퍼런스

### 엔드포인트

```
https://api.verifik.co/v2/mx/curp
```

본 엔드포인트는 멕시코 국민의 **CURP**(*Clave Única de Registro de Población*)를 공식 기록과 대조해 검증합니다. `documentType`과 `documentNumber`를 GET 요청으로 전달하면, CURP가 인식될 경우 신원 기록을 확인하고 검증된 이름 및 인적 정보 필드를 반환합니다.

### 헤더(Headers)

| 이름           | 값                  |
| -------------- | ------------------- |
| Accept         | `application/json`  |
| Authorization  | `Bearer <token>`    |

### 매개변수(Parameters)

| 이름             | 형식    | 필수 | 설명                          |
| ---------------- | ------- | ---- | ----------------------------- |
| `documentType`   | string  | 예   | 허용 값: `CURP`.              |
| `documentNumber` | string  | 예   | 검증할 CURP 값.               |

### 요청(Request)

#### Node.js

```javascript
import axios from "axios";

const { data } = await axios.get("https://api.verifik.co/v2/mx/curp", {
  params: { documentNumber: "ABCD890513ABCDEF09", documentType: "CURP" },
  headers: { Accept: "application/json", Authorization: `Bearer ${process.env.VERIFIK_TOKEN}` },
});
console.log(data);
```

#### Python

```python
import os, requests

url = "https://api.verifik.co/v2/mx/curp"
headers = {"Accept": "application/json", "Authorization": f"Bearer {os.getenv('VERIFIK_TOKEN')}"}
params = {"documentNumber": "ABCD890513ABCDEF09", "documentType": "CURP"}
r = requests.get(url, headers=headers, params=params)
print(r.json())
```

### CURP 형식 {#curp-format}

CURP는 18자입니다. Verifik는 등기소에 조회하기 전에 구성과 RENAPO 검증 숫자를 확인합니다.

| 위치 | 의미 |
| --- | --- |
| 1–4 | 이름에서 가져온 문자 |
| 5–10 | 생년월일 `YYMMDD` |
| 11 | 성별: `H` 또는 `M` |
| 12–13 | 출생 주 (`NE`는 멕시코 외 출생) |
| 14–16 | 이름의 내부 자음 |
| 17 | 세기 동음이자: 1931–1999년 출생은 `0–9`, 2000–2030년 출생은 `A–J` |
| 18 | 검증 숫자 |

검증 숫자는 앞 17자와 RENAPO 사전 `0123456789ABCDEFGHIJKLMNÑOPQRSTUVWXYZ`로 계산합니다. 각 문자의 사전 값에 `18`부터 `2`까지 곱하고, 숫자는 `(10 - (합 % 10)) % 10`입니다.

길이, 문자 구성, 날짜, 성별, 주 코드, 세기 동음이자, 검증 숫자 중 하나라도 실패하면 HTTP 409입니다. 검증 숫자 메시지에는 기대 문자가 들어갑니다. `documentation`은 항상 영어 페이지를 가리킵니다.

```json
{
  "code": "InvalidCurp",
  "message": "CURP check digit is invalid. The last character should be 0.",
  "documentation": "https://docs.verifik.co/identity/mexico#curp-format"
}
```

### 응답(Response)

#### 200

```json
{
  "data": {
    "documentType": "CURP",
    "documentNumber": "ABCD890513ABCDEF09",
    "firstName": "Juan",
    "lastName": "Pérez",
    "fullName": "Juan Pérez",
    "dateOfBirth": "1989-05-13",
    "nationality": "Mexican"
  },
  "signature": {"message": "Certified by Verifik.co", "dateTime": "January 16, 2024 3:44 PM"},
  "id": "MX001"
}
```

#### 409

```json
{
  "code": "InvalidCurp",
  "message": "CURP check digit is invalid. The last character should be 0.",
  "documentation": "https://docs.verifik.co/identity/mexico#curp-format"
}
```

### 비고

-   `documentNumber`는 [CURP 형식](#curp-format)과 일치해야 합니다. 구성이나 검증 숫자가 틀리면 409 `InvalidCurp`가 반환되고 등기소는 호출되지 않습니다.

---

## 일반적인 활용 사례

-   **핀테크 및 은행**: 계좌 개설 또는 대출 신청 시 즉시 신원을 검증합니다.
-   **이커머스 및 배달**: 사용자나 배송원이 플랫폼에 활성화되기 전에 인증합니다.
-   **인사 및 채용**: 채용 절차의 일환으로 후보자의 문서를 검증합니다.
-   **보험 및 의료**: 보험 가입 또는 의료 혜택 제공 전에 신원을 확인합니다.

## 공식 출처와 신뢰성

멕시코 정부 공식 데이터 소스(RENAPO)와 직접 연결되어 검증되고 최신 상태의 정보를 제공합니다.
모든 조회는 보안 및 규제 표준을 엄격히 준수하여 처리됩니다.

## 주요 이점

-   **자동화된 컴플라이언스**: 사용자 경험을 해치지 않으면서 KYC 점검을 자동화하고 사기를 방지합니다.
-   **즉각적인 결과**: 수 초 내에 검증을 처리하므로 실시간 디지털 온보딩에 적합합니다.
-   **신뢰할 수 있는 데이터**: 공식 기록을 직접 참조한 데이터를 사용합니다.
-   **간편한 통합**: REST API 또는 호환 SDK를 통해 손쉽게 연결할 수 있습니다.

## 컴플라이언스와 보안

Verifik은 데이터 안전을 최우선으로 합니다. 고급 암호화(HTTPS/TLS 1.3)와 엄격한 개인정보 관리 표준을 사용해 기밀성을 보장합니다.
서비스는 24/7 가용성 모니터링을 적용하고, 팀 접근 제어를 위해 역할 기반 접근 제어를 제공합니다.

## Verifik 소개

Verifik은 라틴아메리카 전역에서 신원 확인, 컴플라이언스, 사기 예방을 제공하는 선도적인 플랫폼입니다.
저희 API는 KYC, KYB, AML, 생체 인증 절차를 자동화하며, 콜롬비아, 멕시코, 페루, 칠레, 우루과이, 아르헨티나 및 그 외 지역의 공식 데이터 소스와 비즈니스를 연결합니다.
