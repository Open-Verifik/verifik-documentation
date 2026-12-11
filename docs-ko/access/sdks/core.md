---
id: core
title: Core SDK (@verifik/access)
description: SmartAccess OIDC + PKCE, 오프라인 ES256 JWKS, WebAuthn 패스키, 5가지 수단 Step-Up 인증, 셀프 서비스 세션 및 TOTP MFA를 위한 무의존성 TypeScript 클라이언트
slug: /access/sdks/core
---

# Core SDK (`@verifik/access`)

`@verifik/access`는 브라우저, Node.js `>= 18`, Edge 런타임을 위한 무의존성 TypeScript 기반 패키지(`~9.2 KB` minified + gzipped)입니다. 모든 프레임워크 패키지(`@verifik/access-react`, `@verifik/access-nextjs`, `@verifik/access-angular`)는 이 패키지 위에 구축됩니다.

```bash
npm install @verifik/access
```

---

## 1. 클라이언트 초기화 및 토큰 저장소

SmartAccess 프로젝트 엔드포인트와 선택적 `StorageAdapter`를 전달하여 `VerifikAccessClient`를 구성합니다.

```ts
import {
  VerifikAccessClient,
  MemoryTokenStore,
  SessionStorageTokenStore,
} from "@verifik/access";

const access = new VerifikAccessClient({
  baseUrl: "https://api.verifik.co",
  accessAppUrl: "https://access.verifik.co",
  clientId: "sa_client_YOUR_CLIENT_ID",
  redirectUri: "https://your-app.example.com/callback",
  // 기본값은 MemoryTokenStore이며, SessionStorageTokenStore는 SSR 환경에서도 안전합니다
  storage: new MemoryTokenStore(),
});
```

### 구성 옵션 (`VerifikAccessClientConfig`)

| 옵션 | 기본값 | 설명 |
| --- | --- | --- |
| `baseUrl` | `"https://api.verifik.co"` | Verifik API 기본 URL |
| `accessAppUrl` | `"https://access.verifik.co"` | 호스팅 SmartAccess UI 출처 (`launchStepUp`에 사용) |
| `clientId` | — | OAuth 2.0 / OIDC `client_id` |
| `clientSecret` | — | 기밀 클라이언트 시크릿 (서버/BFF 전용 — 브라우저에 절대 배포하지 마세요) |
| `redirectUri` | — | 기본 OAuth 2.0 콜백 URL |
| `issuer` | `baseUrl` | JWT 검증 시 기대하는 OIDC `iss` 클레임 |
| `apiKey` | — | 서버 측 `createChallenge`, `getChallenge`, `verifyProof`용 선택적 운영자 JWT |
| `fetch` | `globalThis.fetch` | 사용자 지정 `fetch` 구현 |
| `storage` | `new MemoryTokenStore()` | `StorageAdapter` 구현체 (`getItem`, `setItem`, `removeItem`) |
| `storagePrefix` | `"verifik:access:"` | `storage` 내부 키 접두사 |
| `jwksCacheTtlMs` | `300_000` | `JwksClient` 캐시 TTL (밀리초) |
| `crypto` | `globalThis.crypto` | 사용자 지정 Web Crypto 구현 |

### 저장소 어댑터 및 토큰 헬퍼

- `MemoryTokenStore` — 인메모리 `Map` (기본값; XSS를 통한 토큰 영속 탈취에 가장 안전함).
- `SessionStorageTokenStore` — `sessionStorage`를 사용할 수 없을 때 메모리로 안전하게 폴백하는 SSR 안전 `sessionStorage` 래퍼.
- `StorageAdapter` — 커스텀 저장소를 위한 `{ getItem, setItem, removeItem }` 인터페이스.
- `client.getTokens()` / `client.setTokens(tokens)` — 저장된 `StoredTokenSet`(`{ accessToken, tokenType, expiresAt?, refreshToken?, idToken?, scope? }`)을 읽거나 덮어씁니다.

---

## 2. OIDC + PKCE (`S256`)

