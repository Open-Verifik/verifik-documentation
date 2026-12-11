---
id: passkeys-magic-links-mfa
title: 通行密钥、魔法链接与 TOTP MFA
description: 无密码 FIDO2/WebAuthn 通行密钥、同浏览器魔法链接、RFC 6238 身份验证器应用 MFA 以及托管的 /account/security 终端用户安全门户
slug: /access/passkeys-magic-links-mfa
---

# 通行密钥、魔法链接与 TOTP MFA

SmartAccess 在邮件/手机 OTP 与生物识别人脸活体检测之外，进一步通过三种标准化无密码认证方式以及托管的自助安全门户扩展登录体验：

1. **FIDO2 / WebAuthn 通行密钥（Passkeys）**（`amr: ["hwk", "uv"]`，`acr: "aal2"`）
2. **真实魔法链接（Magic Links）**（`amr: ["ema", "mlk"]`，支持可选同浏览器绑定的单次有效加密令牌）
3. **RFC 6238 TOTP 验证器 MFA**（`amr: [..., "otp"]`，`acr: "aal2"`，附带 10 个一次性恢复码）
4. **托管终端用户安全门户**（`https://access.verifik.co/account/security`），供用户自助管理会话、通行密钥与 TOTP MFA

---

## 1. FIDO2 / WebAuthn 通行密钥

在您的 SmartAccess `ProjectFlow` 上启用 `loginSettings.allowPasskeys: true`，即可让终端用户使用平台内置认证器（Face ID、Touch ID、Windows Hello、Android 通行密钥）或漫游硬件安全密钥完成注册与登录。

### 端点列表

受保护的通行密钥注册与管理端点（`register/{options,verify}`、`GET`、`PATCH`、`DELETE`）同时挂载于 `/v3/passkeys/*` 与 `/v3/auth/passkeys/*` 路径下。公开的断言登录端点（`authenticate/{options,verify}`）挂载于 `/v3/passkeys/*`：

| 端点 | 方法 | 认证方式 | 用途 |
| --- | --- | --- | --- |
| `/v3/passkeys/register/options` · `/v3/auth/passkeys/register/options` | `POST` | 终端用户 JWT | 生成 WebAuthn 注册选项（`PublicKeyCredentialCreationOptions`）与单次有效 `challengeId`；当需要 `account.passkey.register` 阶跃认证时绑定 `stepUpProof` / `x-step-up-proof` |
| `/v3/passkeys/register/verify` · `/v3/auth/passkeys/register/verify` | `POST` | 终端用户 JWT | 校验认证声明（Attestation）与绑定的单次有效 `stepUpProof` / `x-step-up-proof`，并将凭据公钥、`aaguid` 与签名计数器保存至 `AuthUser` |
| `/v3/passkeys/authenticate/options` | `POST` | 公开（或阶跃认证时的终端用户 JWT） | 生成 WebAuthn 断言选项（`projectId`、可选 `email`/`phone` 提示，或在有效活跃会话令牌下返回限定到当前用户的 `allowCredentials`；无效、已吊销、跨项目、`mfaPending` 或 `stepUpPending` 的 Bearer 令牌会被忽略并安全回退至匿名可发现登录） |
| `/v3/passkeys/authenticate/verify` | `POST` | 公开 | 校验 WebAuthn 断言、执行签名计数器防克隆保护，并签发 `acr: "aal2"` 会话 JWT |
| `/v3/passkeys` · `/v3/auth/passkeys` | `GET` | 终端用户或管理员 JWT | 列出已注册通行密钥，返回 `{ rpId, userId, credentials }`（其中 `userId` 与 `credentialId` 均为无填充 Base64URL 字符串） |
| `/v3/passkeys/:id` · `/v3/auth/passkeys/:id` | `PATCH` | 终端用户或管理员 JWT | 重命名通行密钥（`{ "deviceName": "..." }` 或 `{ "nickname": "..." }`，`1`–`120` 个字符） |
| `/v3/passkeys/:id` · `/v3/auth/passkeys/:id` | `DELETE` | 终端用户或管理员 JWT | 吊销通行密钥凭据（`action_type: "account.passkey.delete"` 的 `403:step_up_required`、`409:last_factor_cannot_be_removed`、`401:session_invalid`） |

### 登录流程示例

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

将返回的 `data.options`（务必使用服务端返回的 `options.rpId`）传入 `navigator.credentials.get(...)`，随后将断言结果提交至 `/v3/passkeys/authenticate/verify`：

