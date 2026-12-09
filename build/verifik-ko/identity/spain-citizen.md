# 스페인 신원 검증

> Verifik의 KYC API로 스페인 개인의 신원을 검증합니다. 공식 출처와 직접 연결되어 수 초 내에 개인 데이터를 확인합니다.
> Canonical docs: https://docs.verifik.co/verifik-ko/identity/spain-citizen/

Verifik의 신원 확인 API는 정부 공식 데이터를 활용해 스페인 국민 및 거주자의 신원을 인증할 수 있도록 합니다. KYC(Know Your Customer) 절차를 자동화하고, 사기를 예방하며, 규제 요구사항을 손쉽게 충족할 수 있도록 설계되었습니다.

사용자, 직원, 고객의 진짜 신원을 빠르고 안전하게 자동으로 확인해야 하는 비즈니스를 위해 만들어졌습니다.

## 이 API는 무엇을 검증합니까?

당사의 API는 공식 기록과 직접 연결되어 다음을 검증합니다.

-   **전체 성명 및 문서 번호**: *Documento Nacional de Identidad*(DNI)와 *Número de Identidad de Extranjero*(NIE)를 지원합니다.
-   **신원 일치 여부**: 제공된 이름이 문서 번호와 일치하는지 확인합니다.
-   **만료일 검증**: 문서의 만료일을 검증합니다.

이러한 항목을 검증함으로써 거래 상대가 실존하며 유효한 문서를 보유하고 있음을 확신할 수 있고, 신원 도용 및 사기 위험을 크게 낮출 수 있습니다.

## API 레퍼런스

### 엔드포인트

```
GET https://api.verifik.co/v2/es/cedula
```

스페인 개인의 신원을 공식 출처와 대조합니다. **`documentType`**(`DNIES` 또는 `NIE`), 공백 없는 **`documentNumber`**와 함께, `DNIES` 및 `X`, `Y`, `Z`로 시작하지 않는 `NIE`(`M`으로 시작하는 NIE 등)에는 유효일 **`expirationDate`**(`DD/MM/YYYY`)를 전달하고, `X`, `Y`, `Z`로 시작하는 `NIE`에는 **`supportNumber`**(EU 등록 증명서 `C` + 숫자 8자리, TIE `E` + 숫자 8자리)를 전달해야 합니다. **KYC**, **사기 방지**, **규제 대상 온보딩**에 적합합니다.

### 헤더(Headers)

| 이름           | 값                  |
| -------------- | ------------------- |
| Content-Type   | `application/json`  |
| Authorization  | `Bearer <token>`    |

### 매개변수(Parameters)

| 이름             | 형식    | 필수   | 설명                                            |
| ---------------- | ------- | ------ | ----------------------------------------------- |
| `documentType`   | string  | 예     | 문서 종류. 허용 값: `DNIES`, `NIE`.             |
| `documentNumber` | string  | 예     | 공백 없이 입력한 문서 번호.                     |
| `expirationDate` | string  | 조건부 | `DD/MM/YYYY` 형식의 유효일. `DNIES`와 `X`, `Y`, `Z`로 시작하지 않는 `NIE`(`M` NIE 등)에 필수입니다. `X`, `Y`, `Z`로 시작하는 `NIE`에서는 이 값만으로 조회할 수 없습니다. |
| `supportNumber`  | string  | 조건부 | `X`, `Y`, `Z`로 시작하는 `NIE`에 필수입니다. 허용 형식: `C` + 숫자 8자리(EU 등록 증명서) 또는 `E` + 숫자 8자리(거주 카드 TIE). `C` 또는 `E` 뒤에 1~7자리 숫자가 오면 문자 바로 뒤에 0을 채우며 공백과 하이픈은 무시됩니다. |

### 요청(Request)

#### Node.js

