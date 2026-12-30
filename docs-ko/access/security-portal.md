---
id: security-portal
title: 호스팅 보안 포털 및 셀프 서비스 API
description: AuthSession, 패스키(AAGUID 메타데이터 및 이름 변경 포함), TOTP MFA 및 최종 사용자 토큰 경계 격리를 위한 최종 사용자 셀프 서비스 포털(/account/security) 및 API
slug: /access/security-portal
---

# 호스팅 보안 포털 및 셀프 서비스 API

SmartAccess는 `https://access.verifik.co/account/security`에 호스팅 <strong>최종 사용자 보안 포털(End-User Security Portal)</strong>을 기본 제공하므로, 별도의 프론트엔드 설정 페이지를 직접 구축하지 않고도 최종 사용자가 활성 세션을 확인하고 FIDO2 패스키를 관리하며 TOTP 인증 앱 MFA를 설정할 수 있습니다. 모든 기능은 셀프 서비스 `/v3/*` API와 [`@verifik/access`](/verifik-ko/access/sdks/core)를 통해서도 동일하게 제공됩니다.

---

## 1. 호스팅 포털 (`/account/security`)

로그인된 최종 사용자를 다음 URL로 직접 리디렉션하세요.

```text
https://access.verifik.co/account/security?token=<END_USER_SESSION_JWT>&tab=passkeys
```

- **쿼리 매개변수 및 토큰 위생:** `?token=<END_USER_SESSION_JWT>`를 수신하면 즉시 `history.replaceState`를 통해 브라우저 주소 표시줄에서 토큰을 제거하며(또는 `localStorage.getItem("accessToken")`으로 폴백), 선택적 `?tab=sessions|passkeys|mfa`를 지원합니다.
- **접근성 및 테마 지원 UI:** 키보드 탐색이 가능한 탭 목록(`sessions`, `passkeys`, `mfa`), 반응형 세션 테이블(좁은 화면에서는 `@container` 기반 스택 카드), 네이티브 `<dialog>` 확인 모달 및 라이트/다크 테마를 완벽히 지원합니다.

---

## 2. 활성 세션 탭 및 셀프 서비스 세션 API

최종 사용자 세션 토큰은 동일한 `{ authUser, project }` 내에서 본인 소유의 `AuthSession`만 조회하고 취소할 수 있습니다.

| 엔드포인트 | 메서드 | 인증 | 동작 |
| --- | --- | --- | --- |
| `/v3/auth/sessions` | `GET` | 최종 사용자 또는 운영자 JWT | 세션 목록 조회(`status=active\|revoked\|expired\|all`, `page`, `perPage`). 최종 사용자 토큰은 본인의 `{ authUser, project }`로 엄격히 제한되며 활성 세션에 `isCurrent: true`를 반환합니다 |
| `/v3/auth/sessions/:id/revoke` | `POST` | 최종 사용자 또는 운영자 JWT | 단일 세션 취소(`{ "reason": "user_revoked" }`). 다른 사용자나 프로젝트의 세션에 대한 최종 사용자 호출은 fail-closed(`404`) 처리됩니다 |
| `/v3/auth/sessions/revoke-all` | `POST` | 최종 사용자 또는 운영자 JWT | 호출자의 활성 세션을 일괄 취소합니다. `{ "excludeCurrent": true, "excludeSessionId": "..." }` 지원(기본값은 현재 세션 유지). `account.sessions.revoke_all`에 대해 `stepUpProof`(`x-step-up-proof` 헤더 또는 본문)가 필요할 수 있습니다 |

- 최종 사용자 토큰과 함께 전달된 `client`, `project` 또는 `authUser` 쿼리/본문 재정의 값은 무시됩니다.
- 모든 호출은 MongoDB에 대해 호출자의 활성 `jti` / `sid`를 검증합니다(취소되었거나 만료된 경우 `401:session_invalid`, 차단된 경우 `403:auth_user_blocked`).
- 운영자 수준의 사용자 디렉터리, 세션 정책 설정 및 GDPR 삭제는 [인증 사용자, 세션 및 서명된 웹훅](/verifik-ko/access/users-sessions-webhooks)을 참고하세요.

