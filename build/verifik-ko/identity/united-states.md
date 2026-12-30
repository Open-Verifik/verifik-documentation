# 미국 SSN 확인

> Verifik KYC API로 미국 사회보장번호(SSN)를 검증하세요. 공식 출처에 연결하여 몇 초 만에 SSN 데이터를 확인할 수 있습니다.
> Canonical docs: https://docs.verifik.co/verifik-ko/identity/united-states/

### Endpoint

**GET** `https://api.verifik.co/v2/usa/ssn`

미국 사회보장번호(SSN)를 검증합니다. SSN을 documentNumber 쿼리 매개변수로 전달하세요(문서에 표기된 형식 그대로).

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentNumber` | `string` | Yes | — | 조회할 SSN. 문서에 표시된 그대로 입력해야 합니다. Example: `123-45-678`. |

### Example Query

```json
{
  "documentNumber": "123-45-678"
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "firstYearIssued": "1936",
    "issuingState": "Oklahoma (OK)",
    "SSN": "123-45-678",
    "valid": true
  },
  "signature": {
    "dateTime": "April 11, 2023 3:42 PM",
    "message": "Certified by Verifik.co"
  }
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
  "message": "missing documentNumber\n"
}
```

Verifik SSN 확인 API는 공식 정부 데이터를 사용하여 미국에서 발급된 사회보장번호(SSN)를 인증합니다. KYC(Know Your Customer) 절차를 간소화하고 사기를 예방하며 모든 규제 요건을 손쉽게 충족하도록 설계되었습니다.

사회보장번호의 유효성을 빠르고 안전하게 자동으로 확인해야 하는 기업을 위해 만든 연동입니다.

## 이 API는 무엇을 검증하나요?

공식 기록에 직접 연결하여 다음을 검증합니다:

-   **SSN 번호**: 사회보장번호의 진위를 확인합니다.
-   **발급 주**: SSN을 발급한 주를 확인합니다.
-   **최초 발급 연도**: SSN이 처음 발급된 연도를 반환합니다.
-   **유효 상태**: SSN이 유효하고 활성 상태인지 확인합니다.

이 정보를 확인하면 사회보장번호가 진짜이고 유효하다는 것을 확신할 수 있어 사기 위험이 크게 줄어듭니다.

SSN 확인 서비스는 미국에서 발급된 사회보장번호(SSN)를 확인하도록 설계된 강력한 도구입니다. 발급 주와 최초 발급 연도 등의 정보를 제공하여 SSN을 빠르게 검증할 수 있습니다. 응답에는 SSN, 최초 발급 연도, 발급 주, SSN의 유효 상태가 포함됩니다. 사회보장번호의 정확성과 진위를 보장하는 데 꼭 필요한 도구입니다.

## 일반적인 사용 사례

-   **핀테크 및 은행**: 계좌 개설이나 대출 신청 시 SSN을 즉시 확인하세요.
-   **채용 및 신원 조회**: 채용 및 확인 절차에서 SSN을 인증하세요.
-   **보험 및 의료**: 보험 증권 발급이나 의료 혜택 제공 전에 SSN의 유효성을 확인하세요.
-   **정부 서비스**: 규정 준수 및 규제 요건을 위해 SSN을 검증하세요.

## 공식 출처 및 신뢰성

미국 Social Security Administration의 공식 데이터 출처에 직접 연결하여 검증된 최신 정보를 제공합니다.
모든 조회는 보안 및 규제 기준을 엄격히 준수하여 처리됩니다.

## 주요 이점

-   **자동화된 규정 준수**: 사용자에게 불편을 주지 않고 확인 절차를 간소화해 사기를 예방하세요.
-   **즉각적인 결과**: 몇 초 만에 검증을 처리하여 실시간 디지털 온보딩에 적합합니다.
-   **신뢰할 수 있는 데이터**: Social Security Administration의 공식 기록에서 직접 가져온 데이터를 활용하세요.
-   **간편한 연동**: REST API로 쉽게 연결하거나 호환 SDK를 사용하세요.

## 규정 준수 및 보안

데이터 보안을 최우선으로 합니다. Verifik은 고급 암호화(HTTPS/TLS 1.3)와 엄격한 개인정보 관리 기준으로 기밀성을 보장합니다.
서비스 가용성을 연중무휴 24시간 모니터링하며, 역할 기반 접근 제어로 팀의 접근을 안전하게 보호합니다.

## Verifik 소개

Verifik은 라틴아메리카와 북미 전역의 신원 확인, 규정 준수, 사기 방지를 선도하는 플랫폼입니다.
Verifik API는 KYC, KYB, AML, 생체 인증 절차를 자동화하고 콜롬비아, 멕시코, 페루, 칠레, 우루과이, 아르헨티나, 브라질, 미국 등의 공식 데이터 출처와 기업을 연결합니다.

일반 텍스트 Markdown 레퍼런스

### 엔드포인트

```
GET https://api.verifik.co/v2/usa/ssn
```

- 쿼리 매개변수: `documentNumber`
