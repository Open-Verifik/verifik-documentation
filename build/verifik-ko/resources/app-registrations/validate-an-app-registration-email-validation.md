# 앱 등록 이메일 검증 확인

> 앱 등록 과정에서 사용자의 이메일 주소로 전송된 OTP를 검증합니다
> Canonical docs: https://docs.verifik.co/verifik-ko/resources/app-registrations/validate-an-app-registration-email-validation/

### Endpoint

**PUT** `https://api.verifik.co/v2/email-validations/{id}`

이 엔드포인트는 온보딩(앱 등록) 과정에서 사용자의 이메일 주소로 전송된 일회용 비밀번호(OTP)를 검증합니다. 사용자가 입력한 OTP가 올바른지 확인하고 그에 따라 검증 상태를 업데이트합니다. 이 경로는 앱 등록 플로우를 진행 중인 사용자를 위해 특별히 설계되었습니다.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Path Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `id` | `string` | Yes | — | 확인할 이메일 검증의 고유 식별자입니다. 이메일 검증을 생성할 때 반환된 _id입니다 |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `email` | `string` | Yes | — | 이메일 검증을 생성할 때 사용한 이메일 주소입니다. 공백은 자동으로 제거되고 소문자로 변환됩니다 Example: `user@example.com`. |
| `otp` | `number` | Yes | — | 사용자의 이메일 주소로 전송된 일회용 비밀번호(OTP) Example: `123456`. |

### Example Path Parameters

```json
{
  "id": "id_123456"
}
```

### Example Request Body

```json
{
  "email": "user@example.com",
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
    "email": "user@example.com",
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
  "code": "email_validation_not_found",
  "message": "404:email_validation_not_found"
}
```

#### 409

```json
{
  "code": "MissingParameter",
  "message": "missing_email_and_otp"
}
```

#### 412

```json
{
  "code": "emailValidation_has_expired",
  "message": "412:emailValidation_has_expired"
}
```

> **WARNING**
`Onboarding Email Validations`를 검증할 때 사용할 JWT 토큰은 `App Registration` 생성 시 제공됩니다. 이 요청을 인증하려면 [앱 등록](/verifik-ko/resources/app-registrations/create-an-app-registration)을 생성할 때 반환된 토큰을 사용해야 합니다.

### 참고

- **온보딩 플로우**: 이 엔드포인트는 이메일 검증이 온보딩 과정에 포함된 앱 등록 진행 중인 사용자를 위해 특별히 설계되었습니다.
- **OTP 만료**: OTP는 유효 기간이 제한되어 있으며(일반적으로 10분) 정해진 시간이 지나면 만료됩니다. 만료된 OTP는 검증할 수 없습니다.
- **상태 업데이트**: 검증에 성공하면 이메일 검증 상태가 자동으로 "validated"로 업데이트되고 추가 온보딩 단계가 시작될 수 있습니다.
- **웹훅 이벤트**: 검증 이벤트는 추적 및 연동을 위한 웹훅 알림을 발생시킵니다.
- **앱 등록 연결**: 이 엔드포인트로 검증하면 이메일 검증이 사용자의 앱 등록 레코드에 자동으로 연결됩니다.
- **이메일 형식**: 처리 중에 이메일 주소는 자동으로 소문자로 변환되고 공백이 제거됩니다.
- **데모 모드**: 프로젝트가 데모 모드이면 테스트 목적으로 특별한 데모 OTP가 허용될 수 있습니다.

일반 텍스트 Markdown 레퍼런스

### 엔드포인트

```
PUT https://api.verifik.co/v2/email-validations/{id}
```

- 경로 매개변수: `id`
- 본문 매개변수: `email`, `otp`
