---
id: passkeys-magic-links-mfa
title: 패스키, 매직 링크 및 TOTP MFA
description: 비밀번호 없는 FIDO2/WebAuthn 패스키, 동일 브라우저 매직 링크, RFC 6238 인증 앱 MFA 및 호스팅 /account/security 최종 사용자 보안 포털
slug: /access/passkeys-magic-links-mfa
---

# 패스키, 매직 링크 및 TOTP MFA

SmartAccess는 이메일/전화번호 OTP와 생체인식 얼굴 라이브니스 외에도 세 가지 표준 기반 인증 수단과 호스팅 셀프 서비스 보안 포털을 제공합니다.

1. **FIDO2 / WebAuthn 패스키(Passkeys)** (`amr: ["hwk", "uv"]`, `acr: "aal2"`)
2. **실제 매직 링크(Real Magic Links)** (`amr: ["ema", "mlk"]`, 선택적 동일 브라우저 바인딩이 적용된 일회용 암호화 토큰)
3. **RFC 6238 TOTP 인증 앱 MFA** (`amr: [..., "otp"]`, `acr: "aal2"`, 일회용 복구 코드 10개 포함)
4. **호스팅 최종 사용자 보안 포털** (`https://access.verifik.co/account/security`) — 셀프 서비스 세션, 패스키 및 TOTP MFA 관리

---

## 1. FIDO2 / WebAuthn 패스키

SmartAccess `ProjectFlow`에서 `loginSettings.allowPasskeys: true`를 활성화하면 최종 사용자가 플랫폼 인증기(Face ID, Touch ID, Windows Hello, Android Passkeys) 또는 로밍 보안 키를 등록하고 로그인할 수 있습니다.

### 엔드포인트

보호된 패스키 등록 및 관리 엔드포인트(`register/{options,verify}`, `GET`, `PATCH`, `DELETE`)는 `/v3/passkeys/*`와 `/v3/auth/passkeys/*` 양쪽에 모두 마운트되어 있으며, 공개 어설션 경로(`authenticate/{options,verify}`)는 `/v3/passkeys/*` 아래에 마운트됩니다.

| 엔드포인트 | 메서드 | 인증 | 용도 |
| --- | --- | --- | --- |
| `/v3/passkeys/register/options` · `/v3/auth/passkeys/register/options` | `POST` | 최종 사용자 JWT | WebAuthn 등록 옵션(`PublicKeyCredentialCreationOptions`) 및 일회용 `challengeId` 생성; `account.passkey.register` Step-Up이 필요한 경우 `stepUpProof` / `x-step-up-proof`를 바인딩 |
| `/v3/passkeys/register/verify` · `/v3/auth/passkeys/register/verify` | `POST` | 최종 사용자 JWT | 증명(attestation) 및 바인딩된 일회용 `stepUpProof` / `x-step-up-proof` 검증 후 자격 증명 공개 키, `aaguid` 및 서명 카운터를 `AuthUser`에 저장 |
| `/v3/passkeys/authenticate/options` | `POST` | 공개 (또는 Step-Up용 최종 사용자 JWT) | WebAuthn 어설션 옵션 생성 (`projectId`, 선택적 `email`/`phone` 힌트, 또는 유효한 활성 세션 토큰일 때 사용자 한정 `allowCredentials`; 유효하지 않거나 취소된 토큰, 타 프로젝트 토큰, `mfaPending` 또는 `stepUpPending` 베어러 토큰은 무시되고 익명 검색 가능 로그인으로 안전하게 폴백됨) |
| `/v3/passkeys/authenticate/verify` | `POST` | 공개 | WebAuthn 어설션 검증, 서명 카운터 복제 방어 적용 및 `acr: "aal2"` 세션 JWT 발급 |
| `/v3/passkeys` · `/v3/auth/passkeys` | `GET` | 최종 사용자 또는 운영자 JWT | 등록된 패스키 목록 조회 (`{ rpId, userId, credentials }`, `userId`와 `credentialId`는 패딩 없는 Base64URL) |
| `/v3/passkeys/:id` · `/v3/auth/passkeys/:id` | `PATCH` | 최종 사용자 또는 운영자 JWT | 패스키 이름 변경 (`{ "deviceName": "..." }` 또는 `{ "nickname": "..." }`, `1`–`120`자) |
| `/v3/passkeys/:id` · `/v3/auth/passkeys/:id` | `DELETE` | 최종 사용자 또는 운영자 JWT | 패스키 자격 증명 취소 (`action_type: "account.passkey.delete"`의 `403:step_up_required`, `409:last_factor_cannot_be_removed`, `401:session_invalid`) |

