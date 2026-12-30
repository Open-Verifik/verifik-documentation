# 앱 등록 전화 검증 생성

> 앱 등록용 전화 검증을 생성하여 사용자의 전화번호를 확인합니다
> Canonical docs: https://docs.verifik.co/verifik-ko/resources/app-registrations/create-an-app-registration-phone-validation/

### Endpoint

**POST** `https://api.verifik.co/v2/phone-validations/app-registration`

전화 검증은 앱 등록 과정에서 전화번호를 처리하고 검증하는 Verifik 시스템 내 인스턴스입니다. 이 절차는 사용자 전화번호의 진위를 보장하고 SMS 또는 WhatsApp 전송 방식으로 안전하게 확인합니다.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `project` | `string` | Yes | — | 이 전화 검증을 사용할 프로젝트의 고유 식별자 Example: `507f1f77bcf86cd799439011`. |
| `validationMethod` | `string` | Yes | — | 검증 방법. verificationCode여야 합니다 |
| `phone` | `string` | Yes | — | 검증할 전화번호. 처리 과정에서 공백이 자동으로 제거됩니다 Example: `62647737`. |
| `countryCode` | `string` | Yes | — | +XXX 형식의 전화번호 국가 코드 (예: 파나마 +507, 미국 +1). + 뒤에 1~3자리 숫자가 와야 합니다 |
| `type` | `string` | Yes | — | 검증 유형. validation, login, onboarding, oneTimeLink 중 하나여야 합니다 Values: `validation`, `login`, `onboarding`, `oneTimeLink`. |
| `expiresAt` | `string` | No | `expiration` | 검증 코드의 선택적 만료일. 제공하지 않으면 기본 만료 시간이 설정됩니다. 형식: ISO 8601(예: 2024-12-31T23:59:59.000Z) |
| `redirectUrl` | `string` | No | — | 검증 후 리디렉션할 선택적 URL |
| `webhookUrl` | `string` | No | — | 검증 알림을 위한 선택적 웹훅 URL |
| `identityUrl` | `string` | No | — | 선택적 신원 확인 URL |
| `requires2FA` | `boolean` | No | `s` | 2단계 인증 필요 여부를 나타내는 선택적 플래그. 기본값은 false입니다 |
| `ipAddress` | `string` | No | — | 사용자의 선택적 IP 주소 |

### Example Request Body

```json
{
  "project": "507f1f77bcf86cd799439011",
  "validationMethod": "verificationCode",
  "phone": "62647737",
  "countryCode": "+507",
  "type": "onboarding"
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "client": "507f1f77bcf86cd799439013",
    "project": "507f1f77bcf86cd799439011",
    "projectFlow": "507f1f77bcf86cd799439015",
    "status": "sent",
    "countryCode": "+507",
    "phone": "62647737",
    "phoneGateway": "whatsapp",
    "otp": "<bcrypt_hashed_otp>",
    "expiresAt": "2024-12-02T17:15:35.000Z",
    "phoneData": {},
    "type": "validation",
    "redirectUrl": "https://api.verifik.co",
    "requires2FA": false,
    "ipAddress": "172.17.0.1",
    "language": "en",
    "_id": "674de8df21c72be3cc42b8a7",
    "updatedAt": "2024-12-02T17:05:36.788Z",
    "createdAt": "2024-12-02T17:05:36.788Z",
    "__v": 0,
    "new": true
  }
}
```

#### 409

```json
{
  "code": "MissingParameter",
  "message": "missing project\n. missing validationMethod\n. missing phone\n. missing countryCode\n. missing type"
}
```

#### 409 (Invalid Country Code Format)

```json
{
  "code": "MissingParameter",
  "message": "Invalid countryCode format. CountryCode should be in the format + followed by 1 to 3 digits."
}
```

#### 404 (Project Not Found)

```json
{
  "code": "project_not_found",
  "message": "404:project_not_found"
}
```

#### 404 (Project Flow Not Found)

```json
{
  "code": "projectFlow_not_found",
  "message": "404:projectFlow_not_found"
}
```

> **WARNING**
`App Registration Phone Validations`를 생성할 때 사용할 JWT 토큰은 `App Registration` 생성 시 제공됩니다. 이 요청을 인증하려면 [앱 등록](/verifik-ko/resources/app-registrations/create-an-app-registration)을 생성할 때 반환된 토큰을 사용해야 합니다.

#### 검증 방법 값

| 값 | 설명 |
| --- | --- |
| `verificationCode` | 확인을 위해 전화번호로 일회용 비밀번호(OTP)를 전송합니다 |

#### 유형 값

| 값 | 설명 |
| --- | --- |
| `onboarding` | 사용자 등록 중 전화 확인(앱 등록에 권장) |
| `validation` | 일반 전화번호 검증 |
| `login` | 사용자 로그인 중 전화 확인 |
| `oneTimeLink` | 일회용 링크 검증 |

### 참고

- **국가 번호 형식**: `countryCode`는 `+XXX` 형식이어야 하며 X는 숫자입니다(1~3자리). 예: `+1`, `+507`, `+52`.
- **전화번호**: 전화번호의 공백은 처리 과정에서 자동으로 제거됩니다.
- **OTP 보안**: 보안을 위해 OTP는 저장 전에 bcrypt로 암호화됩니다.
- **기본 게이트웨이**: 프로젝트 플로우 구성에 따라 전화 검증의 기본 전송 방식은 WhatsApp입니다.
- **자동 연결**: app-registration 엔드포인트로 생성하면 전화 검증이 사용자의 앱 등록 레코드에 자동으로 연결됩니다.
- **크레딧 차감**: 이 엔드포인트는 SmartEnroll 요금제에서 크레딧을 자동으로 차감합니다.
- **앱 등록 필요**: 이 엔드포인트에는 활성 앱 등록 세션이 필요합니다. 앱 등록 생성 시 반환된 토큰을 사용해야 합니다.

일반 텍스트 Markdown 레퍼런스

### 엔드포인트

```
POST https://api.verifik.co/v2/phone-validations/app-registration
```

- 본문 매개변수: `project`, `validationMethod`, `phone`, `countryCode`, `type`, `expiresAt`, `redirectUrl`, `webhookUrl`, `identityUrl`, `requires2FA`, `ipAddress`
