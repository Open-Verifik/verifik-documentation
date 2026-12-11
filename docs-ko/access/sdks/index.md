---
id: index
title: SmartAccess SDK
description: SmartAccess OIDC + PKCE, ES256 JWKS, WebAuthn 패스키, 5가지 수단 Step-Up 인증, 세션 및 TOTP MFA를 위한 공식 무의존성 TypeScript SDK 및 프레임워크 통합 가이드
slug: /access/sdks
---

# SmartAccess SDK (`@verifik/access*`)

모듈형 npm 패키지를 사용하여 SmartAccess 비밀번호 없는 인증, FIDO2/WebAuthn 패스키, 작업 바인딩 5가지 수단 Step-Up 인증, 셀프 서비스 세션 관리, RFC 6238 TOTP MFA를 손쉽게 통합하세요.

## 패키지 비교 매트릭스

| 패키지 | 런타임 및 피어 요구 사항 | 주요 기능 | 가이드 |
| --- | --- | --- | --- |
| [`@verifik/access`](/verifik-ko/access/sdks/core) | 브라우저, Node.js `>= 18`, Edge (런타임 의존성 `0`개) | `VerifikAccessClient`, OIDC + PKCE (`S256`), 오프라인 ES256 JWKS, 패스키 + `conditionalGet`, 5가지 수단 Step-Up + `launchStepUp`, 세션, TOTP MFA, `validateOrigin` | [Core SDK →](/verifik-ko/access/sdks/core) |
| [`@verifik/access-react`](/verifik-ko/access/sdks/react) | React `>= 18.0.0` (18 / 19) | `VerifikAccessProvider`, `useVerifikAuth()`, `useStepUp()`, `usePasskeys()`, `useSessions()`, `SignInButton`, `StepUpGuard` | [React SDK →](/verifik-ko/access/sdks/react) |
| [`@verifik/access-nextjs`](/verifik-ko/access/sdks/nextjs) | Next.js `>= 14.0.0` App Router & Edge | BFF `createVerifikAuthHandlers`, Edge `createVerifikMiddleware`, `getServerSession`, `requireStepUp`, `__Host-` AES-GCM 봉인 쿠키, CSRF 검증 | [Next.js SDK →](/verifik-ko/access/sdks/nextjs) |
| [`@verifik/access-angular`](/verifik-ko/access/sdks/angular) | Angular `>= 17.0.0` Standalone & Signals | `provideVerifikAccess`, `VERIFIK_ACCESS_CONFIG`, 시그널 기반 `VerifikAccessService`, `verifikAuthGuard`, `verifikStepUpGuard`, `verifikAuthInterceptor` | [Angular SDK →](/verifik-ko/access/sdks/angular) |

---

## 보안 및 번들 주요 특징

- **약 `9.2 KB` (Minify + Gzip) 코어 번들:** `@verifik/access`는 **런타임 의존성이 전혀 없이**(`9,194`바이트 gzipped ESM 번들) 브라우저, Node.js 18+, Edge 환경에서 표준 Web Crypto(`crypto.subtle` ECDSA P-256)와 `fetch`만으로 동작합니다.
- **표준 준수 OIDC + PKCE (`S256`):** 자동 `state`, `nonce`, `S256` `code_verifier` 수명 주기 관리와 더불어 `id_token` 및 `verifik.step_up+jwt` 증명 토큰에 대한 오프라인 **ES256** (`P-256`) JWKS 서명 검증을 제공합니다.
- **엄격한 출처(Origin) 및 리디렉션 위생:** 내장된 `validateOrigin`과 `isSafeRedirectUrl`이 `postMessage` 출처 스푸핑과 오픈 리디렉션을 차단하며, `@verifik/access-nextjs`는 `__Host-` `HttpOnly; SameSite=Lax; Secure` AES-GCM 쿠키에 세션을 봉인하고 CSRF `Origin` / `Sec-Fetch-Site` 검증을 수행합니다. `@verifik/access-angular`는 상대 `/` 경로와 검증된 `apiOrigins`에만 Bearer 토큰을 첨부합니다.
- **WebAuthn Level 3 + Signal API 지원:** `PublicKeyCredential.getClientCapabilities()` (`conditionalGet`), Base64URL 폴백을 포함한 `parseRequestOptionsFromJSON` / `parseCreationOptionsFromJSON`, 그리고 서버가 반환한 `rpId`를 사용한 `signalUnknownCredential` / `signalAllAcceptedCredentials` 비밀번호 관리자 자동 동기화를 지원합니다.

---

## 설치 빠른 시작

### Core TypeScript / JavaScript (`@verifik/access`)

```bash
npm install @verifik/access
```

### React (`@verifik/access-react`)

```bash
npm install @verifik/access @verifik/access-react
```

### Next.js App Router & Edge (`@verifik/access-nextjs`)

```bash
npm install @verifik/access @verifik/access-nextjs
```

### Angular 17+ Standalone (`@verifik/access-angular`)

```bash
npm install @verifik/access @verifik/access-angular
```

---

## SDK 가이드 선택

- **[Core SDK (`@verifik/access`)](/verifik-ko/access/sdks/core)** — 클라이언트 초기화, OIDC + PKCE (`S256`), 오프라인 ES256 JWKS, 패스키, 5가지 수단 Step-Up 인증, 셀프 서비스 세션 및 TOTP MFA, `validateOrigin`, `VerifikAccessError`, `StorageAdapter` 저장소.
- **[React SDK (`@verifik/access-react`)](/verifik-ko/access/sdks/react)** — Context 공급자, 인증/Step-Up/패스키/세션 훅, `SignInButton`, `StepUpGuard`.
- **[Next.js SDK (`@verifik/access-nextjs`)](/verifik-ko/access/sdks/nextjs)** — BFF 라우트 핸들러, Edge 미들웨어, 서버 세션 헬퍼, AES-GCM `__Host-` 봉인 쿠키, CSRF 및 오픈 리디렉션 방어.
- **[Angular SDK (`@verifik/access-angular`)](/verifik-ko/access/sdks/angular)** — `provideVerifikAccess`, 시그널 기반 `VerifikAccessService`, 함수형 인증 및 Step-Up 가드, 출처 제한 `verifikAuthInterceptor`.

저수준 REST 엔드포인트나 비-JS 언어 연동이 필요하신가요? [Access API](/verifik-ko/access), [OIDC 및 ES256 JWKS](/verifik-ko/access/oidc-and-jwks), [GA Step-Up 인증 API](/verifik-ko/access/step-up-authentication), [호스팅 보안 포털](/verifik-ko/access/security-portal)을 참고하세요.
