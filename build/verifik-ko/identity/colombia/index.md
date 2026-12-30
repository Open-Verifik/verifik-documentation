# 콜롬비아 신원 확인 API(cédula / Registraduría)

> Verifik 신원 확인 API로 콜롬비아 cédula를 Registraduría 기록과 대조해 확인합니다.
> Canonical docs: https://docs.verifik.co/verifik-ko/identity/colombia/

### Endpoint

**GET** `https://api.verifik.co/v2/co/cedula`

콜롬비아 국민과 이주민을 Registraduría Nacional del Estado Civil의 공식 기록과 실시간으로 대조해 확인합니다. Cédula de Ciudadanía (CC)와 Permiso por Protección Temporal (PPT)을 지원합니다. 동일한 필드를 사용하는 POST도 지원합니다.

- 공식 Registraduría 출처
- Ley 1581 de 2012 준수
- POST /v2/co/cedula도 지원

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentType` | `string` | Yes | — | **`CC`** (Cédula de Ciudadanía) 또는 **`PPT`** (Permiso por Protección Temporal)만 가능합니다(`NIT`나 `CE`는 불가). Values: `CC`, `PPT`. |
| `documentNumber` | `string` | Yes | — | **5~10**자(API 검증). 공백이나 마침표 없이 숫자만 입력하세요. Example: `123456789`. |

같은 경로를 `GET https://verifik.app/v2/co/cedula`로도 이용할 수 있습니다. 동일한 필드를 사용하는 `POST`도 지원합니다.

### Example Query

```json
{
  "documentType": "CC",
  "documentNumber": "123456789"
}
```

### Sample Responses

#### 200 OK

Registraduría 기록에서 확인된 신원이 반환됩니다.

```json
{
  "data": {
    "arrayName": [
      "MARIA",
      "ELENA",
      "LOPEZ",
      "GARCIA"
    ],
    "documentNumber": "123456789",
    "documentType": "CC",
    "firstName": "MARIA ELENA",
    "fullName": "MARIA ELENA LOPEZ GARCIA",
    "lastName": "LOPEZ GARCIA"
  },
  "signature": {
    "dateTime": "October 8, 2025 8:21 PM",
    "message": "Certified by Verifik.co"
  },
  "id": "I70IL"
}
```

#### 404 Not Found

공식 등록부에서 일치하는 기록을 찾을 수 없습니다.

```json
{
  "code": "NotFound",
  "message": "Record not found."
}
```

#### 409 Missing Type

필수 쿼리 매개변수 documentType이 누락되었습니다.

```json
{
  "code": "MissingParameter",
  "message": "missing documentType\n"
}
```

#### 409 Invalid Type

지원되지 않는 documentType 값이 제공되었습니다.

```json
{
  "code": "MissingParameter",
  "message": "documentType must be one of: [CC,PPT]"
}
```

#### 409 Missing Number

필수 쿼리 매개변수 documentNumber가 누락되었습니다.

```json
{
  "code": "MissingParameter",
  "message": "missing documentNumber\n"
}
```

