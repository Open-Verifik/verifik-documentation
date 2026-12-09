# 🇺🇸 캔자스주(미국) — 운전면허

> GET /v2/usa/kansas/driver-license. 면허 번호·생년월일·이름으로 캔자스주 운전면허를 조회합니다.
> Canonical docs: https://docs.verifik.co/verifik-ko/driver-validation/kansas-driver-license/

### Endpoint

**GET** `https://api.verifik.co/v2/usa/kansas/driver-license`

documentNumber(면허 번호), dateOfBirth(생년월일, DD/MM/YYYY), firstName, lastName을 쿼리 매개변수로 전달합니다. 날짜 형식은 API 요구사항을 따르세요.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentNumber` | `string` | Yes | — | 캔자스주 운전면허 번호. Example: `K12345678`. |
| `dateOfBirth` | `string` | Yes | — | 생년월일 (DD/MM/YYYY). Example: `29/01/1974`. |
| `firstName` | `string` | Yes | — | 이름. Example: `MATEO`. |
| `lastName` | `string` | Yes | — | 성. Example: `VERIFIK`. |

### Example Query

```json
{
  "documentNumber": "K12345678",
  "dateOfBirth": "29/01/1974",
  "firstName": "MATEO",
  "lastName": "VERIFIK"
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "cdlStatus": "",
    "currentCredentialInformation": [
      {
        "credentialType": "Driver's License",
        "issueDate": "03/04/2020",
        "expirationDate": "01/29/2026"
      }
    ],
    "dateOfBirth": "29/1/1974",
    "dlNumber": "K02884565",
    "dlStatus": "Valid",
    "documentNumber": "K12345678",
    "firstName": "MATEO",
    "lastName": "VERIFIK",
    "systemGeneratedDl": "N"
  },
  "signature": {
    "dateTime": "January 19, 2024 4:36 PM",
    "message": "Certified by Verifik.co"
  },
  "id": "1Q8UH"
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
  "message": "missing documentNumber\n. missing dateOfBirth\n. missing firstName\n. missing lastName\n"
}
```

#### 409 (형식)

```json
{
  "code": "MissingParameter",
  "message": "dateOfBirth format required: DD/MM/YYYY\n"
}
```

**캔자스주**에서 발급된 운전면허의 **상태, 제한, 승인(endorsement), 지정(designation)** 등을 API로 검증합니다. 유효한 면허 번호와 필수 본인 확인 파라미터를 전달하면, 면허 상태·만료일·제한·승인·지정 등의 세부 정보를 응답으로 받을 수 있습니다.

**운전 자격 확인** 및 **규정 준수** 워크플로에 활용할 수 있습니다.

일반 텍스트 Markdown 레퍼런스

### Endpoint

```
GET https://api.verifik.co/v2/usa/kansas/driver-license
```

- Query params: `documentNumber`, `dateOfBirth`, `firstName`, `lastName`