```ts
// 1. PKCE S256 인가 URL을 생성하고 { state, nonce, codeVerifier } 저장
const { url, state, nonce, codeVerifier } = await access.createAuthorizeUrl({
  scope: "openid profile email offline_access",
});
window.location.assign(url);

// 2. state/nonce 검증, 인가 코드 교환, ES256 id_token 검증 및 토큰 저장
const { tokens, idTokenClaims } = await access.handleCallback(window.location.href);

// 3. 토큰 갱신, UserInfo 조회, 토큰 폐기 또는 RP-Initiated Logout URL 생성
const refreshed = await access.refreshTokens();
const userInfo = await access.getUserInfo();
await access.revokeToken(refreshed.refresh_token, "refresh_token");

const logoutUrl = access.buildLogoutUrl({
  idTokenHint: tokens.id_token,
  postLogoutRedirectUri: "https://your-app.example.com/",
});
```

`VerifikAccessClient`에서 제공하는 OIDC 메서드:
- `getDiscovery()` — `/.well-known/openid-configuration`을 조회합니다.
- `createAuthorizeUrl(options?)` — `redirectUri`, `scope`, `state`, `nonce`, `codeVerifier`, `prompt`, `loginHint`, `acrValues`, `extraParams`, `saveTransaction`을 지원합니다.
- `handleCallback(callbackUrlOrParams, options?)` — `state`를 검증하고 인가 코드를 교환한 뒤 JWKS로 `id_token`을 검증합니다.
- `exchangeCode({ code, codeVerifier, redirectUri?, clientId?, clientSecret? })` — 저수준 토큰 교환 메서드입니다.
- `refreshTokens(refreshToken?, options?)` — 토큰을 순환 갱신합니다 (`{ persistTokens?, clientId?, clientSecret? }`).
- `revokeToken(token?, tokenTypeHint?)` — `"access_token"` 또는 `"refresh_token"`을 폐기합니다.
- `getUserInfo(accessToken?)` — `/oauth2/userinfo`를 호출합니다.
- `buildLogoutUrl(options?)` — `/oauth2/logout` URL을 생성합니다 (`idTokenHint`, `postLogoutRedirectUri`, `state`).

---

## 3. 오프라인 ES256 JWKS 및 JWT 검증

자동 JWKS 캐싱 및 알 수 없는 `kid` 자동 갱신 기능을 갖춘 Web Crypto(`ES256` / ECDSA P-256)를 사용하여 OIDC `id_token`과 Step-Up `verifik.step_up+jwt` 증명 토큰을 오프라인으로 검증할 수 있습니다.

```ts
import {
  JwksClient,
  verifyJwt,
  verifyIdToken,
  verifyStepUpProofToken,
  computeActionHash,
  decodeJwt,
} from "@verifik/access";

// 클라이언트 인스턴스를 통해 검증 (client.jwks 및 client.issuer 자동 사용)
const idClaims = await access.verifyIdToken(tokens.id_token!);

const stepUpClaims = await access.verifyStepUpProofToken(proofToken, {
  audience: "YOUR_PROJECT_ID",
  expectedActionType: "wire_transfer",
  expectedActionMetadata: { amount: 2500, currency: "USD", beneficiary: "acct_99" },
  expectedSub: "AUTH_USER_ID",
  requiredAcr: "aal2",
  allowSandbox: false, // 기본값 fail-closed: sandbox: true 증명을 403 sandbox_proof_rejected로 거부
});

// 또는 VerifikAccessClient 없이 독립 실행
const jwks = new JwksClient({ jwksUri: "https://api.verifik.co/.well-known/jwks.json" });
const { header, claims } = await verifyJwt(tokens.id_token!, {
  jwksClient: jwks,
  issuer: "https://api.verifik.co",
  audience: "sa_client_YOUR_CLIENT_ID",
});
```

내보내지는 JWT 및 해싱 헬퍼:
- `JwksClient` (`{ jwksUri, cacheTtlMs?, fetch?, crypto? }`)
- `verifyJwt(token, options)` · `client.verifyJwt(token, options?)`
- `verifyIdToken(idToken, options)` · `client.verifyIdToken(idToken, options?)`
- `verifyStepUpProofToken(proofToken, options)` · `client.verifyStepUpProofToken(proofToken, options?)`
- `decodeJwt(token)` — 미검증 헤더/클레임 확인용 헬퍼 (서명 검증 없이 클레임을 신뢰하지 마세요).
- `computeActionHash(actionType, actionMetadata?)` — Verifik 백엔드 Step-Up 엔진과 일치하는 결정론적 정규화 SHA-256 `actionHash`를 계산합니다.

---

