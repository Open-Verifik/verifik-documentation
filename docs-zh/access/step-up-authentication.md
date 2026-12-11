---
id: step-up-authentication
title: GA 阶跃认证 API
description: 使用支持 5 种验证因素（通行密钥、TOTP、人脸活体检测、HumanID、Gov KYC）的失败关闭 AAL2 质询与 ES256 JWKS 证明令牌保护高风险用户操作（如银行转账、打款审批、角色变更）
slug: /access/step-up-authentication
---

# GA 阶跃认证 API

**阶跃认证 API（Step-Up Authentication API）** 让任意后端应用 —— 即便未使用 SmartAccess 作为主登录系统 —— 都能通过**失败关闭且与精确操作负载绑定的加密质询**，保护敏感操作（如银行转账、打款审批、更改邮箱或注销账号）。

---

## 操作绑定阶跃认证的工作原理

1. 您的后端向 `POST /v3/auth/step-up` 发送包含 `actionType` 与 `actionMetadata`（例如 `{ "amount": 2500, "currency": "USD", "beneficiary": "acct_99" }`）的请求。
2. Verifik 基于规范化的 `{ actionType, actionMetadata }` 计算确定性的 SHA-256 **`actionHash`**，并返回短期有效的 `challengeId`（`60`–`900` 秒，默认 `300`）与托管的 `challengeUrl`（`https://access.verifik.co/step-up/:challengeId`）。
3. 终端用户在托管界面（或通过您的自定义客户端）使用 **5 种受支持阶跃因素**之一完成验证：`passkey`、`totp`、`face_liveness`、`human_id` 或 `kyc`。
4. Verifik 原子化地将质询状态从 `pending` 流转为 `completed`（防止并发双花签发与凭证重放），签发一枚 **5 分钟有效的 ES256 阶跃证明 JWT**（`typ: "verifik.step_up+jwt"`，使用发布在 `/.well-known/jwks.json` 的轮换密钥签名），并触发签名的 **`auth.step_up_completed`** Webhook。
5. 若配置了经校验的 `returnUrl`，托管界面将重定向至 `<returnUrl>?step_up_proof=<JWT>&challenge_id=<CHALLENGE_ID>`。您的后端通过 JWKS 离线校验或调用 `POST /v3/auth/step-up/verify` 来验证 `proofToken` —— 确认加密签名、`expectedSub` 以及 `action_hash` 与即将执行的交易完全一致。

---

## 端点一览

| 端点 | 方法 | 认证方式 | 用途 |
| --- | --- | --- | --- |
| `/v3/auth/step-up` | `POST` | 管理员 JWT（`smartAccess:update`） | 创建操作绑定的阶跃质询 |
| `/v3/auth/step-up/self` | `POST` | 终端用户 JWT | 创建自助阶跃质询（`action_type`：`account.sessions.revoke_all`、`account.passkey.register`、`account.passkey.delete`） |
| `/v3/auth/step-up/:id` | `GET` | 管理员 JWT（`smartAccess:read`） | 查询质询状态（`pending`、`completed`、`expired`、`failed`）、`verifiedMethod`、`amr` 与 `sandbox` |
| `/v3/auth/step-up/:id/inspect` | `GET` | 终端用户 JWT | 获取质询品牌配置、`allowedMethods`、当前用户的 `availableForUser` 因素资格与 `sandbox` |
| `/v3/auth/step-up/:id/passkey/options` | `POST` | 终端用户 JWT | 为通行密钥阶跃验证生成限定到当前用户的 WebAuthn 断言选项（`rpId` 与受限 `allowCredentials`） |
| `/v3/auth/step-up/:id/complete` | `POST` | 终端用户 JWT | 校验 5 种允许的验证因素之一并签发 ES256 `proofToken`（每质询 + IP 每 `60s` 限 `10` 次请求） |
| `/v3/auth/step-up/verify` | `POST` | 管理员 JWT（`smartAccess:read`） | 服务端校验 `proofToken`、`expectedActionType`、`expectedActionMetadata` / `expectedActionHash`、`expectedSub` 与 `sandbox` |

---

## 支持的阶跃验证方式（`allowedMethods`）

每个质询均通过 `allowedMethods`（默认为 `["passkey", "totp"]`）从 5 种受支持方式中指定允许的验证因素：

