# 앱 등록 이메일 검증 생성

> 앱 등록용 이메일 검증을 생성하여 사용자의 이메일 주소를 확인합니다
> Canonical docs: https://docs.verifik.co/verifik-ko/resources/app-registrations/create-an-app-registration-email-validation/

### Endpoint

**POST** `https://api.verifik.co/v2/email-validations/app-registration`

이 엔드포인트는 앱 등록 플로우를 진행 중인 사용자를 위한 이메일 검증 절차를 생성합니다. 이메일 검증을 사용자의 앱 등록에 자동으로 연결하고 SmartEnroll 요금제의 크레딧 차감을 처리합니다. 성공 응답(200)은 Verifik이 OTP가 포함된 이메일을 보냈음을 나타냅니다…

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `project` | `string` | Yes | — | 이 이메일 검증을 수행할 프로젝트 ID. 프로젝트를 생성할 때 만들어진 _id입니다 Example: `6266193db77ccc8111730c90`. |
| `validationMethod` | `string` | Yes | — | 이메일 검증 방식을 정의합니다. manual 또는 verificationCode여야 합니다 |
| `email` | `string` | Yes | — | 검증할 이메일 주소. 이 필드는 필수이며 자동으로 소문자로 변환되고 공백이 제거됩니다 Example: `user@example.com`. |
| `type` | `string` | Yes | — | 이 이메일 검증이 사용될 절차의 유형. validation, login, onboarding, oneTimeLink 중 하나여야 합니다 Values: `validation`, `login`, `onboarding`, `oneTimeLink`. |
| `expiresAt` | `string` | No | `expiration` | OTP 코드가 만료되는 선택적 타임스탬프. 제공하지 않으면 기본 만료 시간이 설정됩니다. 형식: ISO 8601(예: 2024-12-31T23:59:59.000Z) |
| `redirectUrl` | `string` | No | — | 이메일 검증을 완료한 후 사용자가 리디렉션될 선택적 URL |
| `webhookUrl` | `string` | No | — | 검증 상태 변경에 대한 실시간 알림을 받을 선택적 외부 웹훅 URL |
| `requires2FA` | `boolean` | No | `s` | 2단계 인증 필요 여부를 나타내는 선택적 불리언. 기본값은 false입니다 |
| `ipAddress` | `string` | No | — | 이메일 검증을 요청하는 사용자의 선택적 IP 주소 |
| `language` | `string` | No | `s` | 이번에 전송할 OTP 이메일의 로캘(예: en, es). OTP 이메일의 언어는 이 값으로 결정됩니다. 생략하면 기본값은 en입니다. 프로젝트 플로우 이메일 템플릿 편집기에서 마지막으로 편집한 언어 탭의 영향을 받지 않습니다. |

### Example Request Body

```json
{
  "project": "6266193db77ccc8111730c90",
  "validationMethod": "verificationCode",
  "email": "user@example.com",
  "type": "onboarding"
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "status": "sent",
    "validationMethod": "verificationCode",
    "extraParams": [],
    "type": "onboarding",
    "requires2FA": false,
    "deleted": false,
    "_id": "65c28d66c3abd708cc9b12e2",
    "email": "user@example.com",
    "project": "6266193db77ccc8322530c90",
    "projectFlow": "658ed28b02589f325134d7b78",
    "ipAddress": "4.246.194.90",
    "emailData": {
      "firstName": "John",
      "title": "Verifik Client App",
      "projectName": "Verifik Client App",
      "contactEmail": "support@verifik.co",
      "logo": "https://cdn.verifik.co/access/verifikprojectlogo.png",
      "authLink": "https://access.verifik.co/verify/6266193db77ccc8111730c90?token=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...&otp="
    },
    "otp": "<bcrypt_hashed_otp>",
    "expiresAt": "2024-02-06T19:59:58.000Z",
    "client": "613375a1eab2fe01237f81e2",
    "updatedAt": "2024-02-06T19:49:59.397Z",
    "createdAt": "2024-02-06T19:49:59.397Z",
    "__v": 0,
    "existing": false,
    "sent": true
  }
}
```

#### 409

```json
{
  "message": "missing project\n. missing validationMethod\n. missing email\n. missing type",
  "code": "MissingParameter"
}
```

#### 409 (Invalid Email Format)

```json
{
  "message": "Invalid email format",
  "code": "MissingParameter"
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
`App Registration Email Validations`를 생성할 때 사용할 JWT 토큰은 `App Registration` 생성 시 제공됩니다. 이 요청을 인증하려면 [앱 등록](/verifik-ko/resources/app-registrations/create-an-app-registration)을 생성할 때 반환된 토큰을 사용해야 합니다.

#### 검증 방법 값

| 값 | 설명 |
| --- | --- |
| `verificationCode` | 사용자 확인을 위해 이메일로 OTP 코드 전송 |
| `manual` | OTP 없는 수동 확인 절차 |

#### 유형 값

| 값 | 설명 |
| --- | --- |
| `onboarding` | 사용자 등록 절차(앱 등록에 권장) |
| `validation` | 일반 이메일 검증 절차 |
| `login` | 사용자 인증 절차 |
| `oneTimeLink` | 일회용 링크 검증 |

### 참고

- **앱 등록 연결**: 이 엔드포인트는 인증 토큰의 `appRegistrationId`를 사용하여 이메일 검증을 사용자의 앱 등록에 자동으로 연결합니다.
- **크레딧 차감**: 이메일 검증 요청마다 SmartEnroll 요금제의 크레딧이 소모됩니다(자동 처리).
- **향상된 이메일 데이터**: 시스템이 정보 검증에서 가져온 사용자의 이름(제공되는 경우)을 비롯한 추가 이메일 데이터를 자동으로 채웁니다.
- **인증 링크 생성**: 온보딩 플로우에서는 원활한 사용자 경험을 위해 시스템이 안전한 JWT 토큰과 인증 링크를 생성합니다.
- **중복 방지**: 동일한 이메일, 프로젝트 플로우, 유형의 활성 이메일 검증이 이미 있으면 시스템은 새 OTP를 만들지 않고 기존 OTP를 다시 보냅니다.
- **보안 기능**: 시스템은 프로젝트 플로우 구성에 따라 이메일 보안 정책과 신원 확인 요건을 검증합니다.
- **이메일 형식**: 이메일 주소는 자동으로 소문자로 변환되고 공백이 제거됩니다.

일반 텍스트 Markdown 레퍼런스

### 엔드포인트

```
POST https://api.verifik.co/v2/email-validations/app-registration
```

- 본문 매개변수: `project`, `validationMethod`, `email`, `type`, `expiresAt`, `redirectUrl`, `webhookUrl`, `requires2FA`, `ipAddress`, `language`