---

## 3. 패스키 탭 및 셀프 서비스 패스키 API

보호된 패스키 등록 및 관리 엔드포인트(`register/{options,verify}`, `GET`, `PATCH`, `DELETE`)는 `/v3/passkeys/*`와 `/v3/auth/passkeys/*` 양쪽에 모두 마운트됩니다.

- **기능 감지:** 포털은 **Add Passkey** 흐름을 렌더링하기 전에 `PublicKeyCredential.getClientCapabilities()`를 확인합니다.
- **공급자 식별 (`aaguid`):** FIDO `aaguid` 값을 식별 가능한 공급자 이름 및 아이콘(iCloud Keychain, Google Password Manager, Windows Hello, 1Password, Bitwarden, YubiKey 등)으로 매핑하며, `00000000-0000-0000-0000-000000000000`인 경우에도 안전하게 폴백합니다.
- **인라인 이름 변경 및 취소:** `PATCH /v3/auth/passkeys/:id`에 `{ "deviceName": "Work MacBook Pro" }` (또는 `{ "nickname": "..." }`)를 전송해 자격 증명 이름을 변경(`1`–`120`자)하고, `DELETE /v3/auth/passkeys/:id`로 취소합니다(마지막 남은 인증 수단 삭제 시 `409:last_factor_cannot_be_removed`로 보호됨).
- **비밀번호 관리자 동기화:** 로드 시점과 삭제 이후 서버가 제공한 `rpId` 및 검증된 **패딩 없는 Base64URL** ID(`^[A-Za-z0-9_-]+$`)를 사용하여 `PublicKeyCredential.signalAllAcceptedCredentials({ rpId, userId, allAcceptedCredentialIds })`를 호출합니다.

### 셀프 서비스 목록 응답 (`GET /v3/auth/passkeys`)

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

---

## 4. 인증 앱 (TOTP MFA) 탭

**Authenticator** 탭(`/v3/auth/mfa/*` 기반)에서는 다음 기능을 제공합니다.

- **등록 및 확정:** QR 코드와 복사 가능한 Base32 수동 시크릿을 렌더링(`POST /v3/auth/mfa/totp/enroll`)하고, 첫 6자리 코드를 검증(`POST /v3/auth/mfa/totp/confirm`)하면 TOTP를 활성화하며 **일회용 복구 코드 10개**를 표시합니다.
- **재발급 및 비활성화:** 남은 복구 코드 수를 표시(`GET /v3/auth/mfa/status`)하고, 복사/`.txt` 다운로드가 가능한 10개의 새 코드 재발급(`POST /v3/auth/mfa/recovery-codes/regenerate`) 및 네이티브 `<dialog>` 확인 창을 통한 TOTP 비활성화(`POST /v3/auth/mfa/totp/disable`, `mfaPolicy === "required"`일 때는 `403:mfa_required_by_policy`로 차단됨)를 지원합니다.

---

## 5. 셀프 서비스 Step-Up 가드 (`POST /v3/auth/step-up/self`)

보안 포털 및 셀프 서비스 API의 민감한 계정 변경 작업은 fail-closed Step-Up 가드로 보호됩니다.

- **셀프 서비스 챌린지 생성:** `Authorization: Bearer <END_USER_SESSION_JWT>`와 `{ "actionType": "<ACTION_TYPE>" }` (`action_type`도 허용)으로 `POST /v3/auth/step-up/self`를 호출합니다.
  - `account.sessions.revoke_all` — 모든 활성 세션 취소 (`POST /v3/auth/sessions/revoke-all`)
  - `account.passkey.register` — 새 패스키 등록 (`POST /v3/passkeys/register/options` + `POST /v3/passkeys/register/verify` 및 `/v3/auth/passkeys/register/*`)
  - `account.passkey.delete` — 기존 패스키 삭제 (`DELETE /v3/passkeys/:id` 및 `DELETE /v3/auth/passkeys/:id`)
