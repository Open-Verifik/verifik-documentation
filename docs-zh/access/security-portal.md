---
id: security-portal
title: 托管安全门户与自助 API
description: 终端用户自助安全门户 (/account/security) 与自助 API，涵盖 AuthSession、通行密钥（含 AAGUID 元数据与重命名）、TOTP MFA 及终端用户令牌边界隔离
slug: /access/security-portal
---

# 托管安全门户与自助 API

SmartAccess 在 `https://access.verifik.co/account/security` 提供托管的**终端用户安全门户（End-User Security Portal）**，让终端用户无需自建前端设置页面即可查看活跃会话、管理 FIDO2 通行密钥并配置 TOTP 验证器 MFA。所有能力均同时通过自助 `/v3/*` API 与 [`@verifik/access`](/verifik-zh/access/sdks/core/) 向外开放。

---

## 1. 托管门户（`/account/security`）

直接将已登录终端用户重定向至：

```text
https://access.verifik.co/account/security?token=<END_USER_SESSION_JWT>&tab=passkeys
```

- **查询参数与令牌卫生：** 接收 `?token=<END_USER_SESSION_JWT>`（加载后立即通过 `history.replaceState` 从浏览器地址栏剥离，或回退读取 `localStorage.getItem("accessToken")`）以及可选的 `?tab=sessions|passkeys|mfa`。
- **无障碍与主题自适应 UI：** 支持键盘导航的选项卡列表（`sessions`、`passkeys`、`mfa`）、响应式会话表格（窄屏下自动切换为 `@container` 堆叠卡片）、原生 `<dialog>` 确认弹窗以及完整的浅色/深色主题支持。

---

## 2. 活跃会话选项卡与自助会话 API

终端用户会话令牌仅可查看和吊销同一 `{ authUser, project }` 作用域下属于自己的 `AuthSession`：

| 端点 | 方法 | 认证方式 | 行为说明 |
| --- | --- | --- | --- |
| `/v3/auth/sessions` | `GET` | 终端用户或管理员 JWT | 列出会话（`status=active\|revoked\|expired\|all`、`page`、`perPage`）。终端用户令牌严格限定在自身的 `{ authUser, project }` 范围内，并在当前活跃会话上返回 `isCurrent: true` |
| `/v3/auth/sessions/:id/revoke` | `POST` | 终端用户或管理员 JWT | 吊销单个会话（`{ "reason": "user_revoked" }`）。当终端用户尝试操作属于其他用户或项目的会话时失败关闭（`404`） |
| `/v3/auth/sessions/revoke-all` | `POST` | 终端用户或管理员 JWT | 批量吊销调用者的活跃会话；支持 `{ "excludeCurrent": true, "excludeSessionId": "..." }`（默认保留当前会话活跃）。针对 `account.sessions.revoke_all` 可能需要提供 `stepUpProof`（`x-step-up-proof` 请求头或请求体） |

- 终端用户令牌请求中携带的任何 `client`、`project` 或 `authUser` 查询/请求体覆盖参数均会被直接忽略。
- 每次调用均会在 MongoDB 中校验调用者的活跃 `jti` / `sid`（已吊销或已过期返回 `401:session_invalid`；账号被封禁返回 `403:auth_user_blocked`）。
- 如需管理员级用户目录、会话策略配置与 GDPR 擦除，请参阅 [认证用户、会话与签名 Webhook](/verifik-zh/access/users-sessions-webhooks/)。

---

## 3. 通行密钥选项卡与自助通行密钥 API

受保护的通行密钥注册与管理端点（`register/{options,verify}`、`GET`、`PATCH`、`DELETE`）同时挂载于 `/v3/passkeys/*` 与 `/v3/auth/passkeys/*`：

- **能力检测：** 门户在渲染 **Add Passkey** 流程前会先检测 `PublicKeyCredential.getClientCapabilities()`。
- **提供商识别（`aaguid`）：** 将 FIDO `aaguid` 映射为易读的提供商名称与图标（iCloud 钥匙串、Google 密码管理器、Windows Hello、1Password、Bitwarden、YubiKey 等），并对全零 AAGUID（`00000000-0000-0000-0000-000000000000`）提供优雅回退显示。
- **行内重命名与吊销：** 通过 `PATCH /v3/auth/passkeys/:id` 提交 `{ "deviceName": "Work MacBook Pro" }`（或 `{ "nickname": "..." }`）重命名凭据（`1`–`120` 字符），通过 `DELETE /v3/auth/passkeys/:id` 吊销凭据（防止移除最后一个剩余认证因素，触发 `409:last_factor_cannot_be_removed`）。
- **密码管理器同步：** 页面加载时及删除凭据后，使用服务端提供的 `rpId` 与经校验的**无填充 Base64URL** 标识符（`^[A-Za-z0-9_-]+$`）调用 `PublicKeyCredential.signalAllAcceptedCredentials({ rpId, userId, allAcceptedCredentialIds })`。

### 自助列表响应（`GET /v3/auth/passkeys`）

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

## 4. 身份验证器（TOTP MFA）选项卡

在 **Authenticator**（身份验证器）选项卡中（由 `/v3/auth/mfa/*` 驱动）：