### 로그인 플로우 예시

```http
POST https://api.verifik.co/v3/passkeys/authenticate/options
Content-Type: application/json
```

```json
{
  "projectId": "YOUR_PROJECT_ID",
  "email": "alex@example.com"
}
```

반환된 `data.options`(항상 서버가 제공한 `options.rpId` 사용)를 `navigator.credentials.get(...)`에 전달한 뒤 어설션을 `/v3/passkeys/authenticate/verify`로 제출하세요.

```json
{
  "challengeId": "RETURNED_CHALLENGE_ID",
  "projectId": "YOUR_PROJECT_ID",
  "credential": { "...": "WebAuthn AuthenticationResponseJSON" }
}
```

- **`authenticate/options`의 안전한 익명 폴백:** `POST /v3/passkeys/authenticate/options`가 유효하지 않거나 만료/취소된 토큰, 타 프로젝트 토큰, `mfaPending` 또는 `stepUpPending` `Authorization: Bearer` 토큰을 수신하면, 해당 토큰을 무시하고 실패하거나 사용자 한정 자격 증명을 노출하는 대신 익명 검색 가능(discoverable) 로그인 옵션으로 안전하게 폴백합니다.
- **셀프 서비스 패스키 Step-Up 가드:** 패스키 등록 또는 삭제 시 `action_type` (`account.passkey.register` 또는 `account.passkey.delete`)과 함께 <strong>`403` (`step_up_required`)</strong>가 반환될 수 있습니다. `POST /v3/auth/step-up/self`로 셀프 서비스 챌린지를 생성하고 완료한 뒤 `x-step-up-proof` 또는 `stepUpProof`로 증명을 전달하세요. 등록 시에는 `register/options`와 `register/verify`가 두 호출 간에 동일한 일회용 `stepUpProof`를 바인딩합니다(재사용 시 `409:step_up_proof_replayed`). 마지막 남은 인증 수단을 삭제하면 `409:last_factor_cannot_be_removed`가, 유효하지 않거나 취소된 세션은 `401:session_invalid`가 반환됩니다.

### 셀프 서비스 패스키 목록 및 이름 변경 응답

`GET /v3/auth/passkeys`는 `{ data: { rpId, userId, credentials }, rpId, userId, credentials, total, limit, page, pages }`를 반환합니다(`GET /v3/passkeys`는 최상위 `rpId`, `userId`, `credentials`와 함께 `data`를 자격 증명 배열로 유지함). 원시 `publicKey` 바이트는 절대 노출하지 않으며, 정제된 자격 증명 레코드에는 다음 필드가 포함됩니다.

```json
{
  "data": {
    "rpId": "access.verifik.co",
    "userId": "NjZmY...",
    "credentials": [
      {
        "_id": "PASSKEY_RECORD_ID",
        "credentialId": "eHl6...",
        "deviceName": "Chrome on macOS",
        "nickname": "Chrome on macOS",
        "aaguid": "fbfc3007-154e-4ecc-8c0b-6e02055707bd",
        "deviceType": "multiDevice",
        "backedUp": true,
        "transports": ["internal", "hybrid"],
        "rpId": "access.verifik.co",
        "status": "active",
        "createdAt": "2026-12-01T14:22:00.000Z",
        "lastUsedAt": "2026-12-10T18:10:00.000Z"
      }
    ]
  }
}
```

