# 앱 등록 전화번호 검증 확인

> 앱 등록 과정에서 사용자의 전화번호로 전송된 OTP를 검증합니다
> Canonical docs: https://docs.verifik.co/verifik-ko/resources/app-registrations/validate-an-app-registration-phone-validation/

### Endpoint

**PUT** `https://api.verifik.co/v2/phone-validations`

이 엔드포인트는 앱 등록(온보딩) 과정에서 사용자의 전화번호로 전송된 일회용 비밀번호(OTP)를 검증합니다. 사용자가 입력한 OTP가 올바른지 확인하고 그에 따라 검증 상태를 업데이트합니다. 이 경로는 앱 등록 플로우를 진행 중인 사용자를 위해 특별히 설계되었습니다.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `phone` | `string` | Yes | — | 전화번호 검증을 생성할 때 사용한 전화번호입니다. 처리 중에 공백은 자동으로 제거됩니다 Example: `62647737`. |
| `countryCode` | `string` | Yes | — | +XXX 형식의 전화번호 국가 코드 (예: 파나마 +507, 미국 +1). + 뒤에 1~3자리 숫자가 와야 합니다 |
| `otp` | `number` | Yes | — | 사용자의 전화번호로 전송된 일회용 비밀번호(OTP) Example: `123456`. |
| `project` | `string` | No | — | 프로젝트의 고유 식별자입니다. 선택 사항이며 검증 대상을 좁히는 데 도움이 됩니다 |
| `projectFlow` | `string` | No | — | 프로젝트 플로우의 고유 식별자입니다. 선택 사항이며 검증 대상을 좁히는 데 도움이 됩니다 |
| `phoneGateway` | `string` | No | — | 사용된 전송 방식: sms, whatsapp 또는 none |

### Example Request Body

```json
{
  "phone": "62647737",
  "countryCode": "+507",
  "otp": 123456
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "_id": "674de8df21c72be3cc42b8a7",
    "status": "validated",
    "countryCode": "+507",
    "phone": "62647737",
    "type": "onboarding",
    "showFaceLivenessRecommendation": false
  }
}
```

#### 403

```json
{
  "code": "otp_does_not_match",
  "message": "403:otp_does_not_match"
}
```

#### 404

```json
{
  "code": "phone_validation_not_found",
  "message": "404:phone_validation_not_found"
}
```

#### 409

```json
{
  "code": "MissingParameter",
  "message": "missing phone\n. missing countryCode\n. missing otp"
}
```

#### 409 (Invalid Country Code Format)

```json
{
  "code": "MissingParameter",
  "message": "Invalid countryCode format. CountryCode should be in the format + followed by 1 to 3 digits."
}
```

> **WARNING**
`App Registration Phone Validations`를 검증할 때 사용할 JWT 토큰은 `App Registration` 생성 시 제공됩니다. 이 요청을 인증하려면 [앱 등록](/verifik-ko/resources/app-registrations/create-an-app-registration)을 생성할 때 반환된 토큰을 사용해야 합니다.

### 참고

- **온보딩 플로우**: 이 엔드포인트는 전화번호 검증이 온보딩 과정에 포함된 앱 등록 진행 중인 사용자를 위해 특별히 설계되었습니다.
- **OTP 만료**: OTP는 유효 기간이 제한되어 있으며(일반적으로 10분) 정해진 시간이 지나면 만료됩니다. 만료된 OTP는 검증할 수 없습니다.
- **상태 업데이트**: 검증에 성공하면 전화번호 검증 상태가 자동으로 "validated"로 업데이트되고 추가 온보딩 단계가 시작될 수 있습니다.
- **웹훅 이벤트**: 검증 이벤트는 추적 및 연동을 위한 웹훅 알림을 발생시킵니다.
- **얼굴 라이브니스**: 일부 프로젝트 플로우에서는 온보딩 과정의 일부로 전화번호 검증 후 얼굴 라이브니스 검증을 권장할 수 있습니다.
- **앱 등록 연결**: 이 엔드포인트로 검증하면 전화번호 검증이 사용자의 앱 등록 레코드에 자동으로 연결됩니다.
- **전화번호 형식**: 처리 중에 전화번호의 공백이 자동으로 제거됩니다.
- **국가 코드 형식**: 국가 코드는 `+XXX` 형식이어야 하며 X는 숫자입니다(1~3자리).

일반 텍스트 Markdown 레퍼런스

### 엔드포인트

```
PUT https://api.verifik.co/v2/phone-validations
```

- 본문 매개변수: `phone`, `countryCode`, `otp`, `project`, `projectFlow`, `phoneGateway`
