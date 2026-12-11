---
id: core
title: 核心 SDK (@verifik/access)
description: 零依赖 TypeScript 客户端，支持 SmartAccess OIDC + PKCE、离线 ES256 JWKS、WebAuthn 通行密钥、5 种方式阶跃认证、自助会话管理与 TOTP MFA
slug: /access/sdks/core
---

# 核心 SDK（`@verifik/access`）

`@verifik/access` 是面向浏览器、Node.js `>= 18` 与 Edge 运行时的零依赖 TypeScript 基础开发包（最小化并 gzip 压缩后约 `9.2 KB`）。所有框架开发包（`@verifik/access-react`、`@verifik/access-nextjs`、`@verifik/access-angular`）均构建于其上。

```bash
npm install @verifik/access
```

---

## 1. 客户端初始化与令牌存储

使用您的 SmartAccess 项目端点与可选的 `StorageAdapter` 配置 `VerifikAccessClient`：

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
  // 默认为 MemoryTokenStore；SessionStorageTokenStore 支持 SSR 安全回退
  storage: new MemoryTokenStore(),
});
```

### 配置项（`VerifikAccessClientConfig`）

| 选项 | 默认值 | 说明 |
| --- | --- | --- |
| `baseUrl` | `"https://api.verifik.co"` | Verifik API 基础 URL |
| `accessAppUrl` | `"https://access.verifik.co"` | 托管 SmartAccess UI 来源地址（用于 `launchStepUp`） |
| `clientId` | — | OAuth 2.0 / OIDC `client_id` |
| `clientSecret` | — | 机密客户端密钥（仅限服务端/BFF 使用；切勿下发到浏览器） |
| `redirectUri` | — | 默认 OAuth 2.0 回调 URL |
| `issuer` | `baseUrl` | JWT 校验时预期的 OIDC `iss` 声明 |
| `apiKey` | — | 可选的管理员 JWT，用于服务端调用 `createChallenge`、`getChallenge` 与 `verifyProof` |
| `fetch` | `globalThis.fetch` | 自定义 `fetch` 实现 |
| `storage` | `new MemoryTokenStore()` | 实现 `StorageAdapter` 接口（`getItem`、`setItem`、`removeItem`） |
| `storagePrefix` | `"verifik:access:"` | `storage` 中的键名前缀 |
| `jwksCacheTtlMs` | `300_000` | `JwksClient` 的缓存有效期（毫秒） |
| `crypto` | `globalThis.crypto` | 自定义 Web Crypto 实现 |

### 存储适配器与令牌辅助方法

- `MemoryTokenStore` — 基于内存的 `Map`（默认值；可最大程度避免 XSS 持久化窃取令牌）。
- `SessionStorageTokenStore` — 支持 SSR 安全回退的 `sessionStorage` 封装；当 `sessionStorage` 不可用时自动回退至内存存储。
- `StorageAdapter` — 自定义存储需实现的 `{ getItem, setItem, removeItem }` 接口。
- `client.getTokens()` / `client.setTokens(tokens)` — 读取或覆盖已存储的 `StoredTokenSet`（`{ accessToken, tokenType, expiresAt?, refreshToken?, idToken?, scope? }`）。

---

## 2. OIDC + PKCE（`S256`）

```ts
// 1. 生成 PKCE S256 授权 URL 并持久化 { state, nonce, codeVerifier }
const { url, state, nonce, codeVerifier } = await access.createAuthorizeUrl({
  scope: "openid profile email offline_access",
});
window.location.assign(url);

// 2. 校验 state/nonce、换取令牌、验证 ES256 id_token 并存储令牌
const { tokens, idTokenClaims } = await access.handleCallback(window.location.href);

// 3. 刷新令牌、获取 UserInfo、吊销令牌或构建 RP 发起的登出 URL
const refreshed = await access.refreshTokens();
const userInfo = await access.getUserInfo();
await access.revokeToken(refreshed.refresh_token, "refresh_token");

