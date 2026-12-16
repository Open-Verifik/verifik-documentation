# 认证用户、会话与签名 Webhook

> 管理统一的 SmartAccess 终端用户身份目录、服务端与自助 AuthSession、终端用户令牌边界作用域、GDPR 擦除以及 HMAC-SHA256 签名的 auth.* Webhook
> Canonical docs: https://docs.verifik.co/verifik-zh/access/users-sessions-webhooks/

SmartAccess 提供统一的按项目隔离的 **`AuthUser`** 用户目录、服务端 **`AuthSession`** 会话生命周期追踪（同时支持管理员治理与终端用户自助管理）、严格的**终端用户令牌边界隔离**，以及用于实时后端事件同步的 **HMAC-SHA256 签名 `auth.*` Webhook**。

---

## 1. 统一认证用户目录（`/v3/auth/users`）

每一次成功的 SmartAccess 认证（邮件 OTP、手机 OTP、魔法链接、通行密钥、人脸活体检测或 HumanID）都会自动创建或更新与当前项目绑定的 `AuthUser` 记录，并关联其已验证的 `identities`。

以下所有端点均需携带具备 `smartAccess` 权限的管理员 JWT（`Authorization: Bearer `）：

| 端点 | 方法 | 说明 |
| --- | --- | --- |
| `/v3/auth/users` | `GET` | 分页用户目录（`project`、`search`、`status=active\|blocked\|all`、`page`、`perPage`、`sort`） |
| `/v3/auth/users/:id` | `GET` | 用户详情档案，包含 `identities`、`mfaEnabled`、`activeSessionCount` 与 `recentSessions` |
| `/v3/auth/users/:id/block` | `POST` | 封禁用户（`{ "reason": "fraud_check" }`），立即吊销其所有活跃 `AuthSession` 及待验证的魔法链接 |
| `/v3/auth/users/:id/unblock` | `POST` | 将已封禁用户恢复为 `active` 状态 |
| `/v3/auth/users/:id` | `DELETE` | **GDPR 擦除** — 永久删除该 `AuthUser` 及其全部 `AuthSession`、`PasskeyCredential`、`MfaFactor` 与待处理的 `MagicLinkToken` |

---

## 2. 服务端会话引擎（`/v3/auth/sessions`）

在 `ProjectFlow.sessionSettings` 上配置项目级会话策略：

| 配置项 | 默认值 | 取值范围 | 说明 |
| --- | --- | --- | --- |
| `accessTokenTtlSeconds` | `900`（15 分钟） | `60`–`86400` | 签发的访问 JWT 有效期 |
| `sessionTtlSeconds` | `86400`（24 小时） | `300`–`2592000` | 服务端会话绝对最长生命周期 |
| `idleTimeoutSeconds` | `0`（已关闭） | `0`–`86400` | 滑动非活跃超时时间 |
| `maxActiveSessions` | `10` | `1`–`100` | 单用户最大并发活跃会话数（超出时自动淘汰最旧会话） |
| `singleSessionOnly` | `false` | boolean | 当用户在新设备登录时，自动吊销所有既有会话 |

### 会话管理端点（管理员与终端用户自助）

| 端点 | 方法 | 认证方式 | 说明 |
| --- | --- | --- | --- |
| `/v3/auth/sessions` | `GET` | 管理员 JWT 或终端用户 JWT | 列出会话（`status=active\|revoked\|expired\|all`、`page`、`perPage`）。管理员令牌可按 `project` / `authUser` 筛选；终端用户令牌严格锁定至自身的 `{ authUser, project }` 并在当前活跃会话返回 `isCurrent: true` |
| `/v3/auth/sessions/:id/revoke` | `POST` | 管理员 JWT 或终端用户 JWT | 立即吊销单个会话（`{ "reason": "user_revoked" }`）。若终端用户尝试操作其他用户或项目的会话则失败关闭（`404:not_found`） |
| `/v3/auth/sessions/revoke-all` | `POST` | 管理员 JWT 或终端用户 JWT | 批量吊销活跃会话。管理员可传 `{ "authUser": "..." }` 或 `{ "project": "..." }`；终端用户仅可吊销本人活跃会话，并可通过 `{ "excludeCurrent": true }`（默认 `true`，亦支持 `excludeSessionId`）保留当前会话。自助调用可能需要提供 `stepUpProof` / `x-step-up-proof`（`action_type: "account.sessions.revoke_all"` 的 `403:step_up_required`、`409:step_up_proof_replayed`、`401:session_invalid`） |

