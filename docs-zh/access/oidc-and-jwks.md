---
id: oidc-and-jwks
title: OAuth 2.0 / OIDC 与 ES256 JWKS
sidebar_label: "OAuth 2.0 / OIDC 与 ES256 JWKS"
description: 将 SmartAccess 作为符合标准的 OpenID Connect 提供商进行集成，支持 ES256 非对称 JWT 签名、PKCE S256 与刷新令牌轮换
slug: /access/oidc-and-jwks
---

# OAuth 2.0 / OIDC 与 ES256 JWKS

SmartAccess 可作为完全符合标准的 **OAuth 2.0 / OpenID Connect（OIDC）提供商**运行，使任意 Web、移动端或后端应用（NextAuth、Auth.js、Auth0/Okta 联邦、Passport、Spring Security 或自定义客户端）都能通过 Verifik 完成用户认证，并使用 JWKS 离线校验非对称 **ES256**（`P-256`）ID 令牌。

---

## 发现端点与公钥集（JWKS）

所有 SmartAccess OIDC 集成均从标准 OpenID 发现文档与轮换的 ES256 JSON Web 密钥集开始：

| 端点 | 方法 | 说明 |
| --- | --- | --- |
| `/.well-known/openid-configuration` | `GET` | 标准 OIDC 发现元数据（亦可通过 `/v3/oidc/.well-known/openid-configuration` 访问） |
| `/.well-known/jwks.json` | `GET` | 公开的 EC（`P-256`，`alg: "ES256"`）签名公钥（亦可通过 `/v3/oidc/.well-known/jwks.json` 访问） |

```bash
curl -s https://api.verifik.co/.well-known/openid-configuration | jq .
```

### 使用 JWKS 校验 ID 令牌（Node.js）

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
  // payload.amr -> 例如 ["ema", "otp"] 或 ["hwk", "uv"]
  // payload.acr -> "aal1" 或 "aal2"
  return payload;
}
```

---

## 授权码 + PKCE（`S256`）流程

无论对于公开的 SPA/移动应用，还是机密的服务端客户端，系统**默认强制启用** PKCE（`code_challenge_method=S256`，`requirePkce: true`）。

### 1. 将用户重定向至 `/oauth2/authorize`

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

SmartAccess 会将用户重定向至托管登录界面（`access.verifik.co/sign-in/<projectId>?oidc_req=<requestId>`）。用户完成认证（以及任何必需的 TOTP MFA 或生物识别阶跃验证）后，登录界面会通过以下端点完成授权：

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

> 若 `mfaPolicy` 设为 `"required"`，或用户已注册 TOTP MFA 但尚未完成第二认证因素（`mfaPending: true`），`/oauth2/authorize/complete` 将拒绝请求并返回 **`403`（`mfa_required`）**，直到 TOTP 验证将会话升级为 `acr: "aal2"`。

成功后，浏览器将重定向回 `redirect_uri?code=<AUTH_CODE>&state=<STATE>`。

---

### 2. 使用授权码换取令牌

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

**响应：**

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

### 3. 刷新令牌与重用检测

当授予了 `offline_access` 权限范围时，可使用刷新令牌换取一组全新的令牌对：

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

每次刷新调用都会**轮换**刷新令牌，并将上一个令牌标记为已消费。若检测到已被轮换的旧刷新令牌遭重放使用，SmartAccess 将自动**吊销整个刷新令牌家族及其关联的 `AuthSession`**，以遏制令牌窃取风险。

---

## 标准 OIDC 配套端点

| 端点 | 方法 | 认证方式 | 用途 |
| --- | --- | --- | --- |
| `/oauth2/userinfo` | `GET`、`POST` | `Authorization: Bearer <access_token>` | 返回受令牌作用域限制的标准 OIDC 声明（`sub`、`email`、`email_verified`、`phone_number`、`phone_number_verified`、`name`） |
| `/oauth2/introspect` | `POST` | 客户端凭据 | RFC 7662 令牌自省（`{ active, sub, scope, exp, sid, amr, acr }`） |
| `/oauth2/revoke` | `POST` | 客户端凭据 | RFC 7009 令牌吊销（吊销刷新令牌家族及绑定的 `AuthSession`） |
| `/oauth2/logout` | `GET`、`POST` | `id_token_hint` + `post_logout_redirect_uri` | RP 发起的登出 —— 吊销 `AuthSession` 并重定向至已注册的 `postLogoutRedirectUris` 地址之一 |

所有 `/oauth2/*` 路由均同时提供 `/v3/oauth2/*` 别名。

---

## 管理员 OAuth 客户端与 JWKS 管理

您可以在 **SmartAccess 项目详情**页面中可视化管理各项目的 OIDC 设置，或使用具有 `smartAccess:read` / `smartAccess:update` 权限的管理员 JWT 以编程方式管理：

| 端点 | 方法 | 说明 |
| --- | --- | --- |
| `/v3/oidc/clients/:projectFlowId` | `GET` | 获取 OIDC 配置（`clientId`、`redirectUris`、`postLogoutRedirectUris`、`allowedScopes`、`requirePkce`、发现端点与 JWKS URL） |
| `/v3/oidc/clients/:projectFlowId` | `PUT` | 启用/停用 OIDC，更新 `redirectUris`、`postLogoutRedirectUris`、`allowedScopes`、`requirePkce`、`idTokenTtlSeconds`、`refreshTokenTtlSeconds` |
| `/v3/oidc/clients/:projectFlowId/rotate-secret` | `POST` | 生成或轮换机密客户端的 `client_secret`（明文仅返回一次；静态存储时使用 SHA-256 哈希） |
| `/v3/oidc/jwks/rotate` | `POST` | 生成新的活跃 ES256 签名密钥，并在过渡重叠窗口期内继续在 `/.well-known/jwks.json` 中保留旧公钥 |