| 方式 | 验证因素 | 生成的 `amr` | 验证规则 |
| --- | --- | --- | --- |
| `totp` | RFC 6238 验证器应用或恢复码 | `["otp"]` 或 `["rec"]` | 验证 6 位 TOTP 动态码（`±30s` 窗口，原子时间步防重放）或 8 位一次性恢复码 |
| `passkey` | FIDO2 / WebAuthn 通行密钥 | `["hwk", "uv"]` | 将 `allowCredentials` 严格限定至已登录的 `AuthUser`，并校验绑定到该用户的断言 |
| `face_liveness` | 被动人脸活体检测 + 1:1 人脸比对 | `["bio", "face"]` | 运行实时防伪活体检测并与用户已注册的人脸参考执行 1:1 比对（未注册人脸时失败关闭） |
| `human_id` | 零知识 HumanAuthn 证明 | `["bio", "zkp"]` | 校验已注册的零知识 HumanID 证明 + 实时自拍、HumanID 证明字符串/二维码 + 实时自拍或新鲜的 `biometricValidationId`（`<= 15 min`），校验租户、项目与主体匹配并实施原子防重放 |
| `kyc` | 已通过的政府证件 KYC | `["kyc", "idv"]` | 确认同一用户与项目下存在近期（`<= 15 min`）状态为 `COMPLETED` 的入驻 `AppRegistration` 及状态为 `ACTIVE` 且未被替代的 `DocumentValidation`（或显式人工 KYC 审批通过），并实施单次防重放保护（`409:step_up_proof_replayed`、`410:kyc_proof_expired`） |

---

## 分步 API 调用流程

### 1. 创建质询（业务后端）

```http
POST https://api.verifik.co/v3/auth/step-up
Authorization: Bearer <OPERATOR_JWT>
Content-Type: application/json
```

```json
{
  "projectId": "YOUR_PROJECT_ID",
  "projectFlowId": "YOUR_PROJECT_FLOW_ID",
  "authUserId": "AUTH_USER_ID",
  "actionType": "wire_transfer",
  "actionMetadata": {
    "amount": 2500,
    "currency": "USD",
    "beneficiary": "acct_99"
  },
  "allowedMethods": ["passkey", "totp", "face_liveness", "human_id", "kyc"],
  "returnUrl": "https://your-app.example.com/smart-access-callback",
  "ttlSeconds": 300
}
```

- 主体绑定必须至少提供 `authUserId`、`externalUserId` 或 `email` 之一。未绑定主体的质询将失败关闭（`403:step_up_subject_mismatch`）。
- 若传入 `returnUrl`，必须为 `https://`（本地开发支持 `http://localhost` / `http://127.0.0.1`），且其来源必须匹配 `ProjectFlow` 的 `integrations.redirectUrl` 或 `oauth.redirectUris`。

**响应（`201 Created`）：**

```json
{
  "data": {
    "challengeId": "stpu_4f9b0c2e8a1d7c6b5e4a3f21",
    "status": "pending",
    "projectId": "YOUR_PROJECT_ID",
    "projectFlowId": "YOUR_PROJECT_FLOW_ID",
    "authUserId": "AUTH_USER_ID",
    "externalUserId": null,
    "actionType": "wire_transfer",
    "actionHash": "a7c1...",
    "allowedMethods": ["passkey", "totp", "face_liveness", "human_id", "kyc"],
    "returnUrl": "https://your-app.example.com/smart-access-callback",
    "expiresAt": "2026-12-10T20:05:00.000Z",
    "challengeUrl": "https://access.verifik.co/step-up/stpu_4f9b0c2e8a1d7c6b5e4a3f21"
  }
}
```

### 2. 检查质询与可用验证因素（终端用户）

```http
GET https://api.verifik.co/v3/auth/step-up/stpu_4f9b0c2e8a1d7c6b5e4a3f21/inspect
Authorization: Bearer <END_USER_JWT>
```

**响应（`200 OK`）：**

```json
{
  "data": {
    "challengeId": "stpu_4f9b0c2e8a1d7c6b5e4a3f21",
    "status": "pending",
    "projectId": "YOUR_PROJECT_ID",
    "projectFlowId": "YOUR_PROJECT_FLOW_ID",
    "projectName": "Acme Banking",
    "branding": {},
    "actionType": "wire_transfer",
    "actionHash": "a7c1...",
    "allowedMethods": ["passkey", "totp", "face_liveness", "human_id", "kyc"],
    "returnUrl": "https://your-app.example.com/smart-access-callback",
    "availableForUser": {
      "totp": true,
      "passkey": true,
      "face_liveness": true,
      "human_id": false,
      "kyc": true
    },
    "sandbox": false,
    "expiresAt": "2026-12-10T20:05:00.000Z"
  }
}
```