## 4. WebAuthn 패스키

```ts
// navigator.credentials.get() 호출 전 조건부 중재(conditional mediation) 기능 감지
const caps = await access.getPasskeyCapabilities();

const authResult = await access.authenticateWithPasskey({
  projectId: "YOUR_PROJECT_ID",
  email: "alex@example.com",
  mediation: caps.conditionalGet ? "conditional" : "optional",
});

// 셀프 서비스 패스키 수명 주기 (로그인된 최종 사용자 액세스 토큰 필요)
// 403 step_up_required 반환 시 stepUpProof(x-step-up-proof 헤더 + 본문으로 전송) 전달
await access.registerPasskey({ deviceName: "MacBook Pro", stepUpProof });
const { rpId, userId, credentials } = await access.listPasskeys();
await access.renamePasskey(credentials[0]._id, "Work Laptop");
await access.deletePasskey(credentials[0]._id, { stepUpProof });
```

- `getPasskeyCapabilities()`는 `PublicKeyCredential.getClientCapabilities()`를 안전하게 래핑하여 `conditionalGet` 등의 기능 플래그를 반환합니다.
- `404` 어설션 실패 시 `authenticateWithPasskey()`는 `safeSignalUnknownCredential(serverRpId, credentialId)`를 호출하여 브라우저/비밀번호 관리자가 오래된 패스키를 정리하도록 합니다.
- 저수준 WebAuthn 헬퍼도 함께 제공됩니다: `parseRequestOptionsFromJSON`, `parseCreationOptionsFromJSON`, `serializeCredential`, `safeSignalAllAcceptedCredentials`, `safeSignalUnknownCredential`.

---

## 5. 5가지 수단 Step-Up 인증 및 `launchStepUp`

5가지 검증 수단(`"totp"`, `"passkey"`, `"face_liveness"`, `"human_id"`, `"kyc"`)을 모두 지원합니다.

```ts
// 1. 운영자 백엔드가 작업 바인딩 챌린지 생성 (운영자 apiKey / 토큰 필요)
const challenge = await access.createChallenge({
  projectId: "YOUR_PROJECT_ID",
  authUserId: "AUTH_USER_ID",
  actionType: "wire_transfer",
  actionMetadata: { amount: 2500, currency: "USD", beneficiary: "acct_99" },
  allowedMethods: ["passkey", "totp", "face_liveness", "human_id", "kyc"],
  returnUrl: "https://your-app.example.com/smart-access-callback",
});

// 2. 방법 A: 호스팅 팝업/리디렉션 UI (validateOrigin으로 postMessage 검증)
const { proofToken } = await access.launchStepUp({
  challengeId: challenge.challengeId,
  mode: "popup",
});

// 2. 방법 B: 직접 API 완료 (최종 사용자 JWT)
const inspected = await access.inspectChallenge(challenge.challengeId);
const passkeyOpts = await access.getPasskeyOptions(challenge.challengeId);
await access.completeChallenge(challenge.challengeId, { method: "totp", code: "123456" });
await access.completeChallenge(challenge.challengeId, { method: "face_liveness", image: selfieDataUrl });
await access.completeChallenge(challenge.challengeId, { method: "human_id", image: selfieDataUrl });
await access.completeChallenge(challenge.challengeId, { method: "kyc", documentNumber: "10000001" });

// 3. 운영자 백엔드가 서버 측에서 증명 검증 (또는 verifyStepUpProofToken으로 오프라인 검증)
const verified = await access.verifyProof({
  proofToken,
  expectedActionType: "wire_transfer",
  expectedActionMetadata: { amount: 2500, currency: "USD", beneficiary: "acct_99" },
  expectedSub: "AUTH_USER_ID",
  allowSandbox: false, // 기본값 fail-closed; 명시적 데모/테스트 백엔드에서만 true 전달
});

// 4. 최종 사용자 셀프 서비스 Step-Up 챌린지 (POST /v3/auth/step-up/self)
const selfChallenge = await access.createSelfChallenge("account.passkey.register");
const selfResult = await access.launchStepUp({ challengeId: selfChallenge.challengeId, mode: "popup" });
await access.registerPasskey({ deviceName: "업무용 키", stepUpProof: selfResult.proofToken });
```

