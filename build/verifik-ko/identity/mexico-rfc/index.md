# 멕시코 — RFC 및 세무 규정 준수(`CURP ↔ RFC`)

> Verifik KYC 및 KYB API로 공식 멕시코 SAT RFC(Registro Federal de Contribuyentes), homoclave, CURP 역방향 조회, SAT 제69조 / 제69-B조 규정 준수 심사를 조회하고 검증합니다.
> Canonical docs: https://docs.verifik.co/verifik-ko/identity/mexico-rfc/

### Endpoint

**GET** `https://api.verifik.co/v2/mx/rfc`

공식 멕시코 SAT RFC(Registro Federal de Contribuyentes), homoclave, CURP 역방향 조회, SAT 제69조 / 제69-B조 규정 준수 심사를 조회하고 검증합니다. 별칭 GET /v2/mx/sat/rfc로도 사용할 수 있습니다.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentNumber` | `string` | Yes | — | 멕시코 CURP(18자) 또는 RFC(*Persona Moral* 12자, *Persona Física* 13자). 대소문자를 구분하지 않습니다. Example: `LOPE900501HDFGRN01` or `LOPE9005011A8`. |
| `documentType` | `string` | No | `Auto-detected` | 문서 유형: CURP 또는 RFC. 생략하면 documentNumber 길이로 자동 추론됩니다. Example: `CURP` / `RFC`. |

### Example Query

```json
{
  "documentNumber": "LOPE900501HDFGRN01",
  "documentType": "CURP"
}
```

### Sample Responses

#### 200 (Persona Física — Clean)

```json
{
  "data": {
    "documentType": "CURP",
    "documentNumber": "LOPE900501HDFGRN01",
    "curp": "LOPE900501HDFGRN01",
    "rfc": "LOPE9005011A8",
    "homoclave": "1A8",
    "personType": "FISICA",
    "checkDigitValid": true,
    "firstName": "ANA",
    "lastName": "LOPEZ RUIZ",
    "fullName": "ANA LOPEZ RUIZ",
    "paternalSurname": "LOPEZ",
    "maternalSurname": "RUIZ",
    "dateOfBirth": "1990-05-01",
    "gender": "FEMENINO",
    "sex": "M",
    "state": "CIUDAD DE MEXICO",
    "stateCode": "DF",
    "country": "Mexico",
    "nationality": "Mexican",
    "satCompliance": {
      "isFlagged": false,
      "in69B": false,
      "status69B": null,
      "inArt69": false,
      "categoriesArt69": [],
      "records": []
    }
  },
  "signature": {
    "dateTime": "October 29, 2026 2:30 PM",
    "message": "Certified by Verifik.co"
  }
}
```

#### 200 (RFC Lookup — Flagged in Art. 69 / 69-B)

```json
{
  "data": {
    "documentType": "RFC",
    "documentNumber": "AAA080808HL8",
    "curp": null,
    "rfc": "AAA080808HL8",
    "homoclave": "HL8",
    "personType": "MORAL",
    "checkDigitValid": true,
    "firstName": null,
    "lastName": null,
    "fullName": "AAA Y ASOCIADOS DISTRIBUIDORA, S.A. DE C.V.",
    "paternalSurname": null,
    "maternalSurname": null,
    "dateOfBirth": null,
    "incorporationDate": "2008-08-08",
    "gender": null,
    "sex": null,
    "state": null,
    "stateCode": null,
    "country": "Mexico",
    "nationality": "Mexican",
    "satCompliance": {
      "isFlagged": true,
      "in69B": true,
      "status69B": "Definitivo",
      "inArt69": false,
      "categoriesArt69": [],
      "records": [
        {
          "listType": "69B",
          "taxpayerName": "AAA Y ASOCIADOS DISTRIBUIDORA, S.A. DE C.V.",
          "personType": "MORAL",
          "situation": "Definitivo",
          "presumptionSatNotice": "500-05-2016-39369 de fecha 01 de diciembre de 2016",
          "presumptionSatDate": "03/01/2017",
          "presumptionDofDate": "09/01/2017",
          "definitiveSatNotice": "500-05-2017-16236 de fecha 22 de mayo de 2017",
          "definitiveSatDate": "22/06/2017",
          "definitiveDofDate": "10/07/2017"
        }
      ]
    }
  },
  "signature": {
    "dateTime": "October 29, 2026 2:30 PM",
    "message": "Certified by Verifik.co"
  }
}
```

#### 404 (Not Found)

```json
{
  "code": "NotFound",
  "message": "Record not found."
}
```

#### 409 (Invalid Format)

```json
{
  "code": "InvalidRfc",
  "message": "Invalid RFC format. Must be a valid 12-character (Persona Moral) or 13-character (Persona Física) Mexican RFC."
}
```

#### 409 (Missing Parameter)

```json
{
  "code": "MissingParameter",
  "message": "\"documentNumber\" is required"
}
```

Verifik의 **멕시코 RFC API**는 멕시코 **CURP**(*Clave Única de Registro de Población*)와 공식 **RFC**(*Registro Federal de Contribuyentes*) 간의 양방향 조회와 세무 규정 준수 확인을 지원합니다:

- **정방향 조회(`CURP → RFC`)**: 18자리 CURP를 전달하면 국민의 검증된 전체 이름, 인적 사항, 13자리 RFC, 3자리 homoclave, 세무 규정 준수 상태를 조회합니다.
- **역방향 조회(`RFC → CURP`) 및 법인 조회**: 13자리 **Persona Física RFC** 또는 12자리 **Persona Moral RFC**를 전달하면 공식 구조와 검증 숫자를 검증하고, 개인의 경우 18자리 CURP와 전체 인적 기록을 조회하며, 법인의 경우 등록된 법인 정보와 세무 규정 준수 상태를 조회합니다.
- **공식 세무 규정 준수 심사(제69조 및 제69-B조)**: 모든 조회에서 RFC를 공식 세무 규정 준수 등록부(제69-B조 가장 거래 목록과 제69조의 확정, 납부 대상, 소재 불명, 유죄 판결, 취소된 세금 채무 목록 포함)와 자동으로 대조합니다.

---

## 이 API는 무엇을 검증하나요?

- **양방향 `CURP ↔ RFC` 및 homoclave**: CURP에서 활성 상태의 13자리 RFC와 3자리 homoclave를 조회하거나, 13자리 RFC에서 18자리 `curp`와 인적 신원을 역방향으로 조회합니다.
- **구조 및 모듈로 11 검증 숫자 확인**: 12자리(*Persona Moral*) 및 13자리(*Persona Física*) RFC를 공식 부속서 III의 모듈로 11 검증 알고리즘으로 검증합니다(`checkDigitValid`, `personType`).
- **인적 사항 및 이름 확인**: 등록된 법적 이름을 `firstName`, `paternalSurname`, `maternalSurname`, `dateOfBirth`(법인의 경우 `incorporationDate`), `gender`, `state`로 나누어 반환합니다.
- **세무 규정 준수 및 블랙리스트 심사(`satCompliance`)**: RFC를 공식 제69-B조(*Presuntos*, *Definitivos*, *Desvirtuados*, *Sentencia Favorable*) 및 제69조(*Créditos Firmes*, *Exigibles*, *No Localizados*, *Sentencias*, *Cancelados*) 등록부와 대조합니다.
- **암호화 서명**: 출처와 무결성을 인증하는 타임스탬프가 포함된 Verifik 암호화 서명이 포함됩니다.

---

## 응답 필드

| 필드 | 유형 | 설명 |
| --- | --- | --- |
| `documentType` | string | 요청했거나 자동 감지된 입력 문서 유형(`"CURP"` 또는 `"RFC"`). |
| `documentNumber` | string | 대문자로 정규화된 입력 식별자(`CURP` 또는 `RFC`). |
| `curp` | string \| null | 국민의 18자리 CURP(*Personas Físicas*의 경우 CURP로 조회할 때와 13자리 RFC로 역방향 조회할 때 모두 제공됩니다). |
| `rfc` | string | 12자리(*Persona Moral*) 또는 13자리(*Persona Física*)의 전체 멕시코 RFC. |
| `homoclave` | string | SAT 공식 3자리 homoclave(동명이인 구분 문자 2자 + 검증 숫자 1자). |
| `personType` | string | `"FISICA"`(13자리 개인 RFC) 또는 `"MORAL"`(12자리 법인 RFC). |
| `checkDigitValid` | boolean | 마지막 문자가 공식 SAT 부속서 III의 모듈로 11 검증 숫자와 일치하는지 나타냅니다. |
| `firstName` | string \| null | *Personas Físicas*의 이름. |
| `paternalSurname` | string \| null | *Personas Físicas*의 첫 번째 성(*apellido paterno*). |
| `maternalSurname` | string \| null | *Personas Físicas*의 두 번째 성(*apellido materno*). |
| `fullName` | string | 전체 법적 이름(*Persona Física*) 또는 법인명(*Persona Moral*의 *Razón Social*). |
| `dateOfBirth` | string \| null | `YYYY-MM-DD` 형식의 생년월일(*Personas Físicas*). |
| `incorporationDate` | string \| null | `YYYY-MM-DD` 형식의 설립일(12자리 RFC로 조회할 때의 *Personas Morales*). |
| `state` / `stateCode` | string \| null | 멕시코 연방 주 이름과 2자리 RENAPO 코드. |
| `satCompliance` | object | SAT 제69조 및 제69-B조 공식 세무 규정 준수 요약(`isFlagged`, `in69B`, `status69B`, `inArt69`, `categoriesArt69`, `records`). |

---

## 요금

| 엔드포인트 코드 | 엔드포인트 URL | 성공한 조회당 가격 |
| --- | --- | --- |
| `mexico_api_rfc_lookup` | `GET /v2/mx/rfc` | **$0.30 USD** |

*참고: 다른 멕시코 신원 엔드포인트(`/v2/mx/curp`, `/v2/mx/cedula-profesional`)와 마찬가지로 실패한 조회(404 또는 409 등)는 크레딧을 소모하지 않습니다.*

---

## 샌드박스 및 테스트

**샌드박스 환경**(`mode: sandbox`)에서 테스트할 때는 실제 크레딧이 차감되지 않으며 항상 동일한 모의 데이터가 반환됩니다:

- **CURP 성공 프로필**: `documentNumber=LOPE900501HDFGRN01&documentType=CURP`를 사용하세요. 테스트 인물 `ANA LOPEZ RUIZ`와 RFC `LOPE9005011A8`, `homoclave: "1A8"`, 문제없는 `satCompliance`를 반환합니다.
- **RFC 성공 프로필**: `documentNumber=LOPE9005011A8&documentType=RFC`(또는 유효한 12/13자리 RFC)를 사용하세요. 항상 동일한 신원 필드와 `satCompliance` 필드를 반환합니다.
- **404 트리거**: `documentNumber=LOPE900404HDFNTF01`(CURP) 또는 `documentNumber=LOPE900404NTF`(RFC)를 사용하세요. HTTP 404 `Record not found.`를 반환합니다.

---

## 일반적인 사용 사례

- **양방향 KYC 및 세무 온보딩**: 사용자가 CURP와 RFC 중 무엇을 제공하든 CURP와 공식 SAT RFC를 모두 수집하세요.
- **KYB 공급업체 심사(제69-B조 EFOS)**: 대금을 지급하거나 CFDI 송장을 공제하기 전에 공급업체와 거래 상대방을 공식 SAT 제69-B조(*Empresas que Facturan Operaciones Simuladas*) 및 제69조 세금 체납자 목록과 자동으로 대조하세요.
- **핀테크 및 CFDI 청구 규정 준수**: 전자 송장을 발행하기 전에 고객의 12자리 또는 13자리 RFC 검증 숫자가 유효하고 법적 이름과 일치하는지 검증하세요.
- **급여 및 인사 검증**: 신규 입사자의 RFC가 활성 상태이고 인적 기록이 일관된지 확인하세요.

---

## 관련 엔드포인트

- [🇲🇽 멕시코 — CURP](/verifik-ko/identity/mexico): CURP를 통한 종합 인적 정보 검증.
- [🇲🇽 멕시코 — 전문 면허](/verifik-ko/identity/mexico-cedula-profesional): 공식 대학 학위와 전문 면허를 조회합니다.
- [🇲🇽 멕시코 — INE 검증](/verifik-ko/identity/mexico-ine): 멕시코 공식 유권자 신분증을 검증합니다.

일반 텍스트 Markdown 레퍼런스

### 엔드포인트

```
GET https://api.verifik.co/v2/mx/rfc
```

- 쿼리 매개변수: `documentNumber`, `documentType`
