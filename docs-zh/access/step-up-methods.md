---
id: step-up-methods
title: 阶跃验证方式
description: 深入解析全部 5 种 SmartAccess 阶跃验证因素（passkey、totp、face_liveness、human_id、kyc）、精确完成负载、托管 /step-up/:challengeId 交互体验与错误码参考
slug: /access/step-up-methods
---

# 阶跃验证方式

每个 [阶跃认证质询](/verifik-zh/access/step-up-authentication/) 都会从 **5 种受支持的 AAL2 验证因素**中指定 `allowedMethods`（默认为 `["passkey", "totp"]`）。所有完成验证的请求均发送至：

```http
POST https://api.verifik.co/v3/auth/step-up/:challengeId/complete
Authorization: Bearer <END_USER_JWT>
Content-Type: application/json
```

速率限制：每个质询 + IP 每 `60` 秒最多 `10` 次请求。

---

## 验证因素概览

| 方式 | 验证因素 | 生成的 `amr` | 主体与资格规则 |
| --- | --- | --- | --- |
| `passkey` | FIDO2 / WebAuthn 通行密钥 | `["hwk", "uv"]` | 断言必须属于当前质询项目中已登录 `AuthUser` 的活跃 `PasskeyCredential` |
| `totp` | RFC 6238 验证器应用或恢复码 | `["otp"]` 或 `["rec"]` | 验证 6 位 TOTP 动态码（`±30s` 窗口，原子时间步防重放）或 8 位一次性恢复码 |
| `face_liveness` | 被动人脸活体检测 + 1:1 人脸比对 | `["bio", "face"]` | 执行实时防伪活体检测，并与调用者已注册的人脸参考进行 1:1 比对（若未注册人脸则失败关闭） |
| `human_id` | 零知识 HumanAuthn 证明 | `["bio", "zkp"]` | 验证已注册的零知识 HumanID 证明 + 实时自拍、HumanID 证明字符串/二维码 + 实时自拍或新鲜 `biometricValidationId`（`<= 15` 分钟），执行租户/主体校验与原子防重放保护 |
| `kyc` | 已通过的政府证件 KYC | `["kyc", "idv"]` | 确认同一用户与项目下存在近期（`<= 15` 分钟）状态为 `COMPLETED` 的入驻 `AppRegistration` 及状态为 `ACTIVE` 且未被替代的 `DocumentValidation`（或显式人工 KYC 审批通过），并实施单次防重放保护 |

---

## 1. `passkey`（WebAuthn 断言）

首先请求限定当前用户的断言选项，确保 `allowCredentials` 严格约束为已登录用户的凭据：

```http
POST https://api.verifik.co/v3/auth/step-up/:challengeId/passkey/options
Authorization: Bearer <END_USER_JWT>
Content-Type: application/json
```

将返回的 `data.options`（务必使用服务端返回的 `options.rpId` 与 `options.allowCredentials`）传入 `navigator.credentials.get(...)`，然后提交断言结果：

```json
{
  "method": "passkey",
  "passkeyChallengeId": "RETURNED_PASSKEY_CHALLENGE_ID",
  "credential": { "...": "WebAuthn AuthenticationResponseJSON" }
}
```

- 当遭遇 `404` 断言错误时，托管 UI 会在 `try/catch` 中调用 `PublicKeyCredential.signalUnknownCredential({ rpId: serverRpId, credentialId })`，以通知浏览器清理已删除的凭据。

---

## 2. `totp`（6 位动态码或 8 位恢复码）

```json
{
  "method": "totp",
  "code": "123456"
}
```

- 支持 6 位 TOTP 动态码（`amr: ["otp"]`）或 8 位一次性恢复码（`amr: ["rec"]`，例如 `ABCD-EFGH`）。
- 在同一 30 秒时间窗口内重复使用 TOTP 动态码将返回 `403:totp_code_replayed`；连续失败 5 次将触发 5 分钟锁定（`429:mfa_locked_out`）。

---

## 3. `face_liveness`（实时自拍 + 1:1 人脸比对）

```json
{
  "method": "face_liveness",
  "image": "data:image/jpeg;base64,/9j/4AAQ..."
}
```

*（亦兼容 `faceBase64` 或 `selfie` 字段。）*

- 执行被动活体呈现攻击检测（PAD），并与调用者已注册的人脸参考执行 1:1 比对（系统会自动从当前项目或关联入驻项目中的 `Person`、`AppRegistration` 或 `BiometricValidation` 记录解析已注册人脸）。
- 若用户没有已注册的人脸参考，将失败关闭并返回 `403:face_not_enrolled`；若未通过活体检测返回 `403:liveness_failed`；若相似度低于阈值则返回 `403:face_mismatch`。