const logoutUrl = access.buildLogoutUrl({
  idTokenHint: tokens.id_token,
  postLogoutRedirectUri: "https://your-app.example.com/",
});
```

`VerifikAccessClient` 提供的 OIDC 方法：
- `getDiscovery()` — 获取 `/.well-known/openid-configuration`。
- `createAuthorizeUrl(options?)` — 支持 `redirectUri`、`scope`、`state`、`nonce`、`codeVerifier`、`prompt`、`loginHint`、`acrValues`、`extraParams`、`saveTransaction`。
- `handleCallback(callbackUrlOrParams, options?)` — 校验 `state`、使用授权码换取令牌并通过 JWKS 验证 `id_token`。
- `exchangeCode({ code, codeVerifier, redirectUri?, clientId?, clientSecret? })` — 底层授权码换取令牌调用。
- `refreshTokens(refreshToken?, options?)` — 轮换令牌（`{ persistTokens?, clientId?, clientSecret? }`）。
- `revokeToken(token?, tokenTypeHint?)` — 吊销 `"access_token"` 或 `"refresh_token"`。
- `getUserInfo(accessToken?)` — 调用 `/oauth2/userinfo`。
- `buildLogoutUrl(options?)` — 构建 `/oauth2/logout` URL（`idTokenHint`、`postLogoutRedirectUri`、`state`）。

---

## 3. 离线 ES256 JWKS 与 JWT 校验

使用 Web Crypto（`ES256` / ECDSA P-256）离线校验 OIDC `id_token` 与阶跃认证 `verifik.step_up+jwt` 证明令牌，内置 JWKS 自动缓存及遇到未知 `kid` 时的自动刷新机制：

```ts
import {
  JwksClient,
  verifyJwt,
  verifyIdToken,
  verifyStepUpProofToken,
  computeActionHash,
  decodeJwt,
} from "@verifik/access";

// 通过客户端实例校验（自动复用 client.jwks 与 client.issuer）
const idClaims = await access.verifyIdToken(tokens.id_token!);

const stepUpClaims = await access.verifyStepUpProofToken(proofToken, {
  audience: "YOUR_PROJECT_ID",
  expectedActionType: "wire_transfer",
  expectedActionMetadata: { amount: 2500, currency: "USD", beneficiary: "acct_99" },
  expectedSub: "AUTH_USER_ID",
  requiredAcr: "aal2",
  allowSandbox: false, // 默认失败关闭：遇到 sandbox: true 证明时返回 403 sandbox_proof_rejected
});

// 亦可不依赖 VerifikAccessClient 独立使用
const jwks = new JwksClient({ jwksUri: "https://api.verifik.co/.well-known/jwks.json" });
const { header, claims } = await verifyJwt(tokens.id_token!, {
  jwksClient: jwks,
  issuer: "https://api.verifik.co",
  audience: "sa_client_YOUR_CLIENT_ID",
});
```

导出的 JWT 与哈希辅助工具：
- `JwksClient`（`{ jwksUri, cacheTtlMs?, fetch?, crypto? }`）
- `verifyJwt(token, options)` · `client.verifyJwt(token, options?)`
- `verifyIdToken(idToken, options)` · `client.verifyIdToken(idToken, options?)`
- `verifyStepUpProofToken(proofToken, options)` · `client.verifyStepUpProofToken(proofToken, options?)`
- `decodeJwt(token)` — 未经签名校验的头部/声明检查辅助函数（切勿在未验证签名前信任其中的声明）。
- `computeActionHash(actionType, actionMetadata?)` — 生成与 Verifik 后端阶跃引擎完全一致的规范化 SHA-256 `actionHash`。

---

## 4. WebAuthn 通行密钥

```ts
// 在调用 navigator.credentials.get() 前检测条件式自动填充能力
const caps = await access.getPasskeyCapabilities();

