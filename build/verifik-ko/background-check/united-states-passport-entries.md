# 미국 - 여권 및 미국 입국 기록

> 여행자 및 여권 필드를 사용하여 여권과 연계된 미국 출입국 정보를 조회합니다
> Canonical docs: https://docs.verifik.co/verifik-ko/background-check/united-states-passport-entries/

### Endpoint

**GET** `https://api.verifik.co/v2/passport/us/entries`

firstName, lastName, dateOfBirth, passportNumber, passportCountry를 쿼리 매개변수로 제출하세요. 날짜 형식은 연동 규격과 일치해야 합니다(일반적으로 YYYY-MM-DD 또는 dd/mm/yyyy).

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `firstName` | `string` | Yes | — | 여권에 기재된 여행자의 이름. Example: `JOHN`. |
| `lastName` | `string` | Yes | — | 여권에 기재된 여행자의 성. Example: `DOE`. |
| `dateOfBirth` | `string` | Yes | — | 생년월일(프로젝트에서 합의한 형식을 사용하세요). Example: `1990-01-15`. |
| `passportNumber` | `string` | Yes | — | 기계 판독식 여권 번호. Example: `P12345678`. |
| `passportCountry` | `string` | Yes | — | 여권 발급 국가(연동에 따라 ISO 코드 또는 국가명). Example: `CO`. |

### Example Query

```json
{
  "firstName": "JOHN",
  "lastName": "DOE",
  "dateOfBirth": "1990-01-15",
  "passportNumber": "P12345678",
  "passportCountry": "CO"
}
```

### Sample Responses

#### 200

```json
{
  "data": {},
  "signature": {
    "dateTime": "October 10, 2025 7:10 PM",
    "message": "Certified by Verifik.co"
  },
  "id": "EXAMPLE"
}
```

#### 404

```json
{
  "code": "NotFound",
  "message": "Record not found."
}
```

이 엔드포인트를 사용하여 스크리닝 및 규정 준수 업무에 필요한 **여권 연계 미국 여행 이력**(입국 및 출국)을 요청하세요. 여행자의 신원 필드와 여권 식별 정보를 쿼리 매개변수로 제공합니다.

## API 참조

### 참고

- 이 제품의 **이용 가능 여부**는 제한될 수 있습니다. 프로덕션에서 사용하기 전에 담당 계정 팀에 확인하세요.
- **필드 형식**(특히 `dateOfBirth`)은 Verifik 연동에서 사용하는 규격을 따라야 합니다.

일반 텍스트 Markdown 레퍼런스

### 엔드포인트

```
GET https://api.verifik.co/v2/passport/us/entries
```

- 쿼리 매개변수: `firstName`, `lastName`, `dateOfBirth`, `passportNumber`, `passportCountry`
