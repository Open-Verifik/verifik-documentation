# 앱 등록 생성

> 사용자 인증 및 검증을 위한 새 앱 등록을 생성합니다
> Canonical docs: https://docs.verifik.co/verifik-ko/resources/app-registrations/create-an-app-registration/

### Endpoint

**POST** `https://api.verifik.co/v2/app-registrations`

특정 프로젝트와 프로젝트 플로우에 대해 사용자 온보딩, KYC 검증, 인증을 시작하는 앱 등록 인스턴스를 생성합니다. 문서, 이메일, 전화, 생체 인증을 연결하기 위한 120분 유효의 범위 제한 JWT 토큰을 반환합니다.

- 호스팅 SmartEnroll 진입점
- 세션 토큰 TTL: 120분
- 중복 세션 생성 없음

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `project` | `string` | Yes | — | 이 등록과 연결된 프로젝트의 고유 ID. Example: `507f1f77bcf86cd799439011`. |
| `projectFlow` | `string` | Yes | — | 등록 및 검증 절차를 정의하는 프로젝트 플로우의 고유 ID. Example: `507f1f77bcf86cd799439015`. |
| `email` | `string` | Conditional | — | 등록할 사용자의 이메일 주소. `email` 또는 `phone` 중 하나는 필수입니다. Example: `user@example.com`. |
| `phone` | `string` | Conditional | — | The phone number for the user to be registered (digits only, no spaces). Either `email` or `phone` is required. Example: `1234567890`. |
| `countryCode` | `string` | Conditional | — | 전화번호의 국가 번호. `phone`을 제공하면 필수입니다. 형식: `+123`(1~3자리). |
| `fullName` | `string` | No | — | 등록할 사람의 전체 이름. Example: `John Doe`. |
| `firstName` | `string` | No | — | 등록할 사람의 이름. |
| `lastName` | `string` | No | — | 등록할 사람의 성. |
| `language` | `string` | No | `en` | Locale for OTP and related emails during registration (for example `en`, `es`). The hosted SmartEnroll SDK sends the enrollee's active UI language. This is **not** controlled by which language tab you last edited in the project-flow email template editor. Values: `en`, `es`, `fr`, `pt`. |

최소한 `email` 또는 `phone`(`countryCode` 포함)을 제공하세요. 생성 후 완료되지 않은 등록을 재개하려면 이 엔드포인트를 다시 호출하지 말고 `POST /v2/app-registrations/{id}/resend-link`를 호출하세요.

### Example Request Body

```json
{
  "project": "507f1f77bcf86cd799439011",
  "projectFlow": "507f1f77bcf86cd799439015",
  "email": "user@example.com",
  "phone": "1234567890",
  "countryCode": "+1",
  "fullName": "John Doe",
  "language": "en"
}
```

### Sample Responses

#### 200 OK

초기 상태 STARTED와 120분 유효 등록 토큰으로 앱 등록이 생성되었습니다.

```json
{
  "data": {
    "appRegistration": {
      "_id": "674de8df21c72be3cc42b8a7",
      "client": "507f1f77bcf86cd799439013",
      "project": "507f1f77bcf86cd799439011",
      "projectFlow": "507f1f77bcf86cd799439015",
      "status": "STARTED",
      "email": "user@example.com",
      "phone": "1234567890",
      "countryCode": "+1",
      "currentStep": "1",
      "language": "en",
      "createdAt": "2024-12-02T17:05:36.788Z",
      "updatedAt": "2024-12-02T17:05:36.788Z"
    },
    "informationValidation": {
      "_id": "674de8df21c72be3cc42b8a8",
      "fullName": "John Doe",
      "firstName": "John",
      "lastName": "Doe"
    },
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
  }
}
```

#### 409 Missing Contact

이메일과 전화번호가 모두 제공되지 않았습니다.

```json
{
  "message": "Needs an email or a phone at least",
  "code": "MissingParameter",
  "status": 409
}
```

#### 409 Email Domain

프로젝트 플로우 정책에 따라 이메일 도메인이 차단되었습니다.

```json
{
  "message": "email domain not allowed",
  "code": "PreconditionFailed",
  "status": 409
}
```

#### 409 Country Code

필수 countryCode 없이 전화번호가 제공되었습니다.

```json
{
  "message": "missing countryCode",
  "code": "MissingParameter",
  "status": 409
}
```

> **WARNING: 세션 토큰 및 등록 재개**
앱 등록을 생성하면 `token`이 반환됩니다. **앱 등록용** [문서 검증](/verifik-ko/resources/app-registrations/create-an-app-registration-document-validation), [이메일 검증](/verifik-ko/resources/app-registrations/create-an-app-registration-email-validation), [전화 검증](/verifik-ko/resources/app-registrations/create-an-app-registration-phone-validation), [생체 인증](/verifik-ko/resources/app-registrations/create-an-app-registration-biometric-validation)을 생성할 때 이 토큰을 사용해야 합니다. 그래야 검증이 해당 앱 등록자와 연결됩니다.

생성 토큰은 **120분** 동안 유효합니다. 세션을 ‘갱신’하려고 같은 `email`이나 `phone`으로 이 엔드포인트를 다시 호출하지 **마세요**. `409:email_is_registered_already` 또는 `409:phone_is_registered_already`가 반환됩니다. 완료되지 않은 호스팅 등록을 재개하려면 [앱 등록 링크 재전송](/verifik-ko/resources/app-registrations/resend-an-app-registration-link)을 호출하고 사용자를 `data.link`로 리디렉션하세요. 제품 가이드: [미완료 등록 재개](/verifik-ko/smartenroll/resume).

## 참고

- **토큰 생성**: 응답으로 JWT 토큰이 반환되며, 이후의 검증 요청(이메일, 전화, 문서, 생체 인식)에 이 토큰을 사용해야 합니다.
- **연락처 정보**: `email` 또는 `phone`(`countryCode` 포함)을 제공해야 합니다. 둘 다 제공할 수도 있습니다.
- **이름 필드**: `fullName` 또는 `firstName`/`lastName` 조합을 사용할 수 있습니다.
- **전화번호 형식**: 전화번호에는 숫자만 포함해야 합니다(공백, 하이픈, 기타 문자 불가).
- **국가 번호**: `+XXX` 형식이어야 하며 X는 숫자입니다(1~3자리).
- **상태**: 새 앱 등록은 `STARTED` 상태로 시작합니다.
- **언어**: 제공하지 않으면 기본값은 `"en"`입니다.
- **미완료 세션 재개**: [앱 등록 링크 재전송](/verifik-ko/resources/app-registrations/resend-an-app-registration-link)을 사용하세요. 같은 연락처 정보로 등록을 다시 생성하지 마세요.

일반 텍스트 Markdown 레퍼런스

### 엔드포인트

```
POST https://api.verifik.co/v2/app-registrations
```

- 헤더: `Content-Type: application/json`, `Authorization: Bearer <token>`
- 필수 매개변수: `project`, `projectFlow`, 그리고 `email` 또는 `phone`(`countryCode` 포함) 중 하나 이상.
- 선택 매개변수: `fullName`, `firstName`, `lastName`, `language`(기본값 `"en"`).