const authResult = await access.authenticateWithPasskey({
  projectId: "YOUR_PROJECT_ID",
  email: "alex@example.com",
  mediation: caps.conditionalGet ? "conditional" : "optional",
});

// 自助通行密钥生命周期管理（需使用已登录终端用户的访问令牌）
// 当返回 403 step_up_required 时传入 stepUpProof（同时通过 x-step-up-proof 请求头与请求体发送）
await access.registerPasskey({ deviceName: "MacBook Pro", stepUpProof });
const { rpId, userId, credentials } = await access.listPasskeys();
await access.renamePasskey(credentials[0]._id, "Work Laptop");
await access.deletePasskey(credentials[0]._id, { stepUpProof });
```

- `getPasskeyCapabilities()` 安全封装了 `PublicKeyCredential.getClientCapabilities()`，并返回 `conditionalGet` 等能力标记。
- 当断言遭遇 `404` 失败时，`authenticateWithPasskey()` 会调用 `safeSignalUnknownCredential(serverRpId, credentialId)`，通知浏览器或密码管理器清理已失效的通行密钥。
- 同时导出底层 WebAuthn 辅助函数：`parseRequestOptionsFromJSON`、`parseCreationOptionsFromJSON`、`serializeCredential`、`safeSignalAllAcceptedCredentials`、`safeSignalUnknownCredential`。

---

## 5. 5 种方式阶跃认证与 `launchStepUp`

全面支持全部 5 种验证方式（`"totp"`、`"passkey"`、`"face_liveness"`、`"human_id"`、`"kyc"`）：

```ts
// 1. 业务后端创建操作绑定质询（需提供管理员 apiKey / 令牌）
const challenge = await access.createChallenge({
  projectId: "YOUR_PROJECT_ID",
  authUserId: "AUTH_USER_ID",
  actionType: "wire_transfer",
  actionMetadata: { amount: 2500, currency: "USD", beneficiary: "acct_99" },
  allowedMethods: ["passkey", "totp", "face_liveness", "human_id", "kyc"],
  returnUrl: "https://your-app.example.com/smart-access-callback",
});

// 2. 方式 A：托管弹窗/重定向 UI（通过 validateOrigin 校验 postMessage 来源）
const { proofToken } = await access.launchStepUp({
  challengeId: challenge.challengeId,
  mode: "popup",
});

// 2. 方式 B：直接调用 API 完成（终端用户 JWT）
const inspected = await access.inspectChallenge(challenge.challengeId);
const passkeyOpts = await access.getPasskeyOptions(challenge.challengeId);
await access.completeChallenge(challenge.challengeId, { method: "totp", code: "123456" });
await access.completeChallenge(challenge.challengeId, { method: "face_liveness", image: selfieDataUrl });
await access.completeChallenge(challenge.challengeId, { method: "human_id", image: selfieDataUrl });
await access.completeChallenge(challenge.challengeId, { method: "kyc", documentNumber: "10000001" });

// 3. 业务后端校验凭证（服务端校验或使用 verifyStepUpProofToken 离线校验）
const verified = await access.verifyProof({
  proofToken,
  expectedActionType: "wire_transfer",
  expectedActionMetadata: { amount: 2500, currency: "USD", beneficiary: "acct_99" },
  expectedSub: "AUTH_USER_ID",
  allowSandbox: false, // 默认失败关闭；仅在显式演示/测试后端中传入 true
});

