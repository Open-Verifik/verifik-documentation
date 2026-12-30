# 글로벌 - 전화번호 기본 조회

> GET 또는 POST /v2/look-ups/phone-basic으로 전 세계 전화번호의 회선 정보(통신사, 회선 유형, 활성 여부, 번호 이동 신호)를 조회합니다. 성공한 조회당 고정 가격입니다.
> Canonical docs: https://docs.verifik.co/verifik-ko/identity/phone-basic/

### Endpoint

**GET** `https://api.verifik.co/v2/look-ups/phone-basic`

Phone Basic 서비스는 전 세계 휴대전화 또는 유선 번호의 회선 정보(현재 및 최초 통신사, 회선 유형, SIM 유형, 회선 활성 여부, 번호 이동 신호)를 반환합니다. 소유자 이름, 성별, 주소, 온라인 활동은 반환하지 않습니다. countryCode(숫자 국가 번호)와 phone(국내 번호, 국가…

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `countryCode` | `string` | Yes | — | ISO2가 아닌 숫자 국가번호. 예: 콜롬비아 57, 미국 1. |
| `phone` | `string` | Yes | — | 조회할 회선의 국내 번호. 국가번호, 공백, 구두점은 제외합니다. Example: `3006094511`. |

### Example Query

```json
{
  "countryCode": "57",
  "phone": "3006094511"
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "about": "Carrier X",
    "countryCode": "57",
    "lineDetails": {
      "activeSinceDays": 900,
      "carrier": "Carrier X",
      "isActive": true,
      "isDisposable": false,
      "isPorted": true,
      "lastPortedDate": "2023-11-02T14:20:00Z",
      "lineType": "MOBILE",
      "numberOfPorts": 1,
      "originalCarrier": "Carrier Y",
      "simType": "POSTPAID"
    },
    "phone": "3006094511",
    "phones": [
      {
        "countryCode": "CO",
        "dialingCode": 57,
        "e164Format": "+573006094511",
        "nationalFormat": "3006094511"
      }
    ]
  },
  "signature": {
    "dateTime": "March 13, 2024 10:48 PM",
    "message": "Certified by Verifik.co"
  }
}
```

#### 404

```json
{
  "code": "NotFound",
  "message": "Record not found."
}
```

#### 409 (Missing Parameters)

```json
{
  "code": "MissingParameter",
  "message": "countryCode|phone is missing"
}
```

#### 409 (Upstream Unavailable)

```json
{
  "code": "Conflict",
  "message": "Endpoint out of service."
}
```

## API 참조

#### 요금

**성공한 조회당 고정 가격**으로, [Phone Lookup](/verifik-ko/identity/phone-lookup)의 **회선 정보** 구성 요소와 가격이 같습니다. 이 데이터만 필요하고 호출당 비용을 예측하고 싶을 때 사용하세요. **404**(결과 없음)는 과금되지 않습니다.

[전화 조회](/verifik-ko/identity/phone-lookup) (`/v2/look-ups/phone`)는 신원, 회선 정보, 온라인 활동을 함께 반환하며 **동적 요금**이 적용됩니다(반환된 구성 요소별로 과금). 단일 구성 요소 엔드포인트는 다음과 같습니다:

| 엔드포인트 | 반환 내용 | 가격 |
| --- | --- | --- |
| [`/v2/look-ups/id-enrichment`](/verifik-ko/identity/phone-identity-enrichment) | 소유자 신원: `name`, `gender`, `addresses` | 고정 |
| [`/v2/look-ups/phone-basic`](/verifik-ko/identity/phone-basic) | 회선 정보: 통신사, 회선 유형, 활동, 번호 이동 | 고정 |
| [`/v2/look-ups/phone-social`](/verifik-ko/identity/phone-social) | 온라인 활동: 가입된 온라인 서비스 | 고정 |
| [`/v2/look-ups/phone`](/verifik-ko/identity/phone-lookup) | 위 항목 전체(제공되는 경우) | 동적 (반환된 구성 요소의 합계) |

요금제별 가격은 대시보드의 요금 페이지에 있습니다.

### 참고

- **GET**과 **POST**를 모두 지원합니다. POST는 같은 필드를 JSON 본문으로 받습니다.
- `countryCode`는 `CO` 같은 ISO2 국가 코드가 아니라 **숫자 국가번호**(예: `57`)입니다.
- `phone`은 **국내 번호만** 보내고 국가번호를 다시 붙이지 마세요.
- 해당 번호에 대해 알 수 없는 `lineDetails` 필드는 `null`일 수 있습니다. `about`은 Phone Lookup과의 호환성을 위해 통신사 이름을 반복합니다.
- 성공한 조회당 **고정 요금**이 적용됩니다. **404**는 결과가 없다는 뜻이며 **청구되지 않습니다**.
- 요청은 55초 이내에 응답합니다. 조회가 느리면 `Endpoint timed out, try again later.`와 함께 **409**를 반환하며 요금이 청구되지 않습니다.
- 이 엔드포인트는 호출자가 해당 휴대폰의 소유자임을 증명하지 **않습니다**. OTP 확인은 [전화 인증](/verifik-ko/resources/phone-validations)을 사용하세요.

일반 텍스트 Markdown 레퍼런스

### 엔드포인트

```
GET https://api.verifik.co/v2/look-ups/phone-basic
```

- 쿼리 매개변수: `countryCode`, `phone`
