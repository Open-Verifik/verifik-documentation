---
id: oidc-and-jwks
title: OAuth 2.0 / OIDC 및 ES256 JWKS
sidebar_label: "OAuth 2.0 / OIDC 및 ES256 JWKS"
description: ES256 비대칭 JWT 서명, PKCE S256 및 리프레시 토큰 순환을 지원하는 표준 준수 OpenID Connect 공급자로 SmartAccess를 통합하세요
slug: /access/oidc-and-jwks
---

# OAuth 2.0 / OIDC 및 ES256 JWKS

SmartAccess는 표준을 준수하는 **OAuth 2.0 / OpenID Connect(OIDC) 공급자**로 동작하므로, 모든 웹·모바일·백엔드 애플리케이션(NextAuth, Auth.js, Auth0/Okta 연동, Passport, Spring Security 또는 커스텀 클라이언트)에서 Verifik으로 사용자를 인증하고 JWKS를 통해 비대칭 **ES256**(`P-256`) ID 토큰을 오프라인으로 검증할 수 있습니다.

---

## 디스커버리 및 공개 키 (JWKS)

모든 SmartAccess OIDC 연동은 표준 OpenID 디스커버리 문서와 순환형 ES256 JSON Web Key Set(JWKS)에서 시작합니다.

| 엔드포인트 | 메서드 | 설명 |
| --- | --- | --- |
| `/.well-known/openid-configuration` | `GET` | 표준 OIDC 디스커버리 메타데이터(`/v3/oidc/.well-known/openid-configuration`에서도 제공) |
| `/.well-known/jwks.json` | `GET` | 공개 EC(`P-256`, `alg: "ES256"`) 서명 키(`/v3/oidc/.well-known/jwks.json`에서도 제공) |

```bash
curl -s https://api.verifik.co/.well-known/openid-configuration | jq .
```

### JWKS로 ID 토큰 검증하기 (Node.js)

```js
import { createRemoteJWKSet, jwtVerify } from "jose";

const JWKS = createRemoteJWKSet(new URL("https://api.verifik.co/.well-known/jwks.json"));

export async function verifySmartAccessIdToken(idToken, expectedClientId) {
  const { payload } = await jwtVerify(idToken, JWKS, {
    issuer: "https://api.verifik.co",
    audience: expectedClientId,
    algorithms: ["ES256"],
  });

  // payload.sub -> AuthUser ID
  // payload.amr -> 예: ["ema", "otp"] 또는 ["hwk", "uv"]
  // payload.acr -> "aal1" 또는 "aal2"
  return payload;
}
```

---

## PKCE(`S256`)를 사용한 Authorization Code 플로우

공개 SPA/모바일 앱과 기밀 서버 클라이언트 모두에서 PKCE(`code_challenge_method=S256`)가 **기본적으로 강제**(`requirePkce: true`)됩니다.

### 1. 사용자를 `/oauth2/authorize`로 리디렉션

```http
GET https://api.verifik.co/oauth2/authorize
  ?response_type=code
  &client_id=sa_client_YOUR_CLIENT_ID
  &redirect_uri=https://yourapp.com/callback
  &scope=openid%20profile%20email%20offline_access
  &state=RANDOM_CSRF_STATE
  &nonce=RANDOM_OIDC_NONCE
  &code_challenge=BASE64URL_SHA256_VERIFIER
  &code_challenge_method=S256
```

SmartAccess는 사용자를 호스팅 SmartAccess 로그인 UI(`access.verifik.co/sign-in/<projectId>?oidc_req=<requestId>`)로 리디렉션합니다. 사용자가 인증(및 필요한 경우 TOTP MFA 또는 생체인식 Step-Up)을 완료하면 로그인 UI가 다음 엔드포인트를 통해 인가를 완료합니다.

```http
POST https://api.verifik.co/oauth2/authorize/complete
Authorization: Bearer <END_USER_SESSION_JWT>
Content-Type: application/json
```

```json
{
  "requestId": "OIDC_REQUEST_ID"
}
```

> `mfaPolicy`가 `"required"`이거나 사용자가 TOTP MFA를 등록했지만 아직 2단계를 완료하지 않은 경우(`mfaPending: true`), `/oauth2/authorize/complete`는 TOTP 검증으로 세션이 `acr: "aal2"`로 업그레이드될 때까지 <strong>`403` (`mfa_required`)</strong>을 반환하며 거부합니다.

성공 시 브라우저는 `redirect_uri?code=<AUTH_CODE>&state=<STATE>`로 리디렉션됩니다.

