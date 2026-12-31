# 과테말라 신원 확인

> Verifik KYC API로 과테말라에 있는 개인의 신원을 검증하세요. 공식 출처에 연결하여 몇 초 만에 개인 데이터를 확인할 수 있습니다.
> Canonical docs: https://docs.verifik.co/verifik-ko/identity/guatemala/

### Endpoint

**GET** `https://api.verifik.co/v2/gt/cedula`

Verifik KYC API로 과테말라에 있는 개인의 신원을 검증하세요. 공식 출처에 연결하여 몇 초 만에 개인 데이터를 확인할 수 있습니다.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentType` | `string` | Yes | — | 문서 유형. 허용 값: CUI. Values: `CUI`. |
| `documentNumber` | `string` | Yes | — | 문서 번호. Example: `2222624190903`. |
| `dateOfBirth` | `string` | Yes | — | 생년월일(DD/MM/YYYY). Example: `12/03/1984`. |

### Example Query

```json
{
  "documentType": "CUI",
  "documentNumber": "2222624190903",
  "dateOfBirth": "12/03/1984"
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "arrayName": [
      "ERICK",
      "ROBERTO",
      "RAMIREZ",
      "MORALES"
    ],
    "documentNumber": "2222624190903",
    "documentType": "CUI",
    "firstName": "ERICK ROBERTO",
    "fullName": "ERICK ROBERTO RAMIREZ MORALES",
    "lastName": "RAMIREZ MORALES"
  },
  "signature": {
    "dateTime": "January 16, 2024 3:44 PM",
    "message": "Certified by Verifik.co"
  },
  "id": "GT001"
}
```

#### 409

```json
{
  "code": "MissingParameter",
  "message": "missing documentType\n. missing documentNumber\n. missing dateOfBirth\n"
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

Verifik 신원 확인 API는 공식 정부 데이터를 사용하여 과테말라 국민의 신원을 인증합니다. KYC(Know Your Customer) 절차를 간소화하고 사기를 예방하며 모든 규제 요건을 손쉽게 충족하도록 설계되었습니다.

사용자, 직원, 고객의 실제 신원을 빠르고 안전하게 자동으로 확인해야 하는 기업을 위해 만든 연동입니다.

## 이 API는 무엇을 검증하나요?

공식 기록에 직접 연결하여 다음을 검증합니다:

-   **전체 이름 및 CUI 번호**: *Cédula de Vecindad* 또는 *Documento Personal de Identificación*(CUI)을 지원합니다.
-   **신원 일치**: 제공한 이름이 CUI 번호와 일치하는지 확인합니다.
-   **생년월일 확인**: 생년월일이 SAT 공식 기록과 일치하는지 검증합니다.

이 정보를 확인하면 상대방이 실존 인물이며 유효한 문서를 보유하고 있음을 확신할 수 있어 사칭과 사기 위험이 크게 줄어듭니다.

**`documentType`** `CUI`, **`documentNumber`**, **`dateOfBirth`** (`DD/MM/YYYY`)로 과테말라 국민을 확인합니다. **KYC**와 **규정 준수**에 필요한 신원 필드를 반환합니다.

## API 참조

### 참고

- `documentType`은 `CUI`여야 합니다.
- `dateOfBirth`는 필수이며 **`DD/MM/YYYY`** 형식(예: `12/03/1984`)이어야 합니다.

---

## 일반적인 사용 사례

-   **핀테크 및 은행**: 계좌 개설이나 대출 신청 시 신원을 즉시 확인하세요.
-   **전자상거래 및 배달**: 플랫폼에서 활동하기 전에 사용자와 배달원을 인증하세요.
-   **인사 및 채용**: 채용 절차에서 지원자의 문서를 검증하세요.
-   **보험 및 의료**: 보험 증권 발급이나 의료 혜택 제공 전에 신원을 확인하세요.

## 공식 출처 및 신뢰성

과테말라 정부의 공식 출처에 직접 연결하여 검증된 최신 정보를 제공합니다.
모든 조회는 보안 및 규제 기준을 엄격히 준수하여 처리됩니다.

## 주요 이점

-   **자동화된 규정 준수**: 사용자에게 불편을 주지 않고 KYC 확인을 간소화해 사기를 예방하세요.
-   **즉각적인 결과**: 몇 초 만에 검증을 처리하여 실시간 디지털 온보딩에 적합합니다.
-   **신뢰할 수 있는 데이터**: 공식 기록에서 직접 가져온 데이터를 활용하세요.
-   **간편한 연동**: REST API로 쉽게 연결하거나 호환 SDK를 사용하세요.

## 규정 준수 및 보안

데이터 보안을 최우선으로 합니다. Verifik은 고급 암호화(HTTPS/TLS 1.3)와 엄격한 개인정보 관리 기준으로 기밀성을 보장합니다.
서비스 가용성을 연중무휴 24시간 모니터링하며, 역할 기반 접근 제어로 팀의 접근을 안전하게 보호합니다.

## Verifik 소개

Verifik은 라틴아메리카 전역의 신원 확인, 규정 준수, 사기 방지를 선도하는 플랫폼입니다.
Verifik API는 KYC, KYB, AML, 생체 인증 절차를 자동화하고 콜롬비아, 멕시코, 페루, 칠레, 우루과이, 아르헨티나, 브라질, 과테말라 등의 공식 데이터 출처와 기업을 연결합니다.

일반 텍스트 Markdown 레퍼런스

### 엔드포인트

```
GET https://api.verifik.co/v2/gt/cedula
```

- 쿼리 매개변수: `documentType`, `documentNumber`, `dateOfBirth`