### 3. 完成质询（5 种因素）

将用户重定向至托管的 `challengeUrl`（`https://access.verifik.co/step-up/<CHALLENGE_ID>?token=<END_USER_JWT>`），或直接通过 API / [`@verifik/access`](/verifik-zh/access/sdks/core/) 调用 `POST /v3/auth/step-up/:challengeId/complete`。

关于全部 5 种验证方式（`passkey`、`totp`、`face_liveness`、`human_id`、`kyc`）的详细请求/响应负载、托管界面行为及错误码，请参阅 **[阶跃验证方式](/verifik-zh/access/step-up-methods/)**。

---

## 执行操作前校验凭证

### 服务端 API 校验

```http
POST https://api.verifik.co/v3/auth/step-up/verify
Authorization: Bearer <OPERATOR_JWT>
Content-Type: application/json
```

```json
{
  "proofToken": "<ES256_PROOF_JWT>",
  "expectedActionType": "wire_transfer",
  "expectedActionMetadata": {
    "amount": 2500,
    "currency": "USD",
    "beneficiary": "acct_99"
  },
  "expectedSub": "AUTH_USER_ID"
}
```

*（您也可以直接传入 `expectedActionHash` 替代 `expectedActionMetadata`。）*

**响应（`200 OK`）：**

```json
{
  "data": {
    "valid": true,
    "challengeId": "stpu_4f9b0c2e8a1d7c6b5e4a3f21",
    "sub": "AUTH_USER_ID",
    "actionType": "wire_transfer",
    "actionHash": "a7c1...",
    "verifiedMethod": "face_liveness",
    "amr": ["bio", "face"],
    "acr": "aal2",
    "sandbox": false,
    "verifiedAt": "2026-12-10T20:01:00.000Z"
  }
}
```

> **沙盒 / 演示模式（`sandbox: true | false`）：** `complete`、`inspect`、`getChallenge`（`GET /v3/auth/step-up/:id`）、`verify` 以及 `auth.step_up_completed` Webhook 均会返回 `sandbox: true | false`。当生产环境中的演示项目开启 `project.demoMode` 时，阶跃证明会返回 `sandbox: true` 并跳过实时人脸比对与 KYC 时效性检查。生产环境后端必须拒绝 `sandbox === true` 的证明（`@verifik/access` 与 `@verifik/access-nextjs` 默认采用 `allowSandbox: false`）。

若 `actionMetadata` 中的任意字段遭到篡改（例如将 `amount` 从 `2500` 改为 `25000`），校验将失败关闭并返回 **`403`（`step_up_action_hash_mismatch`）**。

### 通过 ES256 JWKS 离线校验（Node.js）

使用 `@verifik/access` 中的 [`verifyStepUpProofToken`](/verifik-zh/access/sdks/core/) 或任意标准 JOSE 库：

```js
import { createRemoteJWKSet, jwtVerify } from "jose";

const JWKS = createRemoteJWKSet(new URL("https://api.verifik.co/.well-known/jwks.json"));

export async function verifyStepUpProof(proofToken, projectId, expectedActionHash) {
  const { payload } = await jwtVerify(proofToken, JWKS, {
    issuer: "https://api.verifik.co",
    audience: projectId,
    algorithms: ["ES256"],
  });

  if (payload.typ !== "verifik.step_up+jwt" || payload.action_hash !== expectedActionHash) {
    throw new Error("无效或操作不匹配的阶跃证明");
  }
  if (payload.sandbox === true) {
    throw new Error("生产环境拒绝沙盒阶跃证明");
  }
  return payload;
}
```

---

## 相关指南与控制台测试

- **[阶跃验证方式](/verifik-zh/access/step-up-methods/)** — 深入解析 `passkey`、`totp`、`face_liveness`、`human_id` 与 `kyc` 请求负载、托管 `/step-up/:challengeId` 体验与错误码。
- **[控制台配置向导与演练场](/verifik-zh/access/console-setup-and-playground/)** — 在项目详情 → **Security** 中交互式测试质询创建、`/smart-access-callback` 凭证检查与 `POST /v3/auth/step-up/verify`。
- **[SmartAccess SDK（`@verifik/access*`）](/verifik-zh/access/sdks/)** — 客户端 `launchStepUp`、React `useStepUp()` / `<StepUpGuard>`、Next.js `requireStepUp()` 与 Angular `verifikStepUpGuard()`。