- `createSelfChallenge(actionType, options?, accessToken?)` — 셀프 서비스 작업(`"account.sessions.revoke_all"`, `"account.passkey.register"`, `"account.passkey.delete"`)을 위해 `POST /v3/auth/step-up/self`를 호출합니다.
- `getChallenge(challengeId, operatorToken?)` — 챌린지 상태(`pending`, `completed`, `expired`)와 `sandbox?: boolean`을 폴링합니다.
- **Fail-Closed 샌드박스 가드 (`allowSandbox`):** `verifyStepUpProofToken` 및 `verifyProof`는 기본값 `allowSandbox: false`로 동작하며 `sandbox: true` 증명을 `VerifikAccessError(403, "sandbox_proof_rejected")`로 거부합니다. `StepUpChallengeSummary`, `StepUpInspectResponse`, `StepUpCompleteResponse`, `VerifyStepUpProofResponse` 및 `LaunchStepUpResult`는 모두 `sandbox?: boolean`을 제공합니다.
- **HumanID 생체인식 규칙:** `"human_id"`에서 실시간 셀카(`image` / `faceBase64` / `selfie`) 없이 `humanIdToken`만 전송하는 호출은 거부됩니다(`400:humanid_proof_requires_biometric`).
- 모든 완료 페이로드와 오류 코드는 [Step-Up 인증 수단](/verifik-ko/access/step-up-methods)을 참고하세요.

---

## 6. 셀프 서비스 세션 및 TOTP MFA

로그인된 최종 사용자 토큰(`client`에 저장되어 있거나 마지막 `accessToken` 인수로 전달)이 필요합니다.

### 세션

- `listSessions(query?, accessToken?)` — 호출자의 `AuthSessionRecord` 목록을 조회합니다 (`{ status?, page?, limit?, sort? }`).
- `revokeSession(sessionId, reason?, accessToken?)` — 활성 세션 하나를 취소합니다.
- `revokeAllSessions(options?, accessToken?)` — 활성 세션을 일괄 취소합니다 (`{ excludeCurrent?, excludeSessionId?, reason?, stepUpProof? }`; `stepUpProof`를 `x-step-up-proof` 헤더와 본문으로 전달).

### TOTP MFA

- `getMfaStatus(accessToken?)` — `{ mfaPolicy, mfaEnabled, mfaVerifiedInSession, requiresEnrollment, requiresChallenge, canOptionalEnroll, recoveryCodesRemaining, enrolledAt, lastUsedAt }`를 반환합니다.
- `enrollTotp(accessToken?)` — `{ factorId, secret, otpauthUri, issuer, accountName }`를 반환합니다.
- `confirmTotp(code, accessToken?)` — 등록을 확정하고 세션을 `aal2`로 업그레이드하며 일회용 `recoveryCodes` `10`개를 반환합니다.
- `verifyTotp(code, accessToken?)` — 6자리 TOTP 코드 또는 8자 복구 코드를 검증합니다.
- `disableTotp(code, accessToken?)` — TOTP를 비활성화합니다 (`mfaPolicy === "required"`인 경우 차단됨).
- `regenerateRecoveryCodes(code, accessToken?)` — 새 복구 코드 10개를 발급합니다.

---

## 7. 출처 안전성, 오류 처리 및 Base64URL 유틸리티

- **`VerifikAccessError`:** `status: number`, `code: string`, `message: string`, 선택적 `actionType?: string`(`403:step_up_required` 응답에서 추출) 및 선택적 `details?: unknown`을 포함하는 타입 안전 `Error` 서브클래스입니다.
- **출처 및 리디렉션 안전성:**
  - `validateOrigin(candidate, allowedOrigins)` — 부분 문자열/접두사 스푸핑이나 불투명 `"null"` 출처 없이 `string`, `URL` 또는 `MessageEvent` 출처를 신뢰된 출처와 엄격하게 비교합니다.
  - `normalizeOrigin(input)` — 정규화된 `http:` / `https:` 출처 문자열 또는 `null`을 추출합니다.
  - `isSafeRedirectUrl(candidate, allowedOrigins?)` — 안전한 상대 `/` 경로(`//` 및 `/\` 제외) 또는 `allowedOrigins`와 일치하는 URL만 허용합니다.
- **Base64URL 헬퍼:** `toBase64Url`, `fromBase64Url`, `isUnpaddedBase64Url`, `randomBase64Url`, `sha256Base64Url`.
