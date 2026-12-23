---
id: access
title: Access API
description: 通过邮件 OTP、手机 OTP（SMS/WhatsApp）、通行密钥、魔法链接、零知识 HumanID、控制台开发体验工具与官方 npm SDK 实现可编程无密码认证
slug: /access
---

# Access API

**Access API** 以可编程方式开放 SmartAccess 身份认证能力，助您构建自定义登录体验、校验托管 SmartAccess 流程签发的会话，或直接集成我们的零依赖 TypeScript 与主流框架 SDK。

## 基础 URL 与认证方式

```text
https://api.verifik.co
```

公开的登录发起与 OTP/生物识别验证端点基于在 [Verifik SmartAccess](https://ai.verifik.co/smart-access/projects) 中配置的 **Project** 和 **ProjectFlow**（`type: "login"`）运行。受保护端点（例如会话校验、自助门户 API 与服务端发起的阶跃认证）需携带以下请求头：

```text
Authorization: Bearer <your_token>
```

## 快速配置与控制台开发体验（Console DX）

在 [ai.verifik.co/smart-access/projects](https://ai.verifik.co/smart-access/projects) 中不到 30 秒即可可视化完成项目配置（第 0 步无需强制填写 DPO、统一 **HumanID** 登录开关、一键 `/smart-access-callback` 测试回调、**交互式阶跃认证演练场**及**登录记录检查器**）：

- **[控制台配置向导与演练场](/verifik-zh/access/console-setup-and-playground/)** — 30 秒配置向导、测试回调、阶跃认证演练场与 `AppLogin` 记录检查器完整指南。
- **创建项目（API）** — [创建项目](/verifik-zh/resources/projects/projects-create/)
- **配置登录流程（`type: "login"`）** — [更新项目流程](/verifik-zh/resources/project-flows/project-flows-update/)
- **配置 Webhook** — [Webhook 集成](/verifik-zh/resources/webhook-integration/)
- **了解 App 登录** — [App 登录概述](/verifik-zh/resources/app-logins/)

### SmartAccess v3 指南与 SDK

- **[SmartAccess SDK（`/access/sdks`）](/verifik-zh/access/sdks/)** — [`@verifik/access`](/verifik-zh/access/sdks/core/)、[`@verifik/access-react`](/verifik-zh/access/sdks/react/)、[`@verifik/access-nextjs`](/verifik-zh/access/sdks/nextjs/) 与 [`@verifik/access-angular`](/verifik-zh/access/sdks/angular/) 模块化开发指南。
- **[OAuth 2.0 / OIDC 与 ES256 JWKS](/verifik-zh/access/oidc-and-jwks/)** — 授权码 + PKCE（`S256`）、轮换 ES256 JWKS、带重用检测的刷新令牌轮换、UserInfo、Revoke、Introspect 与 RP 发起的登出。
- **[通行密钥、魔法链接与 TOTP MFA](/verifik-zh/access/passkeys-magic-links-mfa/)** — FIDO2/WebAuthn 通行密钥、单次有效同浏览器魔法链接与 RFC 6238 验证器应用 MFA。
- **[托管安全门户与自助 API](/verifik-zh/access/security-portal/)** — 托管 `/account/security` 终端用户门户、自助通行密钥与 AuthSession 管理、TOTP 管理以及终端用户令牌边界隔离。
- **[认证用户、会话与签名 Webhook](/verifik-zh/access/users-sessions-webhooks/)** — 统一 `AuthUser` 目录、GDPR 擦除、服务端 `AuthSession` 策略及 HMAC-SHA256 签名的 `auth.*` Webhook（`X-Verifik-Signature`）。
- **[机器人与欺诈防护及攻击模式](/verifik-zh/access/bot-protection-and-attack-mode/)** — 6 项策略认证风险防护盾、持久化设备黑名单与一键攻击模式（`1h / 6h / 24h`）。
- **[GA 阶跃认证 API](/verifik-zh/access/step-up-authentication/)** 与 **[阶跃验证方式](/verifik-zh/access/step-up-methods/)** — 覆盖 5 种验证因素（`passkey`、`totp`、`face_liveness`、`human_id`、`kyc`）的失败关闭操作绑定质询及 ES256 JWKS 证明 JWT。
- **[MAU 计量与沙盒模式](/verifik-zh/access/usage-mau-and-sandbox/)** — 去重月活跃用户（MAU）统计（`GET /v3/auth/usage`）以及沙盒模式在 `api.verifik.co` 上的行为说明。

---

## 响应信封与错误语义

Verifik API 返回包含 `data`、`signature` 和 `id` 字段的标准响应信封：

```json
{
  "id": "VERIFIK_REQUEST_ID",
  "data": { "...": "..." },
  "signature": {
    "dateTime": "November 29, 2026 8:00 PM",
    "message": "Certified by Verifik.com"
  }
}
```

### 速率限制与防暴力破解保护

公开认证端点强制实施滑动窗口速率限制与 OTP 尝试次数锁定机制：

- **HTTP `402`（`insufficient_credits`）**：项目所有者的额度不足以支付邮箱、短信或 WhatsApp 验证码。不会发送任何内容。
- **HTTP `403`（`otp_does_not_match`）**：提交了无效的 OTP 验证码（第 1–4 次尝试）。
- **HTTP `429`（`Too many requests. Try again later.`）**：连续 5 次输入错误 OTP 后，验证记录被锁定（`status: "failed"`），且对应标识将被锁定 1 小时。
- **HTTP `429`（`otp_resend_cooldown`）**：在 60 秒冷却时间结束前再次请求重发邮件 OTP。
- **HTTP `429`（`RATE_LIMIT_EXCEEDED`）**：超出请求速率阈值；请检查响应头 `Retry-After`。

---

## 1. 邮件 OTP 认证

完整分步教程请参阅：[邮件登录示例](/verifik-zh/resources/email-access-example/)。

### 发送邮件 OTP

```http
POST https://api.verifik.co/v2/email-validations
Content-Type: application/json
```

```json
{
  "project": "YOUR_PROJECT_ID",
  "projectFlow": "YOUR_PROJECT_FLOW_ID",
  "email": "alex@example.com",
  "type": "login",
  "validationMethod": "verificationCode",
  "language": "zh"
}
```

### 校验邮件 OTP

```http
POST https://api.verifik.co/v2/email-validations/validate
Content-Type: application/json
```

```json
{
  "project": "YOUR_PROJECT_ID",
  "projectFlow": "YOUR_PROJECT_FLOW_ID",
  "email": "alex@example.com",
  "otp": "123456"
}
```

成功后，`data` 将返回 `{ emailValidation, appLogin, token, showFaceLivenessRecommendation }`。若流程启用了 `requireBiometricStepUp`，则 `data.stepUpRequired` 为 `true`，且 `data.token` 的作用域仅限于通过 `POST /v2/biometric-validations/app-login` 完成生物识别阶跃验证。

---

## 2. 手机 OTP 认证（SMS 与 WhatsApp）

### 发送手机 OTP

```http
POST https://api.verifik.co/v2/phone-validations
Content-Type: application/json
```

```json
{
  "project": "YOUR_PROJECT_ID",
  "projectFlow": "YOUR_PROJECT_FLOW_ID",
  "countryCode": "+1",
  "phone": "5550100",
  "type": "login",
  "validationMethod": "verificationCode",
  "phoneGateway": "whatsapp",
  "language": "zh"
}
```

`phoneGateway` 支持 `"sms"`、`"whatsapp"` 或 `"both"`（取决于您的项目流程配置）。

### 校验手机 OTP

```http
POST https://api.verifik.co/v2/phone-validations/validate
Content-Type: application/json
```

```json
{
  "project": "YOUR_PROJECT_ID",
  "projectFlow": "YOUR_PROJECT_FLOW_ID",
  "countryCode": "+1",
  "phone": "5550100",
  "otp": "123456"
}
```

---

## 3. 生物识别人脸活体认证

:::caution 已停用
不使用 HumanID 的人脸登录已停用，由 [HumanID 登录](#human-id-login)取代。SmartAccess 设置中不再提供该方式，请勿在新的集成中使用。API 仅在已开启该方式的项目中继续接受它。在其他项目中，创建活体检测会话会返回 `404` (`Project_not_found_or_featured_disabled`)。[阶跃认证](/verifik-zh/access/step-up-authentication)中的 `face_liveness` 因素不受影响。
:::

人脸活体登录会在项目关联的人脸集合中执行被动活体检测与 1:N 人脸识别。

### 第 1 步：创建活体检测会话

- **独立生物识别登录（公开）：** `POST https://api.verifik.co/v2/biometric-validations`
- **OTP 后的生物识别阶跃认证（需携带阶跃/登录 JWT）：** `POST https://api.verifik.co/v2/biometric-validations/app-login` — [创建 App 登录生物识别验证](/verifik-zh/resources/create-an-app-login-biometric-validation/)

```json
{
  "project": "YOUR_PROJECT_ID",
  "projectFlow": "YOUR_PROJECT_FLOW_ID",
  "type": "login"
}
```

返回供第 2 步使用的短期活体会话 `token`。

### 第 2 步：校验实时自拍

`POST https://api.verifik.co/v2/biometric-validations/validate`（需携带 `Authorization: Bearer <liveness_session_token>`）— [校验 App 登录生物识别验证](/verifik-zh/resources/validate-an-app-login-biometric-validation/)。

```json
{
  "image": "<BASE64_SELFIE_IMAGE>",
  "os": "WEB"
}
```

---

## 4. 零知识 HumanID 登录（1:1 加密生物识别） {#human-id-login}

当您的 SmartAccess 项目关联了有效的 HumanID 来源时，用户即可通过 1:1 生物识别证明解密完成登录，无需集中存储生物特征模板。来源可以是已开启 HumanID 的个人 **SmartEnroll** 项目（需在您的 SmartAccess 项目中开启 **HumanID 登录**），或 **HumanAuthn** 项目。处于演示模式的项目不能作为来源。请参阅[如何选择](/verifik-zh/access/console-setup-and-playground#human-id-source)。没有该来源或已关闭 HumanID 登录的项目，在 HumanID 登录端点上会返回 `403`（`human_id_login_not_configured`）。

### 可选预认证会话引导

```http
POST https://api.verifik.co/v2/app-logins/human-id/session
Content-Type: application/json
```

```json
{
  "projectId": "YOUR_SMARTACCESS_PROJECT_ID",
  "identifier": "alex@example.com"
}
```

返回单次有效、有效期 5 分钟的 `sessionCode`，用于宿主应用与认证流程交接。

### 使用 HumanID 证明 + 实时自拍进行认证

```http
POST https://api.verifik.co/v2/app-logins/human-id
Content-Type: application/json
```

```json
{
  "projectId": "YOUR_SMARTACCESS_PROJECT_ID",
  "faceBase64": "<BASE64_SELFIE_IMAGE>",
  "identifier": "alex@example.com"
}
```

对于启用了 `allowDirectHumanIdInput: true` 的零存储（`storage: "none"`）流程，请传入 `humanId` 或 `qrImageBase64`（或由 `/human-id/session` 返回的 `sessionCode`）替代 `identifier`。

### HumanID 登录错误

- **HTTP `401` (`biometric_validation_failed`)**: 无法使用此自拍打开 HumanID，或未找到匹配的注册记录。不收费。
- **HTTP `402` (`insufficient_credits`)**: 项目所有者的额度不足以支付此次登录。
- **HTTP `403` (`human_id_login_not_configured`)**: 项目没有已关联且启用的 HumanID 来源，或 HumanID 登录已关闭。
- **HTTP `403` (`registration_not_completed`)**: 匹配的注册记录尚未完成。
- **HTTP `403` (`human_id_contact_not_verified`)**: 匹配的注册没有由用户本人通过发送给其的验证码确认的邮箱或手机号。在演示模式下确认的验证码、仅收集而未验证的信息，以及之后由您的员工修改的信息均不算数。
- **HTTP `429` (`human_id_check_limit_reached`)**: 在按次验证模式下，该用户一小时内已达到 10 次收费验证。

---

## 5. 校验活跃的 AppLogin 会话

在授予用户访问权限前，请务必在服务端校验返回的 `token`：

```bash
curl -X GET "https://api.verifik.co/v2/app-logins/session" \
  -H "Authorization: Bearer <APP_LOGIN_TOKEN>"
```

该接口将返回完整的 `AppLogin` 记录、来源信息（`sourceType`、`sourceProject`、`appRegistration`）以及关联验证详情。带有 `stepUpPending: true`（`status: "pending_biometric"`）的令牌在完成生物识别阶跃验证前将被拒绝并返回 `403:biometric_step_up_required`。