- `userId`와 모든 `credentials[].credentialId`는 검증된 **패딩 없는 Base64URL** 문자열(`^[A-Za-z0-9_-]+$`)이므로 `PublicKeyCredential.signalAllAcceptedCredentials({ rpId, userId, allAcceptedCredentialIds })` 비밀번호 관리자 동기화에 바로 사용할 수 있습니다.
- 이름 변경은 `PATCH https://api.verifik.co/v3/auth/passkeys/:id`로 `{ "deviceName": "Work MacBook Pro" }` (또는 `{ "nickname": "Work MacBook Pro" }`)를 전송합니다.

---

## 2. 실제 매직 링크 (Real Magic Links)

SmartAccess `ProjectFlow`에서 `loginSettings.magicLink: true`를 활성화하세요. 선택적 설정:

- `loginSettings.magicLinkTtlSeconds`: 토큰 만료 시간(초, `120`–`3600`, 기본값 `600`).
- `loginSettings.magicLinkSameBrowser`: 기본값 `true`. 활성화 시 `/send`가 서명된 `HttpOnly; SameSite=Lax` 쿠키(`verifik_ml_bind`)를 설정하여 다른 브라우저에서 링크를 열 경우 확인을 요구하거나 교차 브라우저 검증을 실패 처리합니다.

### 매직 링크 전송

```http
POST https://api.verifik.co/v3/auth/magic-link/send
Content-Type: application/json
```

```json
{
  "project": "YOUR_PROJECT_ID",
  "projectFlow": "YOUR_PROJECT_FLOW_ID",
  "email": "alex@example.com",
  "language": "en"
}
```

- 256비트 암호학적으로 안전한 난수 토큰을 생성하고 MongoDB에는 **SHA-256 해시만** 저장합니다.
- `https://access.verifik.co/magic-link/verify?token=<RAW_TOKEN>`으로 연결되는 브랜드 이메일을 전송합니다.
- 이메일별 재전송 쿨다운(`429:magic_link_cooldown`) 및 프로젝트 화이트리스트 규칙을 적용합니다.

### 매직 링크 검사 및 검증

```http
POST https://api.verifik.co/v3/auth/magic-link/inspect
Content-Type: application/json
```

```json
{
  "token": "<RAW_TOKEN_FROM_URL>"
}
```

토큰을 소비하지 않고 프로젝트 브랜딩, 마스킹된 이메일, 만료 시간 및 `sameBrowserMatch`를 반환합니다(이메일 보안 스캐너가 URL을 미리 가져가더라도 링크가 소진되지 않도록 보호).

사용자가 <strong>계속(Continue)</strong>을 클릭하거나 동일 브라우저에서 자동 검증이 실행되면 다음을 호출합니다.

```http
POST https://api.verifik.co/v3/auth/magic-link/verify
Content-Type: application/json
```

```json
{
  "token": "<RAW_TOKEN_FROM_URL>"
}
```

토큰을 원자적으로 소비하고(일회용; 재시도 시 `409:magic_link_already_used` 반환), `AuthUser` + `AuthSession`을 생성/업데이트한 뒤 `{ token, appLogin, authUser, redirectUrl }`을 반환합니다.

---

## 3. RFC 6238 TOTP 인증 앱 MFA 및 복구 코드

`ProjectFlow.loginSettings`에서 프로젝트별 MFA 강제 수준을 구성하세요.

| 필드 | 값 | 설명 |
| --- | --- | --- |
| `loginSettings.mfaPolicy` | `"off"` (기본값), `"optional"`, `"required"` | AAL1 로그인(이메일 OTP, 전화번호 OTP, 매직 링크) 시 선택적 설정을 안내할지, 아니면 OIDC / 앱 접근 전에 TOTP 검증을 필수로 요구할지 제어합니다 |
| `loginSettings.mfaIssuer` | 문자열 (최대 64자) | Google Authenticator, 1Password, Authy, Microsoft Authenticator에 표시되는 발급자 레이블 (기본값은 프로젝트 이름) |

> **AAL2 강제 적용:** `mfaPolicy`가 `"required"`이거나 사용자가 이미 TOTP를 등록한 경우, AAL1 로그인 토큰에 `mfaPending: true`(`mfaAction: "enroll" | "challenge"`)가 포함됩니다. `/oauth2/authorize/complete`와 `/v2/auth/project-login` 모두 TOTP 검증으로 `AuthSession`이 `acr: "aal2"`로 업그레이드될 때까지 `mfaPending` 토큰을 <strong>`403` (`mfa_required`)</strong>으로 거부합니다.