제품 페이지: [Colombia KYC API](https://verifik.co/en/colombia-kyc-api/).

Verifik 신원 확인 API는 공식 정부 데이터를 사용하여 콜롬비아 국민의 신원을 인증합니다. KYC(Know Your Customer) 절차를 간소화하고 사기를 예방하며 모든 규제 요건을 손쉽게 충족하도록 설계되었습니다.

사용자, 직원, 고객의 실제 신원을 빠르고 안전하게 자동으로 확인해야 하는 기업을 위해 만든 연동입니다.

## 이 API는 무엇을 검증하나요?

공식 기록에 직접 연결하여 다음을 검증합니다:

-   **전체 이름 및 신분증 번호**: 이 엔드포인트는 *Cédula de Ciudadanía*(**CC**)와 *Permiso por Protección Temporal*(**PPT**)을 지원하며 **CE**는 지원하지 않습니다(외국인 신분증에는 전용 CE 엔드포인트를 사용하세요).
-   **문서 상태**: *Registraduría Nacional del Estado Civil* 데이터베이스에서 현재 상태를 확인합니다.
-   **발급 및 유효성**: 발급일과 문서가 현재 유효한지 확인합니다.
-   **신원 일치**: 제공한 이름이 신분증 번호와 일치하는지 확인합니다.

이 정보를 확인하면 상대방이 실존 인물이며 유효한 문서를 보유하고 있음을 확신할 수 있어 사칭과 사기 위험이 크게 줄어듭니다.

### 참고

- 시민권 카드에는 `documentType=CC`, 임시보호허가증에는 `PPT`를 사용하세요.
- 같은 경로: `GET https://verifik.app/v2/co/cedula`. 동일한 필드를 사용하는 **`POST`** 도 지원합니다.

---

## 일반적인 사용 사례

-   **핀테크 및 은행**: 계좌 개설이나 대출 신청 시 신원을 즉시 확인하세요.
-   **전자상거래 및 배달**: 플랫폼에서 활동하기 전에 사용자와 배달원을 인증하세요.
-   **인사 및 채용**: 채용 절차에서 지원자의 문서를 검증하세요.
-   **보험 및 의료**: 보험 증권 발급이나 의료 혜택 제공 전에 신원을 확인하세요.

## 공식 출처 및 신뢰성

콜롬비아의 *Registraduría Nacional del Estado Civil* 에 직접 연결하여 검증된 최신 정보를 제공합니다.
모든 조회는 다음을 포함한 보안 및 규제 기준을 엄격히 준수하여 처리됩니다:

-   **Ley 1581 de 2012**(개인정보 보호)
-   UIAF 및 Superintendencia Financiera de Colombia의 **KYC/AML 회람**

## 주요 이점

-   **자동화된 규정 준수**: 사용자에게 불편을 주지 않고 KYC 확인을 간소화해 사기를 예방하세요.
-   **즉각적인 결과**: 몇 초 만에 검증을 처리하여 실시간 디지털 온보딩에 적합합니다.
-   **신뢰할 수 있는 데이터**: 콜롬비아 정부에서 직접 가져온 데이터를 활용하세요.
-   **간편한 연동**: REST API로 쉽게 연결하거나 호환 SDK를 사용하세요.

## 규정 준수 및 보안

데이터 보안을 최우선으로 합니다. Verifik은 고급 암호화(HTTPS/TLS 1.3)와 엄격한 개인정보 관리 기준으로 기밀성을 보장합니다.
서비스 가용성을 연중무휴 24시간 모니터링하며, 역할 기반 접근 제어로 팀의 접근을 안전하게 보호합니다.

## Verifik 소개

Verifik은 라틴아메리카 전역의 신원 확인, 규정 준수, 사기 방지를 선도하는 플랫폼입니다.
Verifik API는 KYC, KYB, AML, 생체 인증 절차를 자동화하고 콜롬비아, 멕시코, 페루, 칠레, 우루과이 등의 공식 데이터 출처와 기업을 연결합니다.

## 관련 API

콜롬비아 생태계의 다른 확인 서비스를 살펴보세요:

-   [**INPEC 신원 조회**](/verifik-ko/background-check/colombia-inpec): 범죄 기록과 사법 이력을 확인합니다.
-   [**SIGEP 공무원 확인**](/verifik-ko/legal/sigep-public-servant-by-number): 공공기관 재직 상태를 검증합니다.
-   [**RUNT 차량 검증**](/verifik-ko/vehicle-validation/colombia/runt-vehicle-by-plate): 차량 이력과 소유권을 확인합니다.

## 자주 묻는 질문(FAQ)

  이 API는 콜롬비아 데이터 보호법을 준수하나요?

    네, Verifik은 **Ley 1581 de 2012(Habeas Data)**를 준수하며 UIAF와 Superintendencia Financiera가 정한 KYC/AML 규정을 따릅니다. 모든 데이터는 적절한 승인을 받아 안전하게 처리됩니다.

  어떤 문서 유형을 확인할 수 있나요?

    API는 콜롬비아 국민의 **Cédula de Ciudadanía (CC)**와 베네수엘라 이주민의 **Permiso por Protección Temporal (PPT)**을 지원합니다.

  데이터를 실시간으로 조회하나요?

    네, API가 공식 정부 출처에 직접 연결하여 **실시간** 최신 정보를 제공하므로 항상 신원의 최신 상태를 확인할 수 있습니다.

일반 텍스트 Markdown 레퍼런스

### 엔드포인트

```
GET https://api.verifik.co/v2/co/cedula
```

- 헤더: `Accept: application/json`, `Authorization: Bearer <token>`
- 필수 쿼리 매개변수: `documentType`(`CC` | `PPT`), `documentNumber`(5~10자, 공백이나 마침표 없음).
