---
id: step-up-authentication
title: GA Step-Up 인증 API
description: 5가지 수단(패스키, TOTP, 얼굴 라이브니스, HumanID, 정부 KYC)과 ES256 JWKS 증명 토큰을 사용하는 fail-closed AAL2 챌린지로 고위험 작업(계좌 이체, 출금, 역할 변경)을 보호하세요
slug: /access/step-up-authentication
---

# GA Step-Up 인증 API

**Step-Up 인증 API**를 사용하면 기본 로그인에 SmartAccess를 사용하지 않는 애플리케이션을 포함한 모든 백엔드에서, 민감한 작업(계좌 이체, 지급 승인, 이메일 변경, 계정 삭제 등)을 정확한 작업 페이로드에 바인딩된 **fail-closed 암호화 챌린지**로 보호할 수 있습니다.

---

## 작업 바인딩 Step-Up 동작 방식

1. 백엔드가 `actionType`과 `actionMetadata`(예: `{ "amount": 2500, "currency": "USD", "beneficiary": "acct_99" }`)를 포함해 `POST /v3/auth/step-up`을 호출합니다.
2. Verifik은 정규화된 `{ actionType, actionMetadata }`에 대해 결정론적 SHA-256 **`actionHash`**를 계산하고 단기 `challengeId`(`60`–`900`초, 기본값 `300`)와 호스팅 `challengeUrl`(`https://access.verifik.co/step-up/:challengeId`)을 반환합니다.
3. 최종 사용자는 호스팅 UI(또는 커스텀 클라이언트)에서 **5가지 지원 Step-Up 수단**(`passkey`, `totp`, `face_liveness`, `human_id`, `kyc`) 중 하나를 사용하여 인증을 완료합니다.
4. Verifik은 챌린지 상태를 `pending`에서 `completed`로 원자적으로 전환하고(동시성 중복 발급 및 증명 재사용 방지), **`/.well-known/jwks.json`에 게시된 순환 키로 서명된 5분 만료 ES256 Step-Up Proof JWT**(`typ: "verifik.step_up+jwt"`)를 발급하며 서명된 **`auth.step_up_completed`** 웹훅을 전송합니다.
5. 검증된 `returnUrl`이 구성된 경우 호스팅 UI는 `<returnUrl>?step_up_proof=<JWT>&challenge_id=<CHALLENGE_ID>`로 리디렉션합니다. 백엔드는 JWKS로 오프라인 검증하거나 `POST /v3/auth/step-up/verify`를 호출해 암호화 서명, `expectedSub`, 그리고 `action_hash`가 실행하려는 실제 트랜잭션과 일치하는지 확인합니다.

---

## 엔드포인트

| 엔드포인트 | 메서드 | 인증 | 용도 |
| --- | --- | --- | --- |
| `/v3/auth/step-up` | `POST` | 운영자 JWT (`smartAccess:update`) | 작업 바인딩 Step-Up 챌린지 생성 |
| `/v3/auth/step-up/self` | `POST` | 최종 사용자 JWT | 셀프 서비스 Step-Up 챌린지 생성 (`action_type`: `account.sessions.revoke_all`, `account.passkey.register`, `account.passkey.delete`) |
| `/v3/auth/step-up/:id` | `GET` | 운영자 JWT (`smartAccess:read`) | 챌린지 상태(`pending`, `completed`, `expired`, `failed`), `verifiedMethod`, `amr` 및 `sandbox` 확인 |
| `/v3/auth/step-up/:id/inspect` | `GET` | 최종 사용자 JWT | 챌린지 브랜딩, `allowedMethods`, `availableForUser` 수단별 사용 가능 여부 및 `sandbox` 조회 |
| `/v3/auth/step-up/:id/passkey/options` | `POST` | 최종 사용자 JWT | 패스키 Step-Up용 사용자 범위 WebAuthn 어설션 옵션(`rpId` 및 제한된 `allowCredentials`) 생성 |
| `/v3/auth/step-up/:id/complete` | `POST` | 최종 사용자 JWT | 허용된 5가지 수단 중 하나를 검증하고 ES256 `proofToken` 발급(챌린지 + IP당 `60초`에 `10`회 제한) |
| `/v3/auth/step-up/verify` | `POST` | 운영자 JWT (`smartAccess:read`) | `proofToken`, `expectedActionType`, `expectedActionMetadata` / `expectedActionHash`, `expectedSub` 및 `sandbox`의 서버 측 검증 |

---

## 지원되는 Step-Up 수단 (`allowedMethods`)

모든 챌린지는 지원되는 5가지 수단 중에서 `allowedMethods`(기본값 `["passkey", "totp"]`)를 지정합니다.