### 최종 사용자 MFA 엔드포인트

모든 최종 사용자 MFA 경로에는 `Authorization: Bearer <END_USER_SESSION_JWT>`가 필요합니다.

| 엔드포인트 | 메서드 | 본문 | 설명 |
| --- | --- | --- | --- |
| `/v3/auth/mfa/status` | `GET` | — | `{ mfaPolicy, mfaEnabled, mfaVerifiedInSession, requiresEnrollment, requiresChallenge, canOptionalEnroll, recoveryCodesRemaining, enrolledAt, lastUsedAt }` 반환 |
| `/v3/auth/mfa/totp/enroll` | `POST` | — | 20바이트 RFC 4648 Base32 시크릿(저장 시 AES-256-GCM 암호화)과 QR 렌더링용 `otpauth://totp/...` URI 생성 |
| `/v3/auth/mfa/totp/confirm` | `POST` | `{ "code": "123456" }` | 첫 6자리 코드를 검증하고 TOTP를 활성화하며 세션을 `aal2`로 업그레이드하고 갱신된 `token`과 **일회용 복구 코드 10개**(`XXXX-XXXX`, SHA-256 해시 저장) 반환 |
| `/v3/auth/mfa/totp/verify` | `POST` | `{ "code": "123456" }` 또는 `{ "code": "ABCD-EFGH" }` | 6자리 TOTP 코드(±30초 윈도우, 원자적 스텝 재사용 방지) 또는 일회용 복구 코드 검증 후 `aal2`로 업그레이드된 `token` 반환 |
| `/v3/auth/mfa/recovery-codes/regenerate` | `POST` | `{ "code": "123456" }` | 현재 TOTP 코드를 검증한 뒤 기존 복구 코드를 10개의 새 코드로 교체 |
| `/v3/auth/mfa/totp/disable` | `POST` | `{ "code": "123456" }` | 사용자의 TOTP 비활성화 (`mfaPolicy === "required"`인 경우 `403:mfa_required_by_policy`로 거부됨) |

### 잠금 및 재사용 방어

- **재사용(Replay) 방어:** 검증된 모든 30초 TOTP 시간 스텝은 원자적으로 기록되며(`lastUsedStep`), 동일 스텝 내에서 같은 코드를 재사용하면 <strong>`403` (`totp_code_replayed`)</strong>이 반환됩니다.
- **무차별 대입 잠금:** 5회 연속 잘못된 코드 입력 시 해당 인증 요소가 5분간 잠기고 <strong>`429` (`mfa_locked_out`)</strong>가 반환됩니다.

### 운영자 MFA 초기화

사용자가 인증 앱 기기와 복구 코드를 모두 분실한 경우 권한 있는 워크스페이스 운영자(`smartAccess:update`)가 MFA 요소를 초기화할 수 있습니다.

```http
DELETE https://api.verifik.co/v3/auth/users/:userId/mfa
Authorization: Bearer <OPERATOR_JWT>
```

사용자의 `MfaFactor` 레코드를 삭제하고 `mfaEnabled: false`로 초기화한 뒤 `auth.mfa.reset` 서명된 웹훅을 발송합니다.

---

## 4. 호스팅 최종 사용자 보안 포털 (`/account/security`)

인증된 사용자를 `https://access.verifik.co/account/security?token=<END_USER_SESSION_JWT>`로 보내면 별도 개발 없이 즉시 활성 세션을 관리하고, 패스키 이름을 변경·폐기(`aaguid` 공급자 인식 및 비밀번호 관리자 동기화 지원)하며, TOTP MFA를 등록·관리할 수 있습니다.

쿼리 매개변수, 토큰 위생 처리, 최종 사용자 토큰 경계 격리, 셀프 서비스 Step-Up 가드(`POST /v3/auth/step-up/self`) 및 관리 세부 정보는 <strong>[호스팅 보안 포털 및 셀프 서비스 API](/verifik-ko/access/security-portal)</strong>를 참고하세요.