---

### 2. 인가 코드를 토큰으로 교환

```http
POST https://api.verifik.co/oauth2/token
Content-Type: application/json
```

```json
{
  "grant_type": "authorization_code",
  "client_id": "sa_client_YOUR_CLIENT_ID",
  "client_secret": "sa_secret_OPTIONAL_FOR_PUBLIC_CLIENTS",
  "code": "AUTHORIZATION_CODE",
  "redirect_uri": "https://yourapp.com/callback",
  "code_verifier": "ORIGINAL_PKCE_CODE_VERIFIER"
}
```

**응답:**

```json
{
  "access_token": "<ES256_ACCESS_JWT>",
  "token_type": "Bearer",
  "expires_in": 900,
  "id_token": "<ES256_ID_JWT>",
  "refresh_token": "<OPAQUE_ROTATING_REFRESH_TOKEN>",
  "scope": "openid profile email offline_access"
}
```

---

### 3. 리프레시 토큰 및 재사용 탐지

`offline_access`가 부여된 경우 리프레시 토큰을 새 토큰 쌍으로 교환할 수 있습니다.

```http
POST https://api.verifik.co/oauth2/token
Content-Type: application/json
```

```json
{
  "grant_type": "refresh_token",
  "client_id": "sa_client_YOUR_CLIENT_ID",
  "refresh_token": "<CURRENT_REFRESH_TOKEN>"
}
```

모든 갱신 호출은 리프레시 토큰을 <strong>순환(rotate)</strong>하고 이전 토큰을 사용 완료로 표시합니다. 이미 순환된 리프레시 토큰이 다시 재생(replay)되면 SmartAccess는 토큰 탈취를 차단하기 위해 **전체 리프레시 토큰 패밀리와 연결된 `AuthSession`을 자동으로 취소**합니다.

---

## 표준 OIDC 지원 엔드포인트

| 엔드포인트 | 메서드 | 인증 | 용도 |
| --- | --- | --- | --- |
| `/oauth2/userinfo` | `GET`, `POST` | `Authorization: Bearer <access_token>` | 토큰 범위 내의 표준 OIDC 클레임(`sub`, `email`, `email_verified`, `phone_number`, `phone_number_verified`, `name`)을 반환합니다 |
| `/oauth2/introspect` | `POST` | 클라이언트 자격 증명 | RFC 7662 토큰 인트로스펙션 (`{ active, sub, scope, exp, sid, amr, acr }`) |
| `/oauth2/revoke` | `POST` | 클라이언트 자격 증명 | RFC 7009 토큰 폐기(리프레시 토큰 패밀리 및 바인딩된 `AuthSession` 취소) |
| `/oauth2/logout` | `GET`, `POST` | `id_token_hint` + `post_logout_redirect_uri` | RP-Initiated Logout — `AuthSession`을 취소하고 등록된 `postLogoutRedirectUris` 항목으로 리디렉션합니다 |

모든 `/oauth2/*` 경로에는 `/v3/oauth2/*` 별칭도 제공됩니다.

---

## 운영자 OAuth 클라이언트 및 JWKS 관리

**SmartAccess Project Detail** 페이지에서 시각적으로 관리하거나, 운영자 JWT(`smartAccess:read` / `smartAccess:update`)를 사용하여 프로그래밍 방식으로 프로젝트별 OIDC 설정을 관리할 수 있습니다.

| 엔드포인트 | 메서드 | 설명 |
| --- | --- | --- |
| `/v3/oidc/clients/:projectFlowId` | `GET` | OIDC 구성(`clientId`, `redirectUris`, `postLogoutRedirectUris`, `allowedScopes`, `requirePkce`, 디스커버리 및 JWKS URL) 조회 |
| `/v3/oidc/clients/:projectFlowId` | `PUT` | OIDC 활성화/비활성화, `redirectUris`, `postLogoutRedirectUris`, `allowedScopes`, `requirePkce`, `idTokenTtlSeconds`, `refreshTokenTtlSeconds` 업데이트 |
| `/v3/oidc/clients/:projectFlowId/rotate-secret` | `POST` | 기밀 `client_secret` 생성 또는 순환(한 번만 반환되며, 저장 시 SHA-256 해시 처리됨) |
| `/v3/oidc/jwks/rotate` | `POST` | 전환 유예 기간 동안 이전 키를 `/.well-known/jwks.json`에 유지한 채 새 활성 ES256 서명 키 생성 |