// 4. 终端用户自助阶跃质询 (POST /v3/auth/step-up/self)
const selfChallenge = await access.createSelfChallenge("account.passkey.register");
const selfResult = await access.launchStepUp({ challengeId: selfChallenge.challengeId, mode: "popup" });
await access.registerPasskey({ deviceName: "办公密钥", stepUpProof: selfResult.proofToken });
```

- `createSelfChallenge(actionType, options?, accessToken?)` — 为自助操作（`"account.sessions.revoke_all"`、`"account.passkey.register"`、`"account.passkey.delete"`）调用 `POST /v3/auth/step-up/self`。
- `getChallenge(challengeId, operatorToken?)` — 轮询质询状态（`pending`、`completed`、`expired`）与 `sandbox?: boolean`。
- **失败关闭沙盒保护（`allowSandbox`）：** `verifyStepUpProofToken` 与 `verifyProof` 默认使用 `allowSandbox: false`，会通过 `VerifikAccessError(403, "sandbox_proof_rejected")` 拒绝 `sandbox: true` 的证明。`StepUpChallengeSummary`、`StepUpInspectResponse`、`StepUpCompleteResponse`、`VerifyStepUpProofResponse` 与 `LaunchStepUpResult` 均包含 `sandbox?: boolean`。
- **HumanID 生物识别规则：** 在 `"human_id"` 模式下，不允许在不提供实时自拍（`image` / `faceBase64` / `selfie`）的情况下仅传 `humanIdToken`（`400:humanid_proof_requires_biometric`）。
- 每种方式的请求体与错误码详情请参阅 [阶跃验证方式](/verifik-zh/access/step-up-methods/)。

---

## 6. 自助会话管理与 TOTP MFA

需要提供已登录终端用户令牌（已存储在 `client` 中，或作为最后一个 `accessToken` 参数传入）：

### 会话管理

- `listSessions(query?, accessToken?)` — 列出当前调用者的 `AuthSessionRecord`（`{ status?, page?, limit?, sort? }`）。
- `revokeSession(sessionId, reason?, accessToken?)` — 吊销单个活跃会话。
- `revokeAllSessions(options?, accessToken?)` — 批量吊销活跃会话（`{ excludeCurrent?, excludeSessionId?, reason?, stepUpProof? }`；通过 `x-step-up-proof` 请求头与请求体发送 `stepUpProof`）。

### TOTP MFA

- `getMfaStatus(accessToken?)` — 返回 `{ mfaPolicy, mfaEnabled, mfaVerifiedInSession, requiresEnrollment, requiresChallenge, canOptionalEnroll, recoveryCodesRemaining, enrolledAt, lastUsedAt }`。
- `enrollTotp(accessToken?)` — 返回 `{ factorId, secret, otpauthUri, issuer, accountName }`。
- `confirmTotp(code, accessToken?)` — 确认绑定、将会话升级为 `aal2`，并返回 `10` 个一次性 `recoveryCodes`。
- `verifyTotp(code, accessToken?)` — 验证 6 位 TOTP 动态码或 8 位恢复码。
- `disableTotp(code, accessToken?)` — 停用 TOTP（若 `mfaPolicy === "required"` 则会被拦截）。
- `regenerateRecoveryCodes(code, accessToken?)` — 重新签发 10 个全新恢复码。

---

## 7. 来源安全、错误处理与 Base64URL 工具

- **`VerifikAccessError`：** 带类型定义的 `Error` 子类，包含 `status: number`、`code: string`、`message: string`、可选的 `actionType?: string`（从 `403:step_up_required` 响应中提取）以及可选的 `details?: unknown`。
- **来源与重定向安全：**
  - `validateOrigin(candidate, allowedOrigins)` — 严格比对 `string`、`URL` 或 `MessageEvent` 的来源与可信来源列表，杜绝子串/前缀欺骗及不透明 `"null"` 来源。
  - `normalizeOrigin(input)` — 提取规范化的 `http:` / `https:` 来源字符串，无效则返回 `null`。
  - `isSafeRedirectUrl(candidate, allowedOrigins?)` — 仅放行安全的相对路径 `/`（禁止 `//` 或 `/\`）或匹配 `allowedOrigins` 的完整 URL。
- **Base64URL 辅助函数：** `toBase64Url`、`fromBase64Url`、`isUnpaddedBase64Url`、`randomBase64Url`、`sha256Base64Url`。