```javascript
import axios from "axios";

// DNIES 또는 X/Y/Z로 시작하지 않는 NIE (expirationDate 필수)
const { data } = await axios.get("https://api.verifik.co/v2/es/cedula", {
  params: { documentType: "DNIES", documentNumber: "123456789", expirationDate: "17/07/2024" },
  headers: { "Content-Type": "application/json", Authorization: `Bearer ${process.env.VERIFIK_TOKEN}` },
});
console.log(data);

// X/Y/Z로 시작하는 NIE (supportNumber 필수: C + 숫자 8자리 또는 E + 숫자 8자리)
// params: { documentType: "NIE", documentNumber: "X1234567L", supportNumber: "E25758657" }
```

#### Python

```python
import os, requests

url = "https://api.verifik.co/v2/es/cedula"
headers = {"Content-Type": "application/json", "Authorization": f"Bearer {os.getenv('VERIFIK_TOKEN')}"}
# DNIES 또는 X/Y/Z로 시작하지 않는 NIE (expirationDate 필수)
params = {"documentType": "DNIES", "documentNumber": "123456789", "expirationDate": "17/07/2024"}
r = requests.get(url, headers=headers, params=params)
print(r.json())

# X/Y/Z로 시작하는 NIE (supportNumber 필수: C + 숫자 8자리 또는 E + 숫자 8자리)
# params = {"documentType": "NIE", "documentNumber": "X1234567L", "supportNumber": "E25758657"}
```

### 응답(Response)

#### 200

```json
{
  "data": {
    "documentType": "DNIES",
    "documentNumber": "123456789",
    "fullName": "Juan Pérez",
    "names": ["Juan", "Pérez"]
  },
  "signature": {"message": "Certified by Verifik.co", "dateTime": "January 16, 2024 3:44 PM"},
  "id": "ES001"
}
```

#### 401

```json
{
  "message": "Authentication required",
  "code": "UNAUTHORIZED"
}
```

#### 403

```json
{
  "message": "Access forbidden",
  "code": "FORBIDDEN"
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
  "message": "supportNumber is required for NIE numbers starting with X, Y or Z. Use C followed by 8 digits for the EU registration certificate, or E followed by 8 digits for the TIE. expirationDate is not accepted as proof for this NIE type."
}
```

```json
{
  "code": "InvalidParameter",
  "message": "supportNumber must be C or E followed by 8 digits (C + 8 digits for the EU registration certificate, E + 8 digits for the TIE)."
}
```

```json
{
  "code": "MissingParameter",
  "message": "expirationDate is required for DNIES"
}
```

```json
{
  "code": "MissingParameter",
  "message": "missing documentType\n"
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
  "message": "documentType must be one of: [DNIES, NIE]"
}
```

### 비고

- `expirationDate`는 `DD/MM/YYYY` 형식을 따라야 하며, `DNIES`와 `X`, `Y`, `Z`로 시작하지 않는 `NIE`(`M` NIE 등)에 필수입니다.
- `X`, `Y`, `Z`로 시작하는 `NIE`는 `supportNumber`(EU 등록 증명서 `C` + 숫자 8자리, TIE `E` + 숫자 8자리)가 필수이며, 누락되거나 형식이 올바르지 않으면 과금되지 않는 `409` 오류를 반환합니다.

---

## 일반적인 활용 사례

-   **핀테크 및 은행**: 계좌 개설 또는 대출 신청 시 즉시 신원을 검증합니다.
-   **이커머스 및 배달**: 사용자나 배송원이 플랫폼에 활성화되기 전에 인증합니다.
-   **인사 및 채용**: 채용 절차의 일환으로 후보자의 문서를 검증합니다.
-   **보험 및 의료**: 보험 가입 또는 의료 혜택 제공 전에 신원을 확인합니다.

## 공식 출처와 신뢰성

스페인 정부 공식 데이터 소스와 직접 연결되어 검증되고 최신 상태의 정보를 제공합니다.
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

Verifik은 라틴아메리카와 유럽 전역에서 신원 확인, 컴플라이언스, 사기 예방을 제공하는 선도적인 플랫폼입니다.
저희 API는 KYC, KYB, AML, 생체 인증 절차를 자동화하며, 콜롬비아, 멕시코, 페루, 칠레, 우루과이, 아르헨티나, 브라질, 스페인 및 그 외 지역의 공식 데이터 소스와 비즈니스를 연결합니다.