- **Step-Up 필수 (`403 step_up_required`):** Step-Up 검증이 필요하지만 유효한 증명이 첨부되지 않은 경우, 엔드포인트는 `403`과 `code: "step_up_required"` 및 검증이 필요한 셀프 서비스 작업을 나타내는 `action_type`을 반환합니다.
- **증명 전달 (`stepUpProof` / `x-step-up-proof`):** 챌린지를 완료한 후 `proofToken`을 `x-step-up-proof` 요청 헤더 또는 `stepUpProof` JSON 본문 필드로 전달합니다.
- **등록 시 단일 증명 바인딩:** `register/options`와 `register/verify`는 WebAuthn 등록 절차의 두 단계에 걸쳐 동일한 일회용 `stepUpProof`를 바인딩합니다. 이미 소비된 증명을 다른 등록이나 변경 작업에 재사용하면 <strong>`409` (`step_up_proof_replayed`)</strong>로 fail-closed 처리됩니다.
- **마지막 인증 수단 및 세션 보호:** 사용자의 마지막 남은 인증 수단을 제거하려고 하면 <strong>`409` (`last_factor_cannot_be_removed`)</strong>로 실패하며, 만료·취소·누락된 세션은 <strong>`401` (`session_invalid`)</strong>로 실패합니다.

---

## 6. 최종 사용자 토큰 경계 범위

보호된 경로에 운영자 JWT 대신 최종 사용자 플로우 JWT가 제시되면 Verifik은 명시적 기본 거부(default-deny) 최종 사용자 경로 허용 목록을 적용합니다.

- **로그인 세션 주체 (`sub` 필수):** 인증된 SmartAccess 로그인 토큰(`sub`를 포함한 `accessType: login_*` 또는 `biometric_step_up`)만 셀프 서비스 Step-Up, 패스키, 세션 및 MFA 엔드포인트에 접근할 수 있습니다. 온보딩/캡처 토큰(AppRegistration, LivenessSession, Lead, Guest, KYB, SmartLink)은 `403`으로 거부됩니다.
- **MFA 대기 게이트 (`mfaPending: true`):** TOTP 등록 또는 검증이 대기 중인 동안에는 `GET /v3/auth/mfa/status`와 `POST /v3/auth/mfa/totp/{enroll,confirm,verify}`만 허용됩니다. 관리용 MFA 경로(`disable`, `recovery-codes/regenerate`), Step-Up, 패스키, 세션, `GET /v2/app-logins/:id` 및 `POST /oauth2/authorize/complete`는 MFA가 완료될 때까지 fail-closed로 차단됩니다.
- **생체인식 Step-Up 대기 게이트 (`stepUpPending: true`):** OTP 이후 필수 생체인식 Step-Up을 대기 중인 토큰은 생체인식 검증이 완료될 때까지 패스키, 세션 및 `GET /v2/app-logins/:id` 접근이 차단됩니다.
- **허용된 셀프 서비스 경로:**
  - 단계별 추가 인증(step-up): `POST /v3/auth/step-up/self`, `GET /v3/auth/step-up/:id/inspect`, `POST /v3/auth/step-up/:id/passkey/options`, `POST /v3/auth/step-up/:id/complete`
  - 패스키: `POST /v3/passkeys/register/{options,verify}`, `GET /v3/passkeys`, `PATCH /v3/passkeys/:id`, `DELETE /v3/passkeys/:id` (`/v3/auth/passkeys*` 별칭 포함)
  - 세션: `GET /v3/auth/sessions`, `POST /v3/auth/sessions/:id/revoke`, `POST /v3/auth/sessions/revoke-all`
  - MFA: `GET /v3/auth/mfa/status`, `POST /v3/auth/mfa/totp/{enroll,confirm,verify,disable}`, `POST /v3/auth/mfa/recovery-codes/regenerate`, `DELETE /v3/auth/mfa/totp`
  - OIDC 완료: `POST /oauth2/authorize/complete` (및 `/v3/oauth2/authorize/complete`)

---

## 관련 가이드

- [패스키, 매직 링크 및 TOTP MFA](/verifik-ko/access/passkeys-magic-links-mfa)
- [인증 사용자, 세션 및 서명된 웹훅](/verifik-ko/access/users-sessions-webhooks)
- [SmartAccess SDK (`@verifik/access*`)](/verifik-ko/access/sdks)