---

## 4. `human_id`（零知识 HumanAuthn）

支持提交以下三种经验证的 HumanID 证明模式之一：

### 模式 A：已注册的 HumanID + 实时自拍

直接使用已关联至用户 `AuthUser` / `AppRegistration` 的加密 HumanID 证明：

```json
{
  "method": "human_id",
  "image": "data:image/jpeg;base64,/9j/4AAQ...",
  "os": "DESKTOP"
}
```

### 模式 B：HumanID 证明字符串或二维码图片 + 实时自拍

```json
{
  "method": "human_id",
  "humanIdToken": "<HUMAN_ID_PROOF_STRING>",
  "image": "data:image/jpeg;base64,/9j/4AAQ...",
  "os": "DESKTOP"
}
```

也可以传入 `"qrImageBase64": "data:image/png;base64,..."`，由服务端解码 HumanID 证明二维码图片并配合实时自拍完成验证。

> **必须提供生物识别自拍：** 仅提交 `humanIdToken` 而未携带实时自拍（`image`、`faceBase64` 或 `selfie`）将被失败关闭并拒绝，返回 **`400`（`humanid_proof_requires_biometric`）**。

### 模式 C：新鲜的 `BiometricValidation` ID（`<= 15` 分钟）

```json
{
  "method": "human_id",
  "biometricValidationId": "BIOMETRIC_VALIDATION_ID"
}
```

所有 `human_id` 模式均强制执行租户/项目作用域隔离、主体一致性校验、15 分钟证明时效限制以及原子单次使用防重放保护（重复提交返回 `409:step_up_proof_replayed`）。

---

## 5. `kyc`（已通过的政府证件 KYC）

```json
{
  "method": "kyc",
  "documentNumber": "10000001",
  "appRegistrationId": "OPTIONAL_APP_REGISTRATION_ID",
  "documentValidationId": "OPTIONAL_DOCUMENT_VALIDATION_ID"
}
```

- 除 `"method": "kyc"` 外，其余字段均为可选项。
- 省略可选字段时，Verifik 会自动查找调用者在当前项目或关联入驻项目中最新一条状态为 `COMPLETED` 的 `AppRegistration`，且其关联的 `DocumentValidation` 为 `ACTIVE` 未被替代（或拥有显式人工 KYC 审批通过）。
- **15 分钟时效窗口与 KYC 专用生物识别类型：** 底层 KYC 核验必须在最近 **15 分钟内** 完成（更早的记录会返回 `410:kyc_proof_expired`），且仅接受与 KYC 关联的生物识别验证类型（`validation`、`onboarding`、`oneTimeLink`）—— 独立的 `login` 生物识别无法满足 `kyc` 因素。
- **单次防重放保护：** 每条 KYC 证明最多只能满足一次阶跃认证质询；重复使用同一 KYC 记录会返回 `409:step_up_proof_replayed`。
- 若传入 `documentNumber`，系统会与已验证 `DocumentValidation` 中的证件号码执行不区分大小写的精确比对（不匹配时返回 `403:kyc_document_mismatch`）。
- **演示模式（`project.demoMode`）：** 当生产环境中启用 `project.demoMode` 时，质询与证明会带有 `sandbox: true` 并跳过实时人脸比对及 KYC 时效性检查。生产环境后端必须强制检查 `sandbox !== true`。

---

## 完成响应（`200 OK`）

```json
{
  "data": {
    "completed": true,
    "challengeId": "stpu_4f9b0c2e8a1d7c6b5e4a3f21",
    "verifiedMethod": "face_liveness",
    "actionType": "wire_transfer",
    "actionHash": "a7c1...",
    "amr": ["bio", "face"],
    "acr": "aal2",
    "sandbox": false,
    "proofToken": "<ES256_PROOF_JWT>",
    "returnUrl": "https://your-app.example.com/smart-access-callback",
    "expiresAt": "2026-12-10T20:06:00.000Z"
  }
}
```

`complete`、`inspect`、`getChallenge`（`GET /v3/auth/step-up/:id`）、`verify` 以及 `auth.step_up_completed` Webhook 负载中均会返回 `sandbox: true | false`（启用 `project.demoMode` 时为 `sandbox: true`）。

---

## 托管 `/step-up/:challengeId` 交互体验

