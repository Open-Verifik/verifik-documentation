# 미국의 기업 확인

> Verifik KYB API로 미국 기업을 검증하세요. 공식 출처에 연결하여 몇 초 만에 기업 데이터를 확인할 수 있습니다.
> Canonical docs: https://docs.verifik.co/verifik-ko/business-validation/united-states/

### Endpoint

**GET** `https://api.verifik.co/v2/usa/company`

SEC EDGAR 데이터를 사용하여 전체 또는 일부 기업명으로 미국 회사를 조회합니다. 카탈로그 이름: United States - United States Business Verification (usa_api_company). GET 요청에 필수 쿼리 매개변수 business를 보내세요. 정가는 호출당 $0.30입니다. 구독 요금제에서는 더 저렴할 수 있습니다.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `business` | `string` | Yes | — | 회사명 전체 또는 일부. Example: `APPLE INC`. |

### Example Query

```json
{
  "business": "APPLE INC"
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "addresses": {
      "mailing": {
        "street1": "ONE APPLE PARK WAY",
        "street2": null,
        "city": "CUPERTINO",
        "stateOrCountry": "CA",
        "zipCode": "95014",
        "stateOrCountryDescription": "CA",
        "isForeignLocation": 0,
        "foreignStateTerritory": null,
        "country": null,
        "countryCode": null
      },
      "business": {
        "street1": "ONE APPLE PARK WAY",
        "street2": null,
        "city": "CUPERTINO",
        "stateOrCountry": "CA",
        "zipCode": "95014",
        "stateOrCountryDescription": "CA",
        "isForeignLocation": null,
        "foreignStateTerritory": null,
        "country": null,
        "countryCode": null
      }
    },
    "categor": "Large accelerated filer",
    "cik": "0000320193",
    "description": "",
    "ein": "942404110",
    "entityType": "operating",
    "exchanges": [
      "Nasdaq"
    ],
    "fiscalYearEnd": "0927",
    "flags": "",
    "formerNames": [
      {
        "name": "APPLE INC",
        "from": "2007-01-10T05:00:00.000Z",
        "to": "2019-08-05T04:00:00.000Z"
      },
      {
        "name": "APPLE COMPUTER INC",
        "from": "1994-01-26T05:00:00.000Z",
        "to": "2007-01-04T05:00:00.000Z"
      },
      {
        "name": "APPLE COMPUTER INC/ FA",
        "from": "1997-07-28T04:00:00.000Z",
        "to": "1997-07-28T04:00:00.000Z"
      }
    ],
    "investorWebsite": "",
    "name": "Apple Inc.",
    "phone": "(408) 996-1010",
    "sic": "3571",
    "sicDescription": "Electronic Computers",
    "stateOfIncorporation": "CA",
    "stateOfIncorporationDescription": "CA",
    "tickers": [
      "AAPL"
    ],
    "website": "",
    "business": "APPLE INC"
  },
  "signature": {
    "dateTime": "October 10, 2025 5:45 PM",
    "message": "Certified by Verifik.co"
  },
  "id": "N2A12"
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
  "message": "missing business\n"
}
```

#### 500

```json
{
  "code": "InternalServerError",
  "message": "Server error."
}
```

Verifik의 기업 확인 API는 SEC EDGAR의 공식 정부 데이터를 사용하여 미국 기업을 인증하도록 돕습니다. KYB(Know Your Business) 절차를 간소화하고, 사기를 예방하며, 모든 규제 요건을 손쉽게 충족하도록 설계되었습니다.

기업, 파트너, 공급업체의 적법성을 빠르고 안전하게 자동으로 확인해야 하는 기업을 위해 만든 연동입니다.

## 이 API는 무엇을 검증하나요?

API는 공식 SEC EDGAR 기록에 직접 연결하여 다음을 검증합니다:

-   **회사명 및 정보**: 기업명을 통한 미국 회사 조회를 지원합니다.
-   **기업 정보**: 회사명, CIK, EIN, 주소, 법인 유형, 거래소, 티커, SIC 코드 등을 반환합니다.
-   **회사 일치 여부**: 회사 정보가 공식 SEC 기록과 일치하는지 확인합니다.

이 정보를 확인하면 상대 기업이 적법하게 등록된 곳임을 확신할 수 있어 사기 위험이 크게 줄고 규정 준수가 보장됩니다.

## API 참조

### 참고

- 일치 품질을 높이려면 정확한 이름을 사용하세요. 일부 이름도 허용되지만 여러 결과가 반환될 수 있습니다.

---

## 일반적인 사용 사례

-   **B2B 온보딩**: 파트너나 공급업체 등록 시 기업을 즉시 확인하세요.
-   **금융 서비스**: 계좌 개설이나 거래 처리 전에 기업을 인증하세요.
-   **규정 준수 및 실사**: KYC/KYB 절차에서 기업 정보를 검증하세요.
-   **전자상거래 및 마켓플레이스**: 플랫폼 판매를 허용하기 전에 기업의 적법성을 확인하세요.

## 공식 출처 및 신뢰성

공식 SEC EDGAR 출처에 직접 연결하여 검증된 최신 정보를 제공합니다.
모든 조회는 보안 및 규제 기준을 엄격히 준수하여 처리됩니다.

## 주요 이점

-   **자동화된 규정 준수**: 비즈니스 파트너에게 불편을 주지 않고 KYB 확인을 간소화해 사기를 예방하세요.
-   **즉각적인 결과**: 몇 초 만에 검증을 처리하여 실시간 기업 온보딩에 적합합니다.
-   **신뢰할 수 있는 데이터**: 공식 SEC 기록에서 직접 가져온 데이터를 활용하세요.
-   **간편한 연동**: REST API로 쉽게 연결하거나 호환 SDK를 사용하세요.

## 규정 준수 및 보안

데이터 보안을 최우선으로 합니다. Verifik은 고급 암호화(HTTPS/TLS 1.3)와 엄격한 개인정보 관리 기준으로 기밀성을 보장합니다.
서비스 가용성을 연중무휴 24시간 모니터링하며, 역할 기반 접근 제어로 팀의 접근을 안전하게 보호합니다.

## Verifik 소개

Verifik은 라틴아메리카, 북미 및 그 외 지역에서 신원 확인, 규정 준수, 사기 방지를 선도하는 플랫폼입니다.
Verifik API는 KYC, KYB, AML, 생체 인증 절차를 자동화하고 콜롬비아, 멕시코, 페루, 칠레, 우루과이, 아르헨티나, 브라질, 미국 등의 공식 데이터 출처와 기업을 연결합니다.

일반 텍스트 Markdown 레퍼런스

### 엔드포인트

```
GET https://api.verifik.co/v2/usa/company
```

- 쿼리 매개변수: `business`