```json
{
  "challengeId": "RETURNED_CHALLENGE_ID",
  "projectId": "YOUR_PROJECT_ID",
  "credential": { "...": "WebAuthn AuthenticationResponseJSON" }
}
```

- **`authenticate/options` 安全匿名回退：** 若 `POST /v3/passkeys/authenticate/options` 收到无效、已过期、已吊销、跨项目、`mfaPending` 或 `stepUpPending` 的 `Authorization: Bearer` 令牌，端点会直接忽略该令牌并安全回退到匿名可发现登录选项，而不会报错或泄露用户专属凭据。
- **自助通行密钥阶跃认证守卫：** 注册或删除通行密钥可能会返回带有 `action_type`（`account.passkey.register` 或 `account.passkey.delete`）的 **`403`（`step_up_required`）**。请通过 `POST /v3/auth/step-up/self` 创建并完成自助质询，随后在 `x-step-up-proof` 请求头或 `stepUpProof` 请求体中传递证明。注册场景下，`register/options` 与 `register/verify` 会在两次调用间绑定同一枚单次有效 `stepUpProof`（重复使用返回 `409:step_up_proof_replayed`）。删除最后一个剩余认证因素返回 `409:last_factor_cannot_be_removed`，无效或已吊销会话返回 `401:session_invalid`。

### 自助通行密钥列表与重命名响应

`GET /v3/auth/passkeys` 返回 `{ data: { rpId, userId, credentials }, rpId, userId, credentials, total, limit, page, pages }`（而 `GET /v3/passkeys` 则保留 `data` 为凭据数组，同时在顶层提供 `rpId`、`userId` 与 `credentials`）。系统绝不暴露原始 `publicKey` 字节；脱敏后的凭据记录结构如下：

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

- `userId` 与每一条 `credentials[].credentialId` 均为经校验的**无填充 Base64URL** 字符串（`^[A-Za-z0-9_-]+$`），可直接用于 `PublicKeyCredential.signalAllAcceptedCredentials({ rpId, userId, allAcceptedCredentialIds })` 密码管理器同步。
- 可通过 `PATCH https://api.verifik.co/v3/auth/passkeys/:id` 提交 `{ "deviceName": "Work MacBook Pro" }`（或 `{ "nickname": "Work MacBook Pro" }`）重命名凭据。

---

## 2. 真实魔法链接（Magic Links）

在 SmartAccess `ProjectFlow` 上启用 `loginSettings.magicLink: true`。可选配置项：

- `loginSettings.magicLinkTtlSeconds`：令牌有效期（秒，范围 `120`–`3600`，默认 `600`）。
- `loginSettings.magicLinkSameBrowser`：默认 `true`。启用后，`/send` 会设置一个签名的 `HttpOnly; SameSite=Lax` Cookie（`verifik_ml_bind`），从而要求在不同浏览器中打开的链接进行二次确认或拦截跨浏览器验证。

### 发送魔法链接

```http
POST https://api.verifik.co/v3/auth/magic-link/send
Content-Type: application/json
```

```json
{
  "project": "YOUR_PROJECT_ID",
  "projectFlow": "YOUR_PROJECT_FLOW_ID",
  "email": "alex@example.com",
  "language": "zh"
}
```

- 生成 256 位加密安全随机令牌，并在 MongoDB 中**仅存储其 SHA-256 哈希值**。
- 发送包含 `https://access.verifik.co/magic-link/verify?token=<RAW_TOKEN>` 链接的品牌定制邮件。
- 强制实施按邮箱计数的重发冷却时间（`429:magic_link_cooldown`）及项目白名单规则。

### 检查与校验魔法链接

```http
POST https://api.verifik.co/v3/auth/magic-link/inspect
Content-Type: application/json
```

```json
{
  "token": "<RAW_TOKEN_FROM_URL>"
}
```

在不消耗令牌的前提下返回项目品牌配置、脱敏邮箱、过期时间及 `sameBrowserMatch`（避免邮件安全扫描器预抓取 URL 时提前烧毁链接）。

当用户点击 **Continue**（或在同浏览器中自动完成验证）时：

```http
POST https://api.verifik.co/v3/auth/magic-link/verify
Content-Type: application/json
```

```json
{
  "token": "<RAW_TOKEN_FROM_URL>"
}
```

原子化消费该令牌（单次有效；重放会返回 `409:magic_link_already_used`），创建/更新 `AuthUser` 与 `AuthSession`，并返回 `{ token, appLogin, authUser, redirectUrl }`。

---

## 3. RFC 6238 TOTP 验证器 MFA 与恢复码