直接将用户引导至 `challengeUrl`：

```text
https://access.verifik.co/step-up/<CHALLENGE_ID>?token=<END_USER_JWT>
```

- **令牌卫生：** 页面加载时捕获 `?token=` 并立即通过 `history.replaceState` 从地址栏移除（或回退读取 `localStorage.getItem("accessToken")`）。
- **无障碍方式切换器：** 将所有 `allowedMethods` 渲染在支持键盘导航的 `role="tablist"` 中，采用非色彩依赖的 `border-block-end` 激活指示器、符合 WCAG AA 标准的浅色/深色对比度，以及基于 `availableForUser` 的因素可用性提示。
- **页内相机、WebAuthn 与二维码：** 内置基于 WebRTC（`facingMode: "user"`）的相机采集界面，配备椭圆人脸框引导与文件上传兜底方案（用于 `face_liveness` / `human_id`）；`AbortController` 管理的 WebAuthn 流程（用于 `passkey`）；以及客户端二维码解码（`zxing-wasm`，用于 `human_id`）。
- **重定向 / `postMessage`：** 若配置了 `returnUrl`，页面将重定向至 `<returnUrl>?step_up_proof=<ES256_PROOF_JWT>&challenge_id=<CHALLENGE_ID>`（或在使用 `@verifik/access` `launchStepUp` 时通过 `postMessage` 回传给弹窗发起页面）。

---

## 错误码参考

| HTTP | 错误码 | 原因说明 |
| --- | --- | --- |
| `400` | `invalid_return_url` | `returnUrl` 非 HTTPS（或 localhost），或其来源未包含在 `redirectUrl` / `oauth.redirectUris` 中 |
| `400` | `missing_face_image` / `invalid_face_image` | 缺少 `face_liveness` 或 `human_id` 所需的 Base64 自拍图像，或格式非法 |
| `400` | `missing_human_id_proof` | 未提供已注册 HumanID 证明、`humanIdToken`、`qrImageBase64` 或 `biometricValidationId` |
| `400` | `humanid_proof_requires_biometric` | 提交了 `humanIdToken` 但未提供实时自拍（`image`、`faceBase64` 或 `selfie`） |
| `401` | `end_user_session_required` / `session_invalid` | 缺失、已过期或已被吊销的终端用户 `AuthSession` JWT |
| `403` | `step_up_subject_mismatch` / `step_up_tenant_mismatch` | 调用用户或证明记录属于不同的 `AuthUser`、项目或客户端 |
| `403` | `step_up_method_not_allowed` | 提交的 `method` 不在当前质询的 `allowedMethods` 列表中 |
| `403` | `invalid_totp_code` / `totp_code_replayed` / `invalid_recovery_code` | 无效或已使用过的 TOTP 动态码 / 恢复码 |
| `403` | `face_not_enrolled` / `liveness_failed` / `face_mismatch` | 用户缺少已注册人脸参考、活体 PAD 检测失败，或 1:1 人脸比对未通过 |
| `403` | `human_id_not_verified` / `human_id_not_validated` | HumanID 证明解密失败，或关联的 `BiometricValidation` 未通过验证 |
| `403` | `kyc_not_completed` / `kyc_not_validated` / `kyc_document_mismatch` | 用户没有配备 `ACTIVE` `DocumentValidation`（或人工审批）的 `COMPLETED` `AppRegistration`，或 `documentNumber` 不匹配 |
| `403` | `step_up_action_hash_mismatch` / `step_up_action_mismatch` | 证明令牌签发给不同的操作类型，或 `actionMetadata` 被篡改 |
| `404` | `step_up_not_found` / `mfa_not_enrolled` / `kyc_record_not_found` | 质询、TOTP 因素或 KYC 记录不存在 |
| `409` | `step_up_already_completed` / `step_up_proof_replayed` | 质询已完成，或单次有效的 `biometricValidationId` / KYC 证明被重复提交 |
| `410` | `step_up_expired` / `human_id_proof_expired` / `kyc_proof_expired` | 质询超过有效期（TTL），或 HumanID / KYC 证明签发已超过 15 分钟 |
| `429` | `mfa_locked_out` | 连续 5 次 TOTP 验证失败触发 5 分钟锁定 |

---

## 相关指南

- [GA 阶跃认证 API](/verifik-zh/access/step-up-authentication/)
- [控制台配置向导与演练场](/verifik-zh/access/console-setup-and-playground/)
- [SmartAccess SDK（`@verifik/access*`）](/verifik-zh/access/sdks/)