| 수단 | 인증 요소 | 결과 `amr` | 검증 규칙 |
| --- | --- | --- | --- |
| `totp` | RFC 6238 인증 앱 또는 복구 코드 | `["otp"]` 또는 `["rec"]` | 6자리 TOTP 코드(±30초 윈도우, 원자적 스텝 재사용 방지) 또는 8자 일회용 복구 코드 검증 |
| `passkey` | FIDO2 / WebAuthn 패스키 | `["hwk", "uv"]` | `allowCredentials`를 로그인된 `AuthUser`로 엄격히 제한하고 해당 사용자에게 바인딩된 어설션을 검증 |
| `face_liveness` | 패시브 얼굴 라이브니스 + 1:1 대조 | `["bio", "face"]` | 실시간 위변조 방지 라이브니스와 사용자의 등록된 얼굴 참조 간 1:1 얼굴 비교 수행(등록된 얼굴이 없으면 fail-closed) |
| `human_id` | 영지식 HumanAuthn 증명 | `["bio", "zkp"]` | 등록된 영지식 HumanID 증명 + 실시간 셀카, HumanID 증명 문자열/QR + 실시간 셀카, 또는 최신 `biometricValidationId`(`<= 15분`)를 테넌트·프로젝트·주체 검증 및 원자적 재사용 방지와 함께 검증 |
| `kyc` | 검증된 정부 신원 확인(KYC) | `["kyc", "idv"]` | 동일한 사용자 및 프로젝트에 속한 최근(`<= 15분`) `COMPLETED` 온보딩 `AppRegistration`과 대체되지 않은 `ACTIVE` `DocumentValidation`(또는 명시적 수동 KYC 완료 승인)을 일회용 재사용 방지와 함께 확인 (`409:step_up_proof_replayed`, `410:kyc_proof_expired`) |

---

## 단계별 API 플로우

### 1. 챌린지 생성 (운영자 백엔드)

```http
POST https://api.verifik.co/v3/auth/step-up
Authorization: Bearer <OPERATOR_JWT>
Content-Type: application/json
```

```json
{
  "projectId": "YOUR_PROJECT_ID",
  "projectFlowId": "YOUR_PROJECT_FLOW_ID",
  "authUserId": "AUTH_USER_ID",
  "actionType": "wire_transfer",
  "actionMetadata": {
    "amount": 2500,
    "currency": "USD",
    "beneficiary": "acct_99"
  },
  "allowedMethods": ["passkey", "totp", "face_liveness", "human_id", "kyc"],
  "returnUrl": "https://your-app.example.com/smart-access-callback",
  "ttlSeconds": 300
}
```

- 주체 바인딩을 위해 `authUserId`, `externalUserId` 또는 `email` 중 하나 이상이 필요합니다. 바인딩되지 않은 챌린지는 fail-closed(`403:step_up_subject_mismatch`) 처리됩니다.
- `returnUrl`을 제공하는 경우 반드시 `https://`(로컬 개발 시 `http://localhost` / `http://127.0.0.1`)여야 하며, 출처가 `ProjectFlow`의 `integrations.redirectUrl` 또는 `oauth.redirectUris`와 일치해야 합니다.

**응답 (`201 Created`):**

```json
{
  "data": {
    "challengeId": "stpu_4f9b0c2e8a1d7c6b5e4a3f21",
    "status": "pending",
    "projectId": "YOUR_PROJECT_ID",
    "projectFlowId": "YOUR_PROJECT_FLOW_ID",
    "authUserId": "AUTH_USER_ID",
    "externalUserId": null,
    "actionType": "wire_transfer",
    "actionHash": "a7c1...",
    "allowedMethods": ["passkey", "totp", "face_liveness", "human_id", "kyc"],
    "returnUrl": "https://your-app.example.com/smart-access-callback",
    "expiresAt": "2026-12-10T20:05:00.000Z",
    "challengeUrl": "https://access.verifik.co/step-up/stpu_4f9b0c2e8a1d7c6b5e4a3f21"
  }
}
```

### 2. 챌린지 및 사용 가능 수단 검사 (최종 사용자)

```http
GET https://api.verifik.co/v3/auth/step-up/stpu_4f9b0c2e8a1d7c6b5e4a3f21/inspect
Authorization: Bearer <END_USER_JWT>
```

**응답 (`200 OK`):**

```json
{
  "data": {
    "challengeId": "stpu_4f9b0c2e8a1d7c6b5e4a3f21",
    "status": "pending",
    "projectId": "YOUR_PROJECT_ID",
    "projectFlowId": "YOUR_PROJECT_FLOW_ID",
    "projectName": "Acme Banking",
    "branding": {},
    "actionType": "wire_transfer",
    "actionHash": "a7c1...",
    "allowedMethods": ["passkey", "totp", "face_liveness", "human_id", "kyc"],
    "returnUrl": "https://your-app.example.com/smart-access-callback",
    "availableForUser": {
      "totp": true,
      "passkey": true,
      "face_liveness": true,
      "human_id": false,
      "kyc": true
    },
    "sandbox": false,
    "expiresAt": "2026-12-10T20:05:00.000Z"
  }
}
```

