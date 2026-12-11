---
id: step-up-methods
title: Step-Up 인증 수단
description: 5가지 SmartAccess Step-Up 인증 수단(passkey, totp, face_liveness, human_id, kyc), 정확한 완료 페이로드, 호스팅 /step-up/:challengeId UX 및 오류 코드 심층 안내
slug: /access/step-up-methods
---

# Step-Up 인증 수단

모든 [Step-Up 챌린지](/verifik-ko/access/step-up-authentication)는 **지원되는 5가지 AAL2 인증 수단** 중에서 `allowedMethods`(기본값 `["passkey", "totp"]`)를 지정합니다. 모든 완료 호출은 다음 엔드포인트를 대상으로 합니다.

```http
POST https://api.verifik.co/v3/auth/step-up/:challengeId/complete
Authorization: Bearer <END_USER_JWT>
Content-Type: application/json
```

속도 제한: 챌린지 + IP당 `60`초에 `10`회 요청.

---

## 수단 개요

| 수단 | 인증 요소 | 결과 `amr` | 주체 및 자격 규칙 |
| --- | --- | --- | --- |
| `passkey` | FIDO2 / WebAuthn 패스키 | `["hwk", "uv"]` | 챌린지 프로젝트 내에서 로그인된 `AuthUser`에게 엄격히 속한 활성 `PasskeyCredential`을 어설션합니다 |
| `totp` | RFC 6238 인증 앱 또는 복구 코드 | `["otp"]` 또는 `["rec"]` | 6자리 TOTP 코드(±30초 윈도우, 원자적 스텝 재사용 방지) 또는 8자 일회용 복구 코드를 검증합니다 |
| `face_liveness` | 패시브 얼굴 라이브니스 + 1:1 비교 | `["bio", "face"]` | 호출자의 등록된 얼굴 참조에 대해 실시간 위변조 방지 라이브니스 및 1:1 비교를 실행합니다(등록된 얼굴이 없으면 fail-closed) |
| `human_id` | 영지식 HumanAuthn 증명 | `["bio", "zkp"]` | 테넌트/주체 검증 및 원자적 재사용 방지와 함께 등록된 영지식 HumanID 증명 + 실시간 셀카, HumanID 증명 문자열/QR + 실시간 셀카, 또는 최신 `biometricValidationId`(`<= 15`분)를 검증합니다 |
| `kyc` | 검증된 정부 KYC | `["kyc", "idv"]` | 동일한 사용자 및 프로젝트에 속한 최근(`<= 15`분) `COMPLETED` 온보딩 `AppRegistration`과 대체되지 않은 `ACTIVE` `DocumentValidation`(또는 명시적 수동 KYC 승인)을 일회용 재사용 방지와 함께 확인합니다 |

---

## 1. `passkey` (WebAuthn 어설션)

먼저 `allowCredentials`가 로그인된 사용자로 엄격히 제한되도록 사용자 범위 어설션 옵션을 요청하세요.

```http
POST https://api.verifik.co/v3/auth/step-up/:challengeId/passkey/options
Authorization: Bearer <END_USER_JWT>
Content-Type: application/json
```

반환된 `data.options`(항상 서버가 반환한 `options.rpId`와 `options.allowCredentials` 사용)를 `navigator.credentials.get(...)`에 전달한 뒤 다음을 제출하세요.

```json
{
  "method": "passkey",
  "passkeyChallengeId": "RETURNED_PASSKEY_CHALLENGE_ID",
  "credential": { "...": "WebAuthn AuthenticationResponseJSON" }
}
```

- `404` 어설션 오류 시 호스팅 UI는 브라우저가 삭제된 자격 증명을 정리하도록 `try/catch` 내부에서 `PublicKeyCredential.signalUnknownCredential({ rpId: serverRpId, credentialId })`를 호출합니다.

---

## 2. `totp` (6자리 TOTP 또는 8자 복구 코드)

```json
{
  "method": "totp",
  "code": "123456"
}
```

- 6자리 TOTP 코드(`amr: ["otp"]`) 또는 8자 일회용 복구 코드(`amr: ["rec"]`, 예: `ABCD-EFGH`)를 허용합니다.
- 동일한 30초 윈도우 내에서 TOTP 코드를 재사용하면 `403:totp_code_replayed`가 반환되며, 5회 연속 실패 시 5분간 잠금(`429:mfa_locked_out`)이 적용됩니다.

---

## 3. `face_liveness` (실시간 셀카 + 1:1 얼굴 대조)

```json
{
  "method": "face_liveness",
  "image": "data:image/jpeg;base64,/9j/4AAQ..."
}
```

*(또한 `faceBase64` 또는 `selfie` 필드도 허용됩니다.)*

