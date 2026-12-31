# 앱 등록 링크 재전송

> 완료되지 않은 앱 등록을 계속하기 위한 새 SmartEnroll 호스팅 URL을 생성합니다
> Canonical docs: https://docs.verifik.co/verifik-ko/resources/app-registrations/resend-an-app-registration-link/

### Endpoint

**POST** `https://api.verifik.co/v2/app-registrations/{id}/resend-link`

완료되지 않은 기존 앱 등록을 계속할 수 있는 새 SmartEnroll 호스팅 URL을 발급합니다. 최종 사용자를 data.link로 리디렉션하면 새로 가입하지 않고 현재 단계부터 이어서 진행할 수 있습니다.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Path Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `id` | `string` | Yes | — | 재개할 앱 등록의 _id. 경로 매개변수입니다. |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `sendEmail` | `boolean` | No | — | true(또는 "true")이면 등록자에게 계속 진행 링크를 이메일로 보냅니다. 생략하거나 false이면 token과 link만 반환합니다. |
| `recipientEmail` | `string` | No | — | 이메일 수신자를 재지정합니다. 최고 관리자 전용입니다. 클라이언트 토큰은 이 필드를 생략해야 하며, 이 경우 등록에 저장된 등록자 이메일이 사용됩니다. |

### Example Path Parameters

```json
{
  "id": "id_123456"
}
```

### Example Request Body

```json
{
  "sendEmail": false
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
    "link": "https://access.verifik.co/verify/6266193db77ccc8111730c90?token=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
    "firstName": "Alex",
    "lastName": "Rivera",
    "fullName": "Alex Rivera",
    "email": "alex.rivera@example.com",
    "step": "signUpForm",
    "steps": {
      "signUpForm": "mandatory",
      "basicInformation": "skip",
      "document": "optional",
      "liveness": "optional",
      "form": "skip"
    },
    "appRegistrationId": "6a98727a47eb5690a7f0b68f",
    "status": "ONGOING",
    "expiresAt": "2026-09-09 22:14:14",
    "accessType": "app_registration_initiated",
    "issuedAt": 1788990254,
    "emailSent": null
  }
}
```

#### 200 (2)

```json
{
  "sent": true,
  "email": "alex.rivera@example.com",
  "mailgunId": "<message-id>"
}
```

#### 403

```json
{
  "code": "access_denied",
  "message": "403:access_denied"
}
```

#### 404

```json
{
  "code": "AppRegistration_not_found",
  "message": "404:AppRegistration_not_found"
}
```

#### 409

```json
{
  "code": "cannot_resend_link_for_this_status",
  "message": "409:cannot_resend_link_for_this_status"
}
```

### 참고

- **Hosted URL**: `data.link` is `{accessAppUrl}/verify/{projectId}?token={token}`. Production host is `https://access.verifik.co`.
- **다시 생성하지 말고 재개**: 같은 이메일이나 전화번호로 `POST /v2/app-registrations`를 다시 호출하지 마세요. `409:email_is_registered_already` 또는 `409:phone_is_registered_already`가 반환됩니다.
- **생성 토큰 유효 기간**: 생성 시 받은 JWT는 **120분** 동안 유효합니다. 만료된 후에는 원래 URL을 재사용하지 말고 여기에서 새 링크를 발급하세요.
- **재개 URL이 아님**: [`GET /v2/app-registrations/{id}`](/verifik-ko/resources/app-registrations/retrieve-an-app-registration)와 [`PUT /{id}/sync`](/verifik-ko/resources/app-registrations/sync-app-registration-status)는 호스팅된 계속 진행 URL을 생성하지 않습니다. App Registration 객체의 `smartLink`는 이 플로우가 아니라 OneTimeLink 제품(`link.verifik.co`)입니다.
- **권한**: 등록자 세션 토큰으로는 이 엔드포인트를 호출할 수 없습니다. 프로젝트를 소유한 클라이언트 API 토큰을 사용하세요.

일반 텍스트 Markdown 레퍼런스

### 엔드포인트

```
POST https://api.verifik.co/v2/app-registrations/{id}/resend-link
```

- 경로 매개변수: `id`
- 본문 매개변수: `sendEmail`, `recipientEmail`