### 3. 챌린지 완료 (5가지 수단)

사용자를 호스팅 `challengeUrl`(`https://access.verifik.co/step-up/<CHALLENGE_ID>?token=<END_USER_JWT>`)로 리디렉션하거나 API 또는 [`@verifik/access`](/verifik-ko/access/sdks/core)를 통해 `POST /v3/auth/step-up/:challengeId/complete`를 직접 호출하세요.

5가지 검증 수단(`passkey`, `totp`, `face_liveness`, `human_id`, `kyc`)의 정확한 요청/응답 페이로드, 호스팅 UI 동작 및 오류 코드는 **[Step-Up 인증 수단](/verifik-ko/access/step-up-methods)**에 자세히 정리되어 있습니다.

---

## 작업 실행 전 증명 검증

### 서버 측 API 검증

```http
POST https://api.verifik.co/v3/auth/step-up/verify
Authorization: Bearer <OPERATOR_JWT>
Content-Type: application/json
```

```json
{
  "proofToken": "<ES256_PROOF_JWT>",
  "expectedActionType": "wire_transfer",
  "expectedActionMetadata": {
    "amount": 2500,
    "currency": "USD",
    "beneficiary": "acct_99"
  },
  "expectedSub": "AUTH_USER_ID"
}
```

*(선택적으로 `expectedActionMetadata` 대신 `expectedActionHash`를 직접 전달할 수도 있습니다.)*

**응답 (`200 OK`):**

```json
{
  "data": {
    "valid": true,
    "challengeId": "stpu_4f9b0c2e8a1d7c6b5e4a3f21",
    "sub": "AUTH_USER_ID",
    "actionType": "wire_transfer",
    "actionHash": "a7c1...",
    "verifiedMethod": "face_liveness",
    "amr": ["bio", "face"],
    "acr": "aal2",
    "sandbox": false,
    "verifiedAt": "2026-12-10T20:01:00.000Z"
  }
}
```

> **샌드박스 / 데모 모드 (`sandbox: true | false`):** `complete`, `inspect`, `getChallenge`(`GET /v3/auth/step-up/:id`), `verify` 및 `auth.step_up_completed` 웹훅은 모두 `sandbox: true | false`를 보고합니다. 프로덕션 데모 프로젝트에서 `project.demoMode`가 활성화된 경우 Step-Up 증명은 `sandbox: true`를 반환하며 실시간 얼굴 대조 및 KYC 유효 기간 검사를 건너뜁니다. 프로덕션 백엔드는 `sandbox === true`인 증명을 반드시 거부해야 합니다(`@verifik/access` 및 `@verifik/access-nextjs`의 기본값 `allowSandbox: false`).

`actionMetadata`의 어떤 필드라도 변경되었다면(예: `amount`를 `2500`에서 `25000`으로 변경), 검증은 **`403` (`step_up_action_hash_mismatch`)**로 fail-closed 처리됩니다.

### ES256 JWKS를 통한 오프라인 검증 (Node.js)

`@verifik/access`의 [`verifyStepUpProofToken`](/verifik-ko/access/sdks/core) 또는 표준 JOSE 라이브러리를 사용하세요.

```js
import { createRemoteJWKSet, jwtVerify } from "jose";

const JWKS = createRemoteJWKSet(new URL("https://api.verifik.co/.well-known/jwks.json"));

export async function verifyStepUpProof(proofToken, projectId, expectedActionHash) {
  const { payload } = await jwtVerify(proofToken, JWKS, {
    issuer: "https://api.verifik.co",
    audience: projectId,
    algorithms: ["ES256"],
  });

  if (payload.typ !== "verifik.step_up+jwt" || payload.action_hash !== expectedActionHash) {
    throw new Error("유효하지 않거나 일치하지 않는 step-up 증명입니다");
  }
  if (payload.sandbox === true) {
    throw new Error("프로덕션에서는 샌드박스 step-up 증명이 거부됩니다");
  }
  return payload;
}
```

---

## 관련 가이드 및 콘솔 테스트

- **[Step-Up 인증 수단](/verifik-ko/access/step-up-methods)** — `passkey`, `totp`, `face_liveness`, `human_id`, `kyc` 상세 페이로드, 호스팅 `/step-up/:challengeId` UX 및 오류 코드.
- **[콘솔 설정 마법사 및 플레이그라운드](/verifik-ko/access/console-setup-and-playground)** — Project Detail → **Security**에서 챌린지 생성, `/smart-access-callback` 증명 검사 및 `POST /v3/auth/step-up/verify`를 대화형으로 테스트하세요.
- **[SmartAccess SDK (`@verifik/access*`)](/verifik-ko/access/sdks)** — 클라이언트 `launchStepUp`, React `useStepUp()` / `<StepUpGuard>`, Next.js `requireStepUp()`, Angular `verifikStepUpGuard()`.
