---
id: access
title: Access API
description: 이메일 OTP, 전화번호 OTP(SMS/WhatsApp), 패스키, 매직 링크, 영지식 HumanID, 콘솔 DX 도구 및 공식 npm SDK를 활용한 프로그래밍 방식 비밀번호 없는 인증
slug: /access
---

# Access API

**Access API**는 SmartAccess 인증을 프로그래밍 방식으로 제공하여, 맞춤형 로그인 화면을 구축하거나 호스팅 SmartAccess 플로우에서 발급된 세션을 검증하고, 무의존성(zero-dependency) TypeScript 및 프레임워크 SDK를 통해 손쉽게 연동할 수 있도록 지원합니다.

## 기본 URL 및 인증

```text
https://api.verifik.co
```

공개 로그인 시작 및 OTP/생체인식 검증 엔드포인트는 [Verifik SmartAccess](https://ai.verifik.co/smart-access/projects)에서 구성한 **Project**와 **ProjectFlow**(`type: "login"`)를 기준으로 동작합니다. 세션 검증, 셀프 서비스 포털 API, 서버 측 Step-Up 시작과 같은 보호된 엔드포인트에는 다음 헤더가 필요합니다.

```text
Authorization: Bearer <your_token>
```

## 빠른 시작 설정 및 콘솔 DX

[ai.verifik.co/smart-access/projects](https://ai.verifik.co/smart-access/projects)에서 30초 이내에 프로젝트를 시각적으로 구성할 수 있습니다(Step 0 필수 DPO 없음, 통합 **HumanID** 로그인 토글, 원클릭 `/smart-access-callback` 테스트 콜백, **인터랙티브 Step-Up 플레이그라운드**, **로그인 기록 검사기** 포함).

- **[콘솔 설정 마법사 및 플레이그라운드](/verifik-ko/access/console-setup-and-playground)** — 30초 설정 마법사, 테스트 콜백, Step-Up 플레이그라운드 및 `AppLogin` 기록 검사기 안내
- **프로젝트 생성 (API)** — [Create Project](/verifik-ko/resources/projects/projects-create)
- **로그인 플로우 구성 (`type: "login"`)** — [Update Project Flow](/verifik-ko/resources/project-flows/project-flows-update)
- **웹훅 구성** — [Webhook Integration](/verifik-ko/resources/webhook-integration)
- **App Login 탐색** — [App Logins Overview](/verifik-ko/resources/app-logins)

### SmartAccess v3 가이드 및 SDK

- **[SmartAccess SDK (`/access/sdks`)](/verifik-ko/access/sdks)** — [`@verifik/access`](/verifik-ko/access/sdks/core), [`@verifik/access-react`](/verifik-ko/access/sdks/react), [`@verifik/access-nextjs`](/verifik-ko/access/sdks/nextjs), [`@verifik/access-angular`](/verifik-ko/access/sdks/angular)용 모듈형 가이드
- **[OAuth 2.0 / OIDC 및 ES256 JWKS](/verifik-ko/access/oidc-and-jwks)** — Authorization Code + PKCE(`S256`), 순환형 ES256 JWKS, 재사용 탐지 기능이 포함된 리프레시 토큰 순환, UserInfo, Revoke, Introspect 및 RP-Initiated Logout
- **[패스키, 매직 링크 및 TOTP MFA](/verifik-ko/access/passkeys-magic-links-mfa)** — FIDO2/WebAuthn 패스키, 동일 브라우저 일회용 매직 링크, RFC 6238 인증 앱 MFA
- **[호스팅 보안 포털 및 셀프 서비스 API](/verifik-ko/access/security-portal)** — 호스팅 `/account/security` 최종 사용자 포털, 셀프 서비스 패스키 및 AuthSession, TOTP 관리, 최종 사용자 토큰 경계 격리
- **[인증 사용자, 세션 및 서명된 웹훅](/verifik-ko/access/users-sessions-webhooks)** — 통합 `AuthUser` 디렉터리, GDPR 삭제, 서버 측 `AuthSession` 정책 및 HMAC-SHA256 서명된 `auth.*` 웹훅(`X-Verifik-Signature`)
- **[봇·부정행위 방지 및 공격 모드](/verifik-ko/access/bot-protection-and-attack-mode)** — 6가지 인증 위험 차단 정책, 영구 디바이스 차단 목록, 원클릭 공격 모드(`1h / 6h / 24h`)
- **[GA Step-Up 인증 API](/verifik-ko/access/step-up-authentication)** 및 **[Step-Up 인증 수단](/verifik-ko/access/step-up-methods)** — 5가지 수단(`passkey`, `totp`, `face_liveness`, `human_id`, `kyc`)과 ES256 JWKS Proof JWT를 사용하는 fail-closed 작업 바인딩 챌린지
- **[MAU 과금 측정 및 샌드박스 모드](/verifik-ko/access/usage-mau-and-sandbox)** — 중복 제거 월간 MAU 추적(`GET /v3/auth/usage`) 및 `api.verifik.co`에서의 샌드박스 모드 동작 방식

---

## 응답 구조 및 오류 처리 규칙

Verifik API 응답은 `data`, `signature`, `id`를 포함하는 표준 엔벨로프(envelope) 형식으로 반환됩니다.

```json
{
  "id": "VERIFIK_REQUEST_ID",
  "data": { "...": "..." },
  "signature": {
    "dateTime": "November 29, 2026 8:00 PM",
    "message": "Certified by Verifik.com"
  }
}
```

### 속도 제한 및 무차별 대입(Brute-Force) 방어

공개 인증 엔드포인트는 슬라이딩 윈도우 속도 제한과 OTP 시도 횟수 잠금을 적용합니다.

- **HTTP `402` (`insufficient_credits`)**: 프로젝트 소유자의 크레딧이 이메일, SMS 또는 WhatsApp 코드 요금에 부족합니다. 아무것도 전송되지 않습니다.
- **HTTP `403` (`otp_does_not_match`)**: 잘못된 OTP 코드 제출(1~4회 시도)
- **HTTP `429` (`Too many requests. Try again later.`)**: 5회 연속 잘못된 OTP 시도 시 검증 레코드가 잠기고(`status: "failed"`) 해당 식별자가 1시간 동안 잠금 처리됩니다.
- **HTTP `429` (`otp_resend_cooldown`)**: 60초 쿨다운이 경과하기 전에 이메일 OTP 재전송을 요청한 경우
- **HTTP `429` (`RATE_LIMIT_EXCEEDED`)**: 요청 속도 임계값 초과 — `Retry-After` 응답 헤더를 확인하세요.

---

## 1. 이메일 OTP 인증

전체 단계별 튜토리얼: [Email Access Example](/verifik-ko/resources/email-access-example).

### 이메일 OTP 전송

```http
POST https://api.verifik.co/v2/email-validations
Content-Type: application/json
```

```json
{
  "project": "YOUR_PROJECT_ID",
  "projectFlow": "YOUR_PROJECT_FLOW_ID",
  "email": "alex@example.com",
  "type": "login",
  "validationMethod": "verificationCode",
  "language": "en"
}
```

### 이메일 OTP 검증

```http
POST https://api.verifik.co/v2/email-validations/validate
Content-Type: application/json
```

```json
{
  "project": "YOUR_PROJECT_ID",
  "projectFlow": "YOUR_PROJECT_FLOW_ID",
  "email": "alex@example.com",
  "otp": "123456"
}
```

성공 시 `data`에는 `{ emailValidation, appLogin, token, showFaceLivenessRecommendation }`이 반환됩니다. 플로우에서 `requireBiometricStepUp`이 활성화된 경우 `data.stepUpRequired`는 `true`가 되며, `data.token`은 `POST /v2/biometric-validations/app-login`을 통한 생체인식 Step-Up 완료 전용으로 범위가 제한됩니다.

---

## 2. 전화번호 OTP 인증 (SMS 및 WhatsApp)

### 전화번호 OTP 전송

```http
POST https://api.verifik.co/v2/phone-validations
Content-Type: application/json
```

```json
{
  "project": "YOUR_PROJECT_ID",
  "projectFlow": "YOUR_PROJECT_FLOW_ID",
  "countryCode": "+1",
  "phone": "5550100",
  "type": "login",
  "validationMethod": "verificationCode",
  "phoneGateway": "whatsapp",
  "language": "en"
}
```

`phoneGateway`는 프로젝트 플로우 설정에 따라 `"sms"`, `"whatsapp"` 또는 `"both"`를 허용합니다.

### 전화번호 OTP 검증

```http
POST https://api.verifik.co/v2/phone-validations/validate
Content-Type: application/json
```

```json
{
  "project": "YOUR_PROJECT_ID",
  "projectFlow": "YOUR_PROJECT_FLOW_ID",
  "countryCode": "+1",
  "phone": "5550100",
  "otp": "123456"
}
```

---

## 3. 생체인식 얼굴 라이브니스 인증

:::caution 지원 종료
HumanID 없는 얼굴 로그인은 지원이 종료되었으며 [HumanID 로그인](#human-id-login)으로 대체되었습니다. SmartAccess 설정에서 더 이상 제공되지 않으므로 새 연동에 사용하지 마세요. API는 이 설정이 켜져 있는 프로젝트에서만 계속 허용합니다. 그 외 프로젝트에서는 라이브니스 세션을 생성할 때 `404` (`Project_not_found_or_featured_disabled`)을 반환합니다. [Step-Up 인증](/verifik-ko/access/step-up-authentication)의 `face_liveness` 요소에는 영향이 없습니다.
:::

얼굴 라이브니스 로그인은 패시브 라이브니스 탐지와 프로젝트에 연결된 컬렉션 전반에 걸친 1:N 얼굴 인식을 수행합니다.

### 1단계: 라이브니스 세션 생성

- **단독 생체인식 로그인 (공개):** `POST https://api.verifik.co/v2/biometric-validations`
- **OTP 이후 생체인식 Step-Up (step-up/login JWT 필요):** `POST https://api.verifik.co/v2/biometric-validations/app-login` — [Create App Login Biometric Validation](/verifik-ko/resources/create-an-app-login-biometric-validation)

```json
{
  "project": "YOUR_PROJECT_ID",
  "projectFlow": "YOUR_PROJECT_FLOW_ID",
  "type": "login"
}
```

2단계에서 사용할 단기 라이브니스 세션 `token`을 반환합니다.

### 2단계: 실시간 셀카 검증

`POST https://api.verifik.co/v2/biometric-validations/validate` (`Authorization: Bearer <liveness_session_token>` 포함) — [Validate App Login Biometric Validation](/verifik-ko/resources/validate-an-app-login-biometric-validation).

```json
{
  "image": "<BASE64_SELFIE_IMAGE>",
  "os": "WEB"
}
```

---

## 4. 영지식 HumanID 로그인 (1:1 암호화 생체인식) {#human-id-login}

SmartAccess 프로젝트에 활성 상태의 HumanID 소스가 연결되어 있으면, 중앙 생체인식 템플릿을 저장하지 않고 1:1 생체인식 증명 복호화를 통해 로그인할 수 있습니다. 소스는 HumanID가 켜진 개인용 **SmartEnroll** 프로젝트(SmartAccess 프로젝트에서 **HumanID 로그인**이 켜져 있을 때 인정됨) 또는 **HumanAuthn** 프로젝트입니다. 데모 모드인 프로젝트는 소스가 될 수 없습니다. [선택 방법](/verifik-ko/access/console-setup-and-playground#human-id-source)을 참고하세요. 소스가 없거나 HumanID 로그인이 꺼진 프로젝트는 HumanID 로그인 엔드포인트에서 `403`(`human_id_login_not_configured`)을 반환합니다.

### 선택적 사전 인증 세션 부트스트랩

```http
POST https://api.verifik.co/v2/app-logins/human-id/session
Content-Type: application/json
```

```json
{
  "projectId": "YOUR_SMARTACCESS_PROJECT_ID",
  "identifier": "alex@example.com"
}
```

호스트 앱 전달용 5분 만료 일회용 `sessionCode`를 반환합니다.

### HumanID 증명 + 실시간 셀카로 인증

```http
POST https://api.verifik.co/v2/app-logins/human-id
Content-Type: application/json
```

```json
{
  "projectId": "YOUR_SMARTACCESS_PROJECT_ID",
  "faceBase64": "<BASE64_SELFIE_IMAGE>",
  "identifier": "alex@example.com"
}
```

`allowDirectHumanIdInput: true`가 설정된 무저장(`storage: "none"`) 플로우에서는 `identifier` 대신 `humanId` 또는 `qrImageBase64`(또는 `/human-id/session`에서 받은 `sessionCode`)를 전달하세요.

### HumanID 로그인 오류

- **HTTP `401` (`biometric_validation_failed`)**: 이 셀카로 HumanID를 열 수 없거나 일치하는 등록을 찾지 못했습니다. 청구되지 않습니다.
- **HTTP `402` (`insufficient_credits`)**: 프로젝트 소유자의 크레딧이 로그인 요금에 부족합니다.
- **HTTP `403` (`human_id_login_not_configured`)**: 프로젝트에 연결된 활성 HumanID 소스가 없거나 HumanID 로그인이 꺼져 있습니다.
- **HTTP `403` (`registration_not_completed`)**: 일치하는 등록이 완료되지 않았습니다.
- **HTTP `403` (`human_id_contact_not_verified`)**: 일치하는 등록에 본인에게 전송된 코드로 본인이 확인한 이메일이나 전화번호가 없습니다. 데모 모드에서 확인된 코드, 수집만 된 값, 이후 직원이 변경한 값은 인정되지 않습니다.
- **HTTP `429` (`human_id_check_limit_reached`)**: 검증 건당 기준에서 한 시간에 청구되는 검증 10건에 도달했습니다.

---

## 5. 활성 AppLogin 세션 검증

사용자에게 접근 권한을 부여하기 전에 항상 백엔드에서 반환된 `token`을 검증하세요.

```bash
curl -X GET "https://api.verifik.co/v2/app-logins/session" \
  -H "Authorization: Bearer <APP_LOGIN_TOKEN>"
```

전체 `AppLogin` 레코드, 출처 정보(`sourceType`, `sourceProject`, `appRegistration`) 및 연결된 검증 세부 정보를 반환합니다. `stepUpPending: true`(`status: "pending_biometric"`)인 토큰은 생체인식 Step-Up이 완료될 때까지 `403:biometric_step_up_required`로 거부됩니다.