### 终端用户自助门户与令牌边界

终端用户可以在托管的 `/account/security` 门户中或直接调用自助 `/v3/auth/sessions*` 与 `/v3/auth/passkeys*` API（由显式默认拒绝白名单隔离保护）来查看活跃会话、管理通行密钥并配置 TOTP MFA。当变更操作返回 `403:step_up_required`（`action_type`：`account.sessions.revoke_all`、`account.passkey.register`、`account.passkey.delete`）时，客户端通过 `POST /v3/auth/step-up/self` 发起验证并携带 `x-step-up-proof` 或 `stepUpProof` 重试（包含 `register/options` + `register/verify` 单凭证绑定及 `409:last_factor_cannot_be_removed` 保护）。自助端点、租户/主体锁定及完整的终端用户令牌边界白名单请参阅 **[托管安全门户与自助 API](/verifik-zh/access/security-portal/)**。

---

## 3. HMAC-SHA256 签名的 `auth.*` Webhook

当您的 SmartAccess `ProjectFlow` 关联了 Webhook 且配置了签名密钥时，Verifik 会在每次认证生命周期事件发生时，通过 HTTPS（内置 SSRF 防护）发送标准化签名 JSON 事件。

### Webhook 签名管理端点（管理员）

| 端点 | 方法 | 说明 |
| --- | --- | --- |
| `/v3/auth/webhooks/:projectFlowId/signing` | `GET` | 查看 Webhook URL、签名密钥预览（`whsec_••••xxxx`）以及可用的 `auth.*` 事件类型 |
| `/v3/auth/webhooks/:projectFlowId/signing/rotate` | `POST` | 生成或轮换 `whsec_...` 签名密钥（明文仅展示一次；静态存储采用 AES-256-GCM 加密） |
| `/v3/auth/webhooks/:projectFlowId/test` | `POST` | 向关联的 Webhook URL 发送一条已签名的 `auth.webhook.test` 测试投递并返回投递状态 |

### 事件目录

点击下方任意 `auth.*` 事件，即可查看精确的签名 JSON 信封、HTTP 请求头、字段参考与接收端代码示例：