在 `ProjectFlow.loginSettings` 中配置项目级 MFA 强制策略：

| 字段 | 可选值 | 说明 |
| --- | --- | --- |
| `loginSettings.mfaPolicy` | `"off"`（默认）、`"optional"`、`"required"` | 控制 AAL1 登录（邮件 OTP、手机 OTP、魔法链接）是提示可选设置，还是在解锁 OIDC / 应用访问前强制要求 TOTP 验证 |
| `loginSettings.mfaIssuer` | 字符串（最多 64 字符） | 在 Google Authenticator、1Password、Authy 或 Microsoft Authenticator 中显示的发行方名称（默认使用项目名称） |

> **AAL2 强制执行：** 当 `mfaPolicy` 为 `"required"` 或用户已绑定 TOTP 时，AAL1 登录令牌会包含 `mfaPending: true`（`mfaAction: "enroll" | "challenge"`）。`/oauth2/authorize/complete` 与 `/v2/auth/project-login` 均会拒绝携带 `mfaPending` 的令牌并返回 **`403`（`mfa_required`）**，直到通过 TOTP 验证将 `AuthSession` 升级至 `acr: "aal2"`。

### 终端用户 MFA 端点

所有终端用户 MFA 路由均要求携带 `Authorization: Bearer <END_USER_SESSION_JWT>`：

| 端点 | 方法 | 请求体 | 说明 |
| --- | --- | --- | --- |
| `/v3/auth/mfa/status` | `GET` | — | 返回 `{ mfaPolicy, mfaEnabled, mfaVerifiedInSession, requiresEnrollment, requiresChallenge, canOptionalEnroll, recoveryCodesRemaining, enrolledAt, lastUsedAt }` |
| `/v3/auth/mfa/totp/enroll` | `POST` | — | 生成 20 字节 RFC 4648 Base32 密钥（静态存储使用 AES-256-GCM 加密）以及用于渲染二维码的 `otpauth://totp/...` URI |
| `/v3/auth/mfa/totp/confirm` | `POST` | `{ "code": "123456" }` | 验证首个 6 位动态码，激活 TOTP，将会话升级至 `aal2`，并返回刷新后的 `token` 以及 **10 个一次性恢复码**（格式为 `XXXX-XXXX`，以 SHA-256 哈希存储） |
| `/v3/auth/mfa/totp/verify` | `POST` | `{ "code": "123456" }` 或 `{ "code": "ABCD-EFGH" }` | 验证 6 位 TOTP 动态码（`±30s` 时间窗口，原子时间步防重放）或一次性恢复码；返回升级后的 `aal2` `token` |
| `/v3/auth/mfa/recovery-codes/regenerate` | `POST` | `{ "code": "123456" }` | 在校验当前 TOTP 动态码后，签发 10 个全新恢复码以替换旧恢复码 |
| `/v3/auth/mfa/totp/disable` | `POST` | `{ "code": "123456" }` | 停用用户的 TOTP（当 `mfaPolicy === "required"` 时返回 `403:mfa_required_by_policy` 并拒绝） |

### 锁定与防重放保护

- **防重放保护：** 每个已验证的 30 秒 TOTP 时间步均会被原子记录（`lastUsedStep`）；在同一时间步内重复使用同一动态码将返回 **`403`（`totp_code_replayed`）**。
- **防暴力破解锁定：** 连续 5 次提交无效验证码将锁定该 MFA 因素 5 分钟，并返回 **`429`（`mfa_locked_out`）**。

### 管理员 MFA 重置

如果用户同时丢失了身份验证器设备与所有恢复码，具备 `smartAccess:update` 权限的工作区管理员可重置其 MFA 因素：

```http
DELETE https://api.verifik.co/v3/auth/users/:userId/mfa
Authorization: Bearer <OPERATOR_JWT>
```

此操作会删除该用户的 `MfaFactor` 记录、将 `mfaEnabled` 重置为 `false`，并触发 `auth.mfa.reset` 签名 Webhook。

---

## 4. 托管终端用户安全门户（`/account/security`）

将已登录用户引导至 `https://access.verifik.co/account/security?token=<END_USER_SESSION_JWT>`，即可开箱即用地自助管理活跃会话、重命名或吊销通行密钥（支持 `aaguid` 提供商识别与密码管理器同步），以及绑定或管理 TOTP MFA。

关于查询参数、令牌安全规范、终端用户令牌边界隔离、自助阶跃认证守卫（`POST /v3/auth/step-up/self`）及管理详情，请参阅 **[托管安全门户与自助 API](/verifik-zh/access/security-portal/)**。
