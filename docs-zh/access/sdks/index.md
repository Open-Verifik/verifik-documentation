---
id: index
title: SmartAccess SDK 开发包
description: 官方零依赖 TypeScript SDK 及主流框架集成，支持 SmartAccess OIDC + PKCE、ES256 JWKS、WebAuthn 通行密钥、5 种方式阶跃认证、会话管理与 TOTP MFA
slug: /access/sdks
---

# SmartAccess SDK（`@verifik/access*`）

使用我们的模块化 npm 开发包，快速集成 SmartAccess 无密码认证、FIDO2/WebAuthn 通行密钥、绑定操作的 5 种方式阶跃认证（Step-Up Auth）、自助会话管理以及 RFC 6238 TOTP MFA。

## 开发包对比矩阵

| 开发包 | 运行时与依赖要求 | 核心能力 | 指南 |
| --- | --- | --- | --- |
| [`@verifik/access`](/verifik-zh/access/sdks/core/) | 浏览器、Node.js `>= 18`、Edge（`0` 运行时依赖） | `VerifikAccessClient`、OIDC + PKCE（`S256`）、离线 ES256 JWKS、通行密钥 + `conditionalGet`、5 种方式阶跃认证 + `launchStepUp`、会话、TOTP MFA、`validateOrigin` | [核心 SDK →](/verifik-zh/access/sdks/core/) |
| [`@verifik/access-react`](/verifik-zh/access/sdks/react/) | React `>= 18.0.0`（支持 18 / 19） | `VerifikAccessProvider`、`useVerifikAuth()`、`useStepUp()`、`usePasskeys()`、`useSessions()`、`SignInButton`、`StepUpGuard` | [React SDK →](/verifik-zh/access/sdks/react/) |
| [`@verifik/access-nextjs`](/verifik-zh/access/sdks/nextjs/) | Next.js `>= 14.0.0` App Router 与 Edge | BFF `createVerifikAuthHandlers`、Edge `createVerifikMiddleware`、`getServerSession`、`requireStepUp`、`__Host-` AES-GCM 加密密封 Cookie、CSRF 校验 | [Next.js SDK →](/verifik-zh/access/sdks/nextjs/) |
| [`@verifik/access-angular`](/verifik-zh/access/sdks/angular/) | Angular `>= 17.0.0` Standalone 与 Signals | `provideVerifikAccess`、`VERIFIK_ACCESS_CONFIG`、基于 Signal 的 `VerifikAccessService`、`verifikAuthGuard`、`verifikStepUpGuard`、`verifikAuthInterceptor` | [Angular SDK →](/verifik-zh/access/sdks/angular/) |

---

## 安全与体积亮点

- **压缩后仅约 `9.2 KB` 的核心包：** `@verifik/access` **零运行时依赖**（ESM 产物压缩 + gzip 后 `9,194` 字节），完全基于标准 Web Crypto（`crypto.subtle` ECDSA P-256）与 `fetch`，可在浏览器、Node.js 18+ 及 Edge 运行时无缝运行。
- **符合标准的 OIDC + PKCE（`S256`）：** 自动管理 `state`、`nonce` 与 `S256` `code_verifier` 生命周期，并支持通过离线 **ES256**（`P-256`）JWKS 验证 `id_token` 与 `verifik.step_up+jwt` 证明令牌的签名。
- **严格的来源与重定向防护：** 内置 `validateOrigin` 与 `isSafeRedirectUrl`，有效防止 `postMessage` 来源伪造和开放重定向漏洞；`@verifik/access-nextjs` 将会话密封在 `__Host-` `HttpOnly; SameSite=Lax; Secure` AES-GCM Cookie 中，并校验 CSRF `Origin` / `Sec-Fetch-Site`；`@verifik/access-angular` 仅向相对路径 `/` 和经校验的 `apiOrigins` 附加 Bearer 令牌。
- **就绪支持 WebAuthn Level 3 与 Signal API：** 原生支持 `PublicKeyCredential.getClientCapabilities()`（`conditionalGet`）、带 Base64URL 回退的 `parseRequestOptionsFromJSON` / `parseCreationOptionsFromJSON`，以及使用服务端返回的 `rpId` 自动调用 `signalUnknownCredential` / `signalAllAcceptedCredentials` 同步密码管理器状态。

---

## 快速安装

### 核心 TypeScript / JavaScript（`@verifik/access`）

```bash
npm install @verifik/access
```

### React（`@verifik/access-react`）

```bash
npm install @verifik/access @verifik/access-react
```

### Next.js App Router 与 Edge（`@verifik/access-nextjs`）

```bash
npm install @verifik/access @verifik/access-nextjs
```

### Angular 17+ Standalone（`@verifik/access-angular`）

```bash
npm install @verifik/access @verifik/access-angular
```

---

## 选择您的 SDK 指南

- **[核心 SDK（`@verifik/access`）](/verifik-zh/access/sdks/core/)** — 客户端初始化、OIDC + PKCE（`S256`）、离线 ES256 JWKS、通行密钥、5 种方式阶跃认证、自助会话与 TOTP MFA、`validateOrigin`、`VerifikAccessError` 以及 `StorageAdapter` 存储适配器。
- **[React SDK（`@verifik/access-react`）](/verifik-zh/access/sdks/react/)** — Context 提供者、认证/阶跃/通行密钥/会话 Hooks、`SignInButton` 与 `StepUpGuard`。
- **[Next.js SDK（`@verifik/access-nextjs`）](/verifik-zh/access/sdks/nextjs/)** — BFF 路由处理器、Edge Middleware、服务端会话辅助函数、AES-GCM `__Host-` 加密密封 Cookie 以及 CSRF/开放重定向防护。
- **[Angular SDK（`@verifik/access-angular`）](/verifik-zh/access/sdks/angular/)** — `provideVerifikAccess`、基于 Signal 的 `VerifikAccessService`、函数式认证与阶跃路由守卫以及来源受限拦截器 `verifikAuthInterceptor`。

需要底层 REST 端点或其他编程语言接入？请参阅 [Access API](/verifik-zh/access/)、[OIDC 与 ES256 JWKS](/verifik-zh/access/oidc-and-jwks/)、[GA 阶跃认证 API](/verifik-zh/access/step-up-authentication/) 和 [托管安全门户](/verifik-zh/access/security-portal/)。