- 프로젝트 또는 연결된 온보딩 프로젝트 내 사용자의 `Person`, `AppRegistration` 또는 `BiometricValidation` 레코드에서 확인된 등록 얼굴 참조를 기준으로 패시브 라이브니스 PAD와 1:1 얼굴 비교를 수행합니다.
- 등록된 얼굴 참조가 없으면 `403:face_not_enrolled`, 위변조(Presentation Attack)가 탐지되면 `403:liveness_failed`, 유사도가 임계값 미만이면 `403:face_mismatch`로 fail-closed 처리됩니다.

---

## 4. `human_id` (영지식 HumanAuthn)

검증된 세 가지 HumanID 증명 모드 중 하나를 제출하세요.

### 모드 A: 등록된 HumanID + 실시간 셀카

사용자의 `AuthUser` / `AppRegistration`에 이미 연결된 암호화 HumanID 증명을 사용합니다.

```json
{
  "method": "human_id",
  "image": "data:image/jpeg;base64,/9j/4AAQ...",
  "os": "DESKTOP"
}
```

### 모드 B: HumanID 증명 문자열 또는 QR 이미지 + 실시간 셀카

```json
{
  "method": "human_id",
  "humanIdToken": "<HUMAN_ID_PROOF_STRING>",
  "image": "data:image/jpeg;base64,/9j/4AAQ...",
  "os": "DESKTOP"
}
```

또는 실시간 셀카와 함께 서버 측에서 HumanID 증명 QR 이미지를 디코딩하도록 `"qrImageBase64": "data:image/png;base64,..."`를 전달할 수 있습니다.

> **생체인식 셀카 필수:** 실시간 셀카(`image`, `faceBase64` 또는 `selfie`) 없이 `humanIdToken`만 전송하면 **`400` (`humanid_proof_requires_biometric`)**으로 fail-closed 거부됩니다.

### 모드 C: 최신 `BiometricValidation` ID (`<= 15`분)

```json
{
  "method": "human_id",
  "biometricValidationId": "BIOMETRIC_VALIDATION_ID"
}
```

모든 `human_id` 모드는 테넌트/프로젝트 범위, 주체 일치 여부, 15분 증명 유효 기간 및 원자적 일회용 재사용 방지(재사용 시 `409:step_up_proof_replayed` 반환)를 강제합니다.

---

## 5. `kyc` (검증된 정부 KYC)

```json
{
  "method": "kyc",
  "documentNumber": "10000001",
  "appRegistrationId": "OPTIONAL_APP_REGISTRATION_ID",
  "documentValidationId": "OPTIONAL_DOCUMENT_VALIDATION_ID"
}
```

- `"method": "kyc"` 외의 모든 필드는 선택 사항입니다.
- 생략 시 Verifik은 프로젝트 또는 연결된 온보딩 프로젝트에서 대체되지 않은 `ACTIVE` `DocumentValidation`(또는 명시적 수동 KYC 완료 승인)이 포함된 호출자의 최신 `COMPLETED` `AppRegistration`을 조회합니다.
- **15분 유효 기간 및 KYC 전용 생체인식 유형:** 기본 KYC 검증은 최근 **15분** 이내에 완료되어야 하며(그보다 오래된 기록은 `410:kyc_proof_expired` 반환), KYC와 연계된 생체인식 검증 유형(`validation`, `onboarding`, `oneTimeLink`)만 허용됩니다(독립 `login` 생체인식은 `kyc` 수단을 충족하지 않음).
- **일회용 재사용 방지:** 각 KYC 증명은 최대 하나의 Step-Up 챌린지만 완료할 수 있으며, 동일한 KYC 기록을 재사용하면 `409:step_up_proof_replayed`가 반환됩니다.
- `documentNumber`를 전달하면 검증된 `DocumentValidation`과 대소문자 구분 없이 정확히 일치하는지 검증합니다(불일치 시 `403:kyc_document_mismatch`).
- **데모 모드 (`project.demoMode`):** 프로덕션에서 `project.demoMode`가 활성화된 경우 챌린지와 증명에 `sandbox: true`가 포함되며 실시간 얼굴 대조 및 KYC 유효 기간 검사를 건너뜁니다. 프로덕션 백엔드는 `sandbox !== true`를 강제해야 합니다.

---

## 완료 응답 (`200 OK`)

```json
{
  "data": {
    "completed": true,
    "challengeId": "stpu_4f9b0c2e8a1d7c6b5e4a3f21",
    "verifiedMethod": "face_liveness",
    "actionType": "wire_transfer",
    "actionHash": "a7c1...",
    "amr": ["bio", "face"],
    "acr": "aal2",
    "sandbox": false,
    "proofToken": "<ES256_PROOF_JWT>",
    "returnUrl": "https://your-app.example.com/smart-access-callback",
    "expiresAt": "2026-12-10T20:06:00.000Z"
  }
}
```

`sandbox: true | false`는 `complete`, `inspect`, `getChallenge`(`GET /v3/auth/step-up/:id`), `verify` 및 `auth.step_up_completed` 웹훅 페이로드에 반환됩니다(`project.demoMode`가 활성화된 경우 `sandbox: true`).