- **绑定与确认：** 展示二维码与可一键复制的 Base32 手动密钥（`POST /v3/auth/mfa/totp/enroll`），验证首个 6 位动态码后激活 TOTP（`POST /v3/auth/mfa/totp/confirm`），并一次性展示 **10 个一次性恢复码**。
- **重新生成与停用：** 展示剩余可用恢复码数量（`GET /v3/auth/mfa/status`），支持重新生成 10 个新恢复码并提供复制/`.txt` 下载（`POST /v3/auth/mfa/recovery-codes/regenerate`），且支持通过原生 `<dialog>` 确认弹窗停用 TOTP（当 `mfaPolicy === "required"` 时返回 `403:mfa_required_by_policy` 并拒绝）。

---

## 5. 自助阶跃认证守卫（`POST /v3/auth/step-up/self`）

安全门户和自助 API 中的敏感账户变更操作均受失败关闭（fail-closed）的阶跃认证守卫保护：

- **创建自助质询：** 携带 `Authorization: Bearer <END_USER_SESSION_JWT>` 与 `{ "actionType": "<ACTION_TYPE>" }`（亦兼容 `action_type`）调用 `POST /v3/auth/step-up/self`：
  - `account.sessions.revoke_all` — 吊销全部活跃会话（`POST /v3/auth/sessions/revoke-all`）
  - `account.passkey.register` — 注册新通行密钥（`POST /v3/passkeys/register/options` + `POST /v3/passkeys/register/verify` 及 `/v3/auth/passkeys/register/*`）
  - `account.passkey.delete` — 删除现有通行密钥（`DELETE /v3/passkeys/:id` 与 `DELETE /v3/auth/passkeys/:id`）
- **需要阶跃认证（`403 step_up_required`）：** 当操作需要阶跃验证且未附带有效证明时，端点会返回 `403`、错误码 `code: "step_up_required"` 以及指明需验证自助操作的 `action_type`。
- **传递证明（`stepUpProof` / `x-step-up-proof`）：** 完成质询后，可通过 `x-step-up-proof` 请求头或 `stepUpProof` JSON 请求体字段提交 `proofToken`。
- **注册单凭证绑定：** `register/options` 与 `register/verify` 会在 WebAuthn 注册仪式的两个步骤之间绑定同一枚单次有效 `stepUpProof`。将已消耗的证明复用于其他注册或变更操作会失败关闭并返回 **`409`（`step_up_proof_replayed`）**。
- **最后认证因素与会话保护：** 移除用户最后一个剩余认证因素将返回 **`409`（`last_factor_cannot_be_removed`）**；过期、已吊销或缺失的会话将返回 **`401`（`session_invalid`）**。

---

## 6. 终端用户令牌边界作用域

当受保护路由收到的是终端用户流程 JWT（而非管理员 JWT）时，Verifik 会强制执行显式的默认拒绝终端用户路由白名单：

- **登录会话主体（必须包含 `sub`）：** 仅已认证的 SmartAccess 登录令牌（携带 `sub` 的 `accessType: login_*` 或 `biometric_step_up`）允许访问自助阶跃认证、通行密钥、会话和 MFA 端点。入驻/采集令牌（AppRegistration、LivenessSession、Lead、Guest、KYB、SmartLink）一律返回 `403` 拒绝。
- **MFA 待完成门禁（`mfaPending: true`）：** 当用户尚处于待绑定或待验证 TOTP 状态时，仅允许调用 `GET /v3/auth/mfa/status` 与 `POST /v3/auth/mfa/totp/{enroll,confirm,verify}`。管理类 MFA 路由（`disable`、`recovery-codes/regenerate`）、阶跃认证、通行密钥、会话、`GET /v2/app-logins/:id` 及 `POST /oauth2/authorize/complete` 在 MFA 完成前均失败关闭。
- **生物识别阶跃待完成门禁（`stepUpPending: true`）：** 等待强制 OTP 后生物识别阶跃验证的令牌在完成生物识别验证前，禁止访问通行密钥、会话与 `GET /v2/app-logins/:id`。
- **允许访问的自助路由：**
  - 阶跃认证：`POST /v3/auth/step-up/self`、`GET /v3/auth/step-up/:id/inspect`、`POST /v3/auth/step-up/:id/passkey/options`、`POST /v3/auth/step-up/:id/complete`
  - 通行密钥：`POST /v3/passkeys/register/{options,verify}`、`GET /v3/passkeys`、`PATCH /v3/passkeys/:id`、`DELETE /v3/passkeys/:id`（以及 `/v3/auth/passkeys*` 别名）
  - 会话：`GET /v3/auth/sessions`、`POST /v3/auth/sessions/:id/revoke`、`POST /v3/auth/sessions/revoke-all`
  - MFA：`GET /v3/auth/mfa/status`、`POST /v3/auth/mfa/totp/{enroll,confirm,verify,disable}`、`POST /v3/auth/mfa/recovery-codes/regenerate`、`DELETE /v3/auth/mfa/totp`
  - OIDC 授权完成：`POST /oauth2/authorize/complete`（及 `/v3/oauth2/authorize/complete`）

---

## 相关指南

- [通行密钥、魔法链接与 TOTP MFA](/verifik-zh/access/passkeys-magic-links-mfa/)
- [认证用户、会话与签名 Webhook](/verifik-zh/access/users-sessions-webhooks/)
- [SmartAccess SDK（`@verifik/access*`）](/verifik-zh/access/sdks/)
