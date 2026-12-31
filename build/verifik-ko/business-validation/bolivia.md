# 볼리비아의 기업 확인

> Verifik KYB API로 볼리비아 기업을 검증하세요. 공식 출처에 연결하여 몇 초 만에 기업 데이터를 확인할 수 있습니다.
> Canonical docs: https://docs.verifik.co/verifik-ko/business-validation/bolivia/

### Endpoint

**GET** `https://api.verifik.co/v2/bo/company`

documentType NIT와 documentNumber로 볼리비아 회사를 조회합니다. KYB, 공급업체 스크리닝, 규정 준수에 필요한 등록 필드를 반환합니다.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentNumber` | `string` | Yes | — | 기업 식별자. Example: `1234567`. |
| `documentType` | `string` | Yes | — | 문서 유형. 허용 값: NIT. Values: `NIT`. |

### Example Query

```json
{
  "documentNumber": "1234567",
  "documentType": "NIT"
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "businessName": "INETYF AUTOMATIZACION",
    "dateLastState": "",
    "documentNumber": "5287278014",
    "documentType": "NIT",
    "status": "ACTIVO"
  },
  "signature": {
    "dateTime": "October 10, 2025 10:47 AM",
    "message": "Certified by Verifik.co"
  },
  "id": "80NJ4"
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

Verifik의 기업 확인 API는 공식 정부 데이터를 사용하여 볼리비아 기업을 인증하도록 돕습니다. KYB(Know Your Business) 절차를 간소화하고, 사기를 예방하며, 모든 규제 요건을 손쉽게 충족하도록 설계되었습니다.

기업, 파트너, 공급업체의 적법성을 빠르고 안전하게 자동으로 확인해야 하는 기업을 위해 만든 연동입니다.

## 이 API는 무엇을 검증하나요?

공식 기록에 직접 연결하여 다음을 검증합니다:

-   **회사명 및 NIT 번호**: *Número de Identificación Tributaria* (NIT)을 지원합니다.
-   **기업 정보**: 회사명, 상태, 등록 세부 정보를 반환합니다.
-   **회사 일치 여부**: 회사 정보가 NIT 번호와 일치하는지 확인합니다.

이 정보를 확인하면 상대 기업이 적법하게 등록된 곳임을 확신할 수 있어 사기 위험이 크게 줄고 규정 준수가 보장됩니다.

## API 참조

### 참고

- 전체 데이터 필드는 지원팀에 문의하세요.

---

## 일반적인 사용 사례

-   **B2B 온보딩**: 파트너나 공급업체 등록 시 기업을 즉시 확인하세요.
-   **금융 서비스**: 계좌 개설이나 거래 처리 전에 기업을 인증하세요.
-   **규정 준수 및 실사**: KYC/KYB 절차에서 기업 정보를 검증하세요.
-   **전자상거래 및 마켓플레이스**: 플랫폼 판매를 허용하기 전에 기업의 적법성을 확인하세요.

## 공식 출처 및 신뢰성

볼리비아 정부의 공식 출처에 직접 연결하여 검증된 최신 정보를 제공합니다.
모든 조회는 보안 및 규제 기준을 엄격히 준수하여 처리됩니다.

## 주요 이점

-   **자동화된 규정 준수**: 비즈니스 파트너에게 불편을 주지 않고 KYB 확인을 간소화해 사기를 예방하세요.
-   **즉각적인 결과**: 몇 초 만에 검증을 처리하여 실시간 기업 온보딩에 적합합니다.
-   **신뢰할 수 있는 데이터**: 공식 기록에서 직접 가져온 데이터를 활용하세요.
-   **간편한 연동**: REST API로 쉽게 연결하거나 호환 SDK를 사용하세요.

## 규정 준수 및 보안

데이터 보안을 최우선으로 합니다. Verifik은 고급 암호화(HTTPS/TLS 1.3)와 엄격한 개인정보 관리 기준으로 기밀성을 보장합니다.
서비스 가용성을 연중무휴 24시간 모니터링하며, 역할 기반 접근 제어로 팀의 접근을 안전하게 보호합니다.

## Verifik 소개

Verifik은 라틴아메리카 전역의 신원 확인, 규정 준수, 사기 방지를 선도하는 플랫폼입니다.
Verifik API는 KYC, KYB, AML, 생체 인증 절차를 자동화하고 콜롬비아, 멕시코, 페루, 칠레, 우루과이, 아르헨티나, 브라질, 볼리비아 등의 공식 데이터 출처와 기업을 연결합니다.

일반 텍스트 Markdown 레퍼런스

### 엔드포인트

```
GET https://api.verifik.co/v2/bo/company
```

- 쿼리 매개변수: `documentNumber`, `documentType`