| 事件类型 | 触发时机 | 参考 (.md) |
| --- | --- | --- |
| `auth.login.succeeded` | Fired whenever an end user completes SmartAccess authentication and a server-side `AuthSession` + access JWT are issued. | [auth.login.succeeded](https://docs.verifik.co/verifik-zh/resources/webhooks/events/auth-login-succeeded.md) |
| `auth.session.revoked` | Fired when a single `AuthSession` or all active sessions for a user are revoked by the user or an operator. | [auth.session.revoked](https://docs.verifik.co/verifik-zh/resources/webhooks/events/auth-session-revoked.md) |
| `auth.user.blocked` | Fired when an operator blocks an `AuthUser`, immediately revoking all active sessions and pending magic links. | [auth.user.blocked](https://docs.verifik.co/verifik-zh/resources/webhooks/events/auth-user-blocked.md) |
| `auth.user.unblocked` | Fired when an operator restores a previously blocked `AuthUser` back to `active` status. | [auth.user.unblocked](https://docs.verifik.co/verifik-zh/resources/webhooks/events/auth-user-unblocked.md) |
| `auth.user.erased` | Terminal compliance event fired when an operator permanently erases an `AuthUser` along with all sessions, passkeys, MFA factors, and tokens. | [auth.user.erased](https://docs.verifik.co/verifik-zh/resources/webhooks/events/auth-user-erased.md) |
| `auth.passkey.registered` | Fired when an end user registers a new FIDO2 / WebAuthn passkey credential on their SmartAccess account. | [auth.passkey.registered](https://docs.verifik.co/verifik-zh/resources/webhooks/events/auth-passkey-registered.md) |
| `auth.passkey.revoked` | Fired when a FIDO2 passkey credential is deleted or revoked by the user or an operator. | [auth.passkey.revoked](https://docs.verifik.co/verifik-zh/resources/webhooks/events/auth-passkey-revoked.md) |
| `auth.mfa.enrolled` | Fired when an end user confirms enrollment of a TOTP authenticator app for multi-factor authentication. | [auth.mfa.enrolled](https://docs.verifik.co/verifik-zh/resources/webhooks/events/auth-mfa-enrolled.md) |
| `auth.mfa.reset` | Fired when an operator resets a user's enrolled MFA factors (for example during verified account recovery). | [auth.mfa.reset](https://docs.verifik.co/verifik-zh/resources/webhooks/events/auth-mfa-reset.md) |
| `auth.account_locked` | Fired when SmartAccess Risk Shield or repeated failed OTP attempts temporarily lock an account. | [auth.account_locked](https://docs.verifik.co/verifik-zh/resources/webhooks/events/auth-account-locked.md) |
| `auth.new_device` | Fired when a successful login is detected from a previously unseen device fingerprint or user agent. | [auth.new_device](https://docs.verifik.co/verifik-zh/resources/webhooks/events/auth-new-device.md) |
| `auth.step_up_completed` | Fired when an end user completes an action-bound AAL2 Step-Up authentication challenge (includes `sandbox: true \| false`). | [auth.step_up_completed](https://docs.verifik.co/verifik-zh/resources/webhooks/events/auth-step-up-completed.md) |
| `auth.webhook.test` | Synthetic signed event dispatched by `POST /v3/auth/webhooks/:projectFlowId/test` to verify HMAC-SHA256 verification and connectivity. | [auth.webhook.test](https://docs.verifik.co/verifik-zh/resources/webhooks/events/auth-webhook-test.md) |

### 请求头与负载信封

每次投递均包含以下请求头与 JSON 结构：

```http
POST https://your-backend.example.com/webhooks/verifik
Content-Type: application/json
X-Verifik-Event: auth.login.succeeded
X-Verifik-Delivery: evt_4f9b0c2e8a1d7c6b5e4a3f21
X-Verifik-Timestamp: 1796070000
X-Verifik-Signature: t=1796070000,v1=9e8f...64_hex_chars...
```

```json
{
  "id": "evt_4f9b0c2e8a1d7c6b5e4a3f21",
  "type": "auth.login.succeeded",
  "created": 1796070000,
  "projectId": "YOUR_PROJECT_ID",
  "projectFlowId": "YOUR_PROJECT_FLOW_ID",
  "data": {
    "authUserId": "USER_ID",
    "sessionId": "SESSION_ID",
    "email": "alex@example.com",
    "method": "magicLink",
    "amr": ["ema", "mlk"],
    "acr": "aal1",
    "mfaPending": false
  }
}
```

### 签名校验（Node.js）

务必针对**原始请求体字节流**（在 JSON 解析之前）校验 `X-Verifik-Signature`，并拒绝超过 5 分钟（`300` 秒）的旧时间戳以防重放攻击：

```js
import crypto from "crypto";

export function verifyVerifikWebhook(rawBody, signatureHeader, signingSecret, toleranceSeconds = 300) {
  if (!signatureHeader || !signingSecret) return false;

  const parts = Object.fromEntries(
    signatureHeader.split(",").map((segment) => {
      const idx = segment.indexOf("=");
      return [segment.slice(0, idx).trim(), segment.slice(idx + 1).trim()];
    })
  );

  const timestamp = Number(parts.t);
  if (!Number.isFinite(timestamp) || Math.abs(Math.floor(Date.now() / 1000) - timestamp) > toleranceSeconds) {
    return false;
  }

  const expected = crypto
    .createHmac("sha256", signingSecret)
    .update(`${timestamp}.${rawBody}`, "utf8")
    .digest("hex");

  const actualBuf = Buffer.from(parts.v1 || "", "hex");
  const expectedBuf = Buffer.from(expected, "hex");
  return actualBuf.length === expectedBuf.length && crypto.timingSafeEqual(actualBuf, expectedBuf);
}
```

### 签名校验（Python）

```python
import hashlib
import hmac
import time

def verify_verifik_webhook(
    raw_body: bytes,
    signature_header: str,
    signing_secret: str,
    tolerance_seconds: int = 300,
) -> bool:
    if not signature_header or not signing_secret:
        return False

    parts = {}
    for segment in signature_header.split(","):
        if "=" in segment:
            k, v = segment.split("=", 1)
            parts[k.strip()] = v.strip()

    try:
        timestamp = int(parts.get("t", "0"))
    except ValueError:
        return False

    if abs(int(time.time()) - timestamp) > tolerance_seconds:
        return False

    signed_payload = f"{timestamp}.".encode("utf-8") + raw_body
    expected = hmac.new(
        signing_secret.encode("utf-8"),
        signed_payload,
        hashlib.sha256,
    ).hexdigest()

    return hmac.compare_digest(parts.get("v1", ""), expected)
```
