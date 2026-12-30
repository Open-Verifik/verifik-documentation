# 앱 로그인 생체 인증 생성

> 앱 로그인 플로우 전용 생체 인증을 생성합니다
> Canonical docs: https://docs.verifik.co/verifik-ko/resources/create-an-app-login-biometric-validation/

### Endpoint

**POST** `https://api.verifik.co/v2/biometric-validations/app-login`

앱 로그인 플로우 전용 생체 인증을 생성합니다

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer {YOURACCESSTOKEN}` | Yes |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `project` | `string` | Yes | — | 이 생체 인증을 사용할 프로젝트의 고유 식별자. Example: `507f1f77bcf86cd799439011`. |
| `projectFlow` | `string` | Yes | — | 프로젝트 플로우 구성의 고유 식별자. Example: `507f1f77bcf86cd799439015`. |
| `identifier` | `string` | Yes | — | 사용자 또는 세션의 고유 식별자(예: 이메일, 전화번호, 사용자 지정 ID). Example: `user@example.com`. |
| `type` | `string` | Yes | — | 이 엔드포인트에서는 login으로 설정해야 합니다. |
| `expiresAt` | `string` | No | — | 검증 세션의 선택적 만료일. Example: `2024-12-31T23:59:59.000Z`. |
| `redirectUrl` | `string` | No | — | 검증 후 리디렉션할 선택적 URL. Example: `https://yourapp.com/success`. |
| `webhookUrl` | `string` | No | — | 검증 알림용 선택적 웹훅 URL. Example: `https://yourapp.com/webhook`. |
| `requires2FA` | `boolean` | No | — | 2단계 인증 필요 여부를 나타내는 선택적 플래그. Example: `false`. |
| `ipAddress` | `string` | No | — | 사용자의 선택적 IP 주소. Example: `192.168.1.1`. |
| `sendViaEmail` | `boolean` | No | — | 검증 링크를 이메일로 보내기 위한 선택적 플래그. Example: `true`. |
| `email` | `string` | No | — | 검증 링크를 보낼 이메일 주소(sendViaEmail이 true이면 필수). Example: `user@example.com`. |
| `language` | `string` | No | `s` | 이메일 템플릿 언어(en/es). 기본값은 "en"입니다. |

### Example Request Body

```json
{
  "project": "507f1f77bcf86cd799439011",
  "projectFlow": "507f1f77bcf86cd799439015",
  "identifier": "user@example.com",
  "type": "login",
  "expiresAt": "2024-12-31T23:59:59.000Z",
  "redirectUrl": "https://yourapp.com/success",
  "webhookUrl": "https://yourapp.com/webhook",
  "requires2FA": false,
  "ipAddress": "192.168.1.1",
  "sendViaEmail": true,
  "email": "user@example.com",
  "language": "en"
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "livenessSession": {
      "_id": "674de8df21c72be3cc42b8a7",
      "identifier": "user@example.com",
      "client": "507f1f77bcf86cd799439013",
      "project": "507f1f77bcf86cd799439011",
      "projectFlow": "507f1f77bcf86cd799439015",
      "status": "active",
      "expiresAt": "2024-12-02T17:15:35.000Z",
      "createdAt": "2024-12-02T17:05:36.788Z",
      "updatedAt": "2024-12-02T17:05:36.788Z"
    },
    "biometricValidation": {
      "_id": "674de8df21c72be3cc42b8a8",
      "client": "507f1f77bcf86cd799439013",
      "project": "507f1f77bcf86cd799439011",
      "projectFlow": "507f1f77bcf86cd799439015",
      "status": "new",
      "livenessSession": "674de8df21c72be3cc42b8a7",
      "type": "login",
      "url": "https://access.verifik.co/sign-in/507f1f77bcf86cd799439011?type=liveness",
      "assignedCollection": "507f1f77bcf86cd799439016",
      "collectionCode": "col_12345",
      "redirectUrl": null,
      "webhook": null,
      "requires2FA": false,
      "createdAt": "2024-12-02T17:05:36.788Z",
      "updatedAt": "2024-12-02T17:05:36.788Z"
    },
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
  }
}
```

#### 403

```json
{
  "code": "token_not_right",
  "message": "403:token_not_right"
}
```

#### 409

```json
{
  "code": "MissingParameter",
  "message": "missing project"
}
```

#### 404

```json
{
  "code": "Project_not_found_or_featured_disabled",
  "message": "404:Project_not_found_or_featured_disabled"
}
```

### 개요

생체 인증은 로그인 과정에서 얼굴 인식과 라이브니스 감지로 사용자의 신원을 처리하고 검증하는 Verifik 시스템 내 인스턴스입니다. 이 엔드포인트는 앱 로그인 플로우를 진행 중인 사용자를 위해 설계되었습니다.

### 기능

- **로그인 전용 검증**: 앱 로그인 생체 인증 플로우를 위해 특별히 설계
- **라이브니스 감지**: 스푸핑 방지 기술을 갖춘 고급 얼굴 인식
- **안전한 세션**: 만료 시간이 있는 안전한 라이브니스 세션 자동 생성
- **다양한 프로그래밍 언어**: JavaScript, Python, PHP, Swift 지원
- **이메일 연동**: 검증 링크가 포함된 선택적 이메일 알림
- **웹훅 지원**: 검증 이벤트에 대한 실시간 알림
- **다국어 템플릿**: 영어 및 스페인어 이메일 템플릿 지원
- **보안 기능**: IP 주소 추적 및 2FA 지원

일반 텍스트 Markdown 레퍼런스

### 엔드포인트

```
POST https://api.verifik.co/v2/biometric-validations/app-login
```

- 본문 매개변수: `project`, `projectFlow`, `identifier`, `type`, `expiresAt`, `redirectUrl`, `webhookUrl`, `requires2FA`, `ipAddress`, `sendViaEmail`, `email`, `language`
