# App Login 객체

> App Login 객체는 사용자 인증 세션을 나타냅니다

> Canonical docs: https://docs.verifik.co/verifik-ko/resources/the-app-login-object/
### 개요

App Login 객체는 Verifik의 사용자 인증 세션을 나타냅니다. 로그인 시도를 추적하고 특정 검증 방법(이메일, 전화, 생체 인식)과 연결합니다.

### 속성

#### `client`
**유형:** string (참조 ID)
**필수:** 예

이 로그인 요청과 연결된 클라이언트 ID.

#### `name`
**유형:** String
**필수:** 아니요

로그인 세션의 선택적 이름.

#### `status`
**유형:** String
**필수:** 아니요

로그인 요청의 상태(예: pending, completed, failed).

#### `project`
**유형:** string (참조 ID)
**필수:** 예

이 로그인 요청에 연결된 프로젝트 ID.

#### `projectFlow`
**유형:** string (참조 ID)
**필수:** 예

이 로그인의 플로우 구성을 정의하는 ProjectFlow ID.

#### `type`
**유형:** String
**필수:** 예

시도 중인 로그인 유형. 다음 중 하나여야 합니다:
* `email`
* `phone`
* `faceLiveness`

#### `emailValidation`
**유형:** string (참조 ID)
**필수:** 아니요

이메일 로그인을 사용하는 경우 EmailValidation 객체에 대한 참조.

#### `phoneValidation`
**유형:** string (참조 ID)
**필수:** 아니요

전화 로그인을 사용하는 경우 PhoneValidation 객체에 대한 참조.

#### `biometricValidation`
**유형:** string (참조 ID)
**필수:** 아니요

생체 인식 로그인을 사용하는 경우 BiometricValidation 객체에 대한 참조.

#### `face`
**유형:** string (참조 ID)
**필수:** 아니요

얼굴 인식 또는 라이브니스 확인에 사용되는 IdentityImage 객체에 대한 참조.

#### `accessControlLog`
**유형:** string (참조 ID)
**필수:** 아니요

이 로그인과 관련된 접근 제어 작업을 기록하는 AccessControlLog 객체에 대한 참조.

### 객체 예시

```json
{
  "_id": "66e464acbad79f3a380d408f",
  "client": "5f43a1b5e4b0d51d5b6f3e57",
  "name": "Login for Project A",
  "status": "completed",
  "project": "5f43a1b5e4b0d51d5b6f3e58",
  "projectFlow": "5f43a1b5e4b0d51d5b6f3e59",
  "type": "email",
  "emailValidation": "5f43a1b5e4b0d51d5b6f3e60",
  "phoneValidation": null,
  "biometricValidation": null,
  "face": null,
  "accessControlLog": "5f43a1b5e4b0d51d5b6f3e61",
  "createdAt": "2024-09-13T16:13:32.942Z",
  "updatedAt": "2024-09-13T16:13:32.942Z"
}
```