---

## 호스팅 `/step-up/:challengeId` UX

사용자를 `challengeUrl`로 직접 리디렉션하세요.

```text
https://access.verifik.co/step-up/<CHALLENGE_ID>?token=<END_USER_JWT>
```

- **토큰 위생:** 로드 시 `?token=`을 캡처하고 즉시 `history.replaceState`로 제거합니다(또는 `localStorage.getItem("accessToken")`으로 폴백).
- **접근성 수단 전환기:** 비색상 `border-block-end` 표시기, 라이트/다크 WCAG AA 대비, `availableForUser` 수단별 사용 가능 여부 힌트와 함께 키보드로 탐색 가능한 `role="tablist"`에 모든 `allowedMethods`를 렌더링합니다.
- **인페이지 카메라, WebAuthn 및 QR:** `face_liveness` / `human_id`용 타원형 프레이밍 가이드 및 파일 업로드 폴백이 포함된 내장 WebRTC 카메라 캡처(`facingMode: "user"`), `passkey`용 `AbortController` 기반 WebAuthn, `human_id`용 클라이언트 측 QR 디코딩(`zxing-wasm`)을 제공합니다.
- **리디렉션 / `postMessage`:** `returnUrl`이 설정되어 있으면 `<returnUrl>?step_up_proof=<ES256_PROOF_JWT>&challenge_id=<CHALLENGE_ID>`로 리디렉션하거나 `@verifik/access` `launchStepUp`을 사용해 팝업 오프너로 메시지를 전송합니다.

---

## 오류 코드 레퍼런스

| HTTP | 코드 | 원인 |
| --- | --- | --- |
| `400` | `invalid_return_url` | `returnUrl`이 HTTPS(또는 localhost)가 아니거나 출처가 `redirectUrl` / `oauth.redirectUris`에 없음 |
| `400` | `missing_face_image` / `invalid_face_image` | `face_liveness` 또는 `human_id`용 Base64 셀카 누락 또는 형식 오류 |
| `400` | `missing_human_id_proof` | 등록된 HumanID 증명, `humanIdToken`, `qrImageBase64` 또는 `biometricValidationId`가 제공되지 않음 |
| `400` | `humanid_proof_requires_biometric` | 실시간 셀카(`image`, `faceBase64` 또는 `selfie`) 없이 `humanIdToken`이 제출됨 |
| `401` | `end_user_session_required` / `session_invalid` | 누락, 만료 또는 취소된 최종 사용자 `AuthSession` JWT |
| `403` | `step_up_subject_mismatch` / `step_up_tenant_mismatch` | 호출자 사용자 또는 증명 레코드가 다른 `AuthUser`, 프로젝트 또는 클라이언트에 속함 |
| `403` | `step_up_method_not_allowed` | 제출된 `method`가 챌린지의 `allowedMethods`에 없음 |
| `403` | `invalid_totp_code` / `totp_code_replayed` / `invalid_recovery_code` | 유효하지 않거나 이미 사용된 TOTP / 복구 코드 |
| `403` | `face_not_enrolled` / `liveness_failed` / `face_mismatch` | 등록된 얼굴 참조 없음, 라이브니스 PAD 실패 또는 1:1 얼굴 비교 실패 |
| `403` | `human_id_not_verified` / `human_id_not_validated` | HumanID 증명 복호화 실패 또는 연결된 `BiometricValidation`이 검증되지 않음 |
| `403` | `kyc_not_completed` / `kyc_not_validated` / `kyc_document_mismatch` | `ACTIVE` `DocumentValidation`(또는 수동 승인)이 있는 `COMPLETED` `AppRegistration`이 없거나 `documentNumber`가 일치하지 않음 |
| `403` | `step_up_action_hash_mismatch` / `step_up_action_mismatch` | 증명 토큰이 다른 작업 유형이나 변경된 `actionMetadata`로 발급됨 |
| `404` | `step_up_not_found` / `mfa_not_enrolled` / `kyc_record_not_found` | 챌린지, TOTP 요소 또는 KYC 레코드가 존재하지 않음 |
| `409` | `step_up_already_completed` / `step_up_proof_replayed` | 이미 완료된 챌린지이거나 일회용 `biometricValidationId` / KYC 증명이 재사용됨 |
| `410` | `step_up_expired` / `human_id_proof_expired` / `kyc_proof_expired` | 챌린지 TTL이 만료되었거나 HumanID / KYC 증명이 15분을 초과함 |
| `429` | `mfa_locked_out` | 5회 연속 TOTP 시도 실패로 5분 잠금 발동 |

---

## 관련 가이드

- [GA Step-Up 인증 API](/verifik-ko/access/step-up-authentication)
- [콘솔 설정 마법사 및 플레이그라운드](/verifik-ko/access/console-setup-and-playground)
- [SmartAccess SDK (`@verifik/access*`)](/verifik-ko/access/sdks)
