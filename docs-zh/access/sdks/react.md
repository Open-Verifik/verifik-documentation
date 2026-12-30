---
id: react
title: React SDK 开发包 (@verifik/access-react)
sidebar_label: "React SDK (@verifik/access-react)"
description: 面向 SmartAccess 的 React Context 提供者、Hooks（useVerifikAuth、useStepUp、usePasskeys、useSessions）、SignInButton 与 StepUpGuard 组件
slug: /access/sdks/react
---

# React SDK（`@verifik/access-react`）

`@verifik/access-react` 基于 [`@verifik/access`](/verifik-zh/access/sdks/core/) 提供 React Context、Hooks 与开箱即用的 UI 组件。要求 `react >= 18.0.0`（支持 React 18 与 19）。

```bash
npm install @verifik/access @verifik/access-react
```

---

## 导出 API 一览

| 导出项 | 类型 | 说明 |
| --- | --- | --- |
| `VerifikAccessProvider` | 组件 | 初始化 `VerifikAccessClient`，在挂载时恢复会话，并向子树暴露认证、阶跃认证、通行密钥与会话状态 |
| `useVerifikAuth()` | Hook | 会话状态、OIDC PKCE `login`、`handleCallback`、`logout`、`refreshSession`、`getAccessToken` |
| `useStepUp()` | Hook | 阶跃质询生命周期、`createSelfChallenge`、`startSelfStepUp`、`launchStepUp`、授权缓存（`hasVerifiedAction`、`clearStepUp`）、`sandbox` 状态 |
| `usePasskeys()` | Hook | 通行密钥状态（`passkeys`、`rpId`）与 `listPasskeys`、`registerPasskey`、`authenticateWithPasskey`、`renamePasskey`、`deletePasskey` |
| `useSessions()` | Hook | 活跃会话状态与 `listSessions`、`revokeSession`、`revokeAllSessions` |
| `SignInButton` | 组件 | 无障碍 `<button type="button">`，触发 `login(authorizeOptions)` 并支持加载态及回调属性 |
| `StepUpGuard` | 组件 | 使用经验证的阶跃 `action` 保护子组件 UI，未验证前渲染降级界面或默认验证按钮 |

---

## 1. Provider 配置（`VerifikAccessProvider`）

在应用根节点包裹 `VerifikAccessProvider`：

```tsx
import { VerifikAccessProvider } from "@verifik/access-react";

export function App({ children }: { children: React.ReactNode }) {
  return (
    <VerifikAccessProvider
      config={{
        baseUrl: "https://api.verifik.co",
        accessAppUrl: "https://access.verifik.co",
        clientId: "sa_client_YOUR_CLIENT_ID",
        redirectUri: "https://your-app.example.com/callback",
      }}
      onAuthStateChange={({ isAuthenticated, user }) => {
        console.debug("认证状态变更:", isAuthenticated, user?.sub);
      }}
    >
      {children}
    </VerifikAccessProvider>
  );
}
```

### `VerifikAccessProviderProps`

- `config?: VerifikAccessClientConfig` — 传递给 `VerifikAccessClient` 的配置对象。
- `client?: VerifikAccessClient` — 可选的预先实例化客户端对象。
- `initialUser?: VerifikUser | null` — 可选的初始用户对象，适用于 SSR 水合或单元测试。
- `autoLoadSession?: boolean` — 设为 `false` 可跳过挂载时的自动会话水合（默认 `true`）。
- `onAuthStateChange?: ({ isAuthenticated, user }) => void` — 当 `user` 发生变化时触发的回调函数。

---

## 2. Hooks 参考

### `useVerifikAuth()`

返回值：

```ts
{
  client,          // VerifikAccessClient
  user,            // VerifikUser | null
  isAuthenticated, // boolean
  isLoading,       // boolean
  error,           // Error | null
  login,           // (options?: AuthorizeUrlOptions) => Promise<AuthorizeUrlResult>
  handleCallback,  // (callbackUrlOrParams?, options?) => Promise<CallbackResult>
  logout,          // (options?: LogoutUrlOptions & { redirect?: boolean }) => Promise<void>
  refreshSession,  // () => Promise<void>
  getAccessToken,  // () => Promise<string | null>
}
```

在 `/callback` 路由中处理 OIDC 重定向：

```tsx
import { useEffect } from "react";
import { useVerifikAuth } from "@verifik/access-react";

export function AuthCallbackPage() {
  const { handleCallback, error } = useVerifikAuth();

  useEffect(() => {
    void handleCallback();
  }, [handleCallback]);

  if (error) return <p role="alert">{error.message}</p>;
  return <p>正在完成登录...</p>;
}
```

### `useStepUp()`

返回值：

```ts
{
  isVerifying,       // boolean
  lastProof,         // StepUpProofGrant | null
  grants,            // Record<string, StepUpProofGrant>
  error,             // Error | null
  createChallenge,     // (params, operatorToken?) => Promise<StepUpChallengeSummary>
  createSelfChallenge, // (actionType, options?, accessToken?) => Promise<StepUpChallengeSummary>
  startSelfStepUp,     // (actionType, options?) => Promise<LaunchStepUpResult>
  inspectChallenge,    // (challengeId, accessToken?) => Promise<StepUpInspectResponse>
  getPasskeyOptions,   // (challengeId, accessToken?) => Promise<{ challengeId, options }>
  completeChallenge,   // (challengeId, payload, accessToken?) => Promise<StepUpCompleteResponse>
  launchStepUp,        // (options: LaunchStepUpOptions & { action?: string }) => Promise<LaunchStepUpResult>
  hasVerifiedAction,   // (action: string, maxAgeSeconds?: number) => boolean
  clearStepUp,         // (action?: string) => void
}
```

### `usePasskeys()`

返回值：

```ts
{
  passkeys,                // PasskeyCredentialRecord[]
  rpId,                    // string | null
  isLoading,               // boolean
  error,                   // Error | null
  listPasskeys,            // (query?, accessToken?) => Promise<PasskeyListResponse>
  registerPasskey,         // (options?: RegisterPasskeyOptions & { stepUpProof? }) => Promise<RegisterPasskeyResult>
  authenticateWithPasskey, // (options?) => Promise<AuthenticatePasskeyResult>
  renamePasskey,           // (id, deviceName, accessToken?) => Promise<PasskeyCredentialRecord>
  deletePasskey,           // (id, optionsOrAccessToken?, accessToken?) => Promise<PasskeyCredentialRecord>
}
```

当 `deletePasskey` 成功且已知 `rpId` 与 `userId` 时，`usePasskeys()` 会自动通过 `safeSignalAllAcceptedCredentials` 同步浏览器的密码管理器。若 `registerPasskey` 或 `deletePasskey` 抛出 `code === "step_up_required"` 的 `VerifikAccessError`，可读取 `error.actionType`（`"account.passkey.register"` / `"account.passkey.delete"`），调用 `startSelfStepUp(error.actionType)`（或 `createSelfChallenge` + `launchStepUp`），随后携带 `stepUpProof` 重试。

### `useSessions()`

返回值：

```ts
{
  sessions,          // AuthSessionRecord[]
  isLoading,         // boolean
  error,             // Error | null
  listSessions,      // (query?, accessToken?) => Promise<AuthSessionListResponse>
  revokeSession,     // (sessionId, reason?, accessToken?) => Promise<AuthSessionRecord>
  revokeAllSessions, // (options?: RevokeAllSessionsOptions & { stepUpProof? }, accessToken?) => Promise<{ revokedCount: number }>
}
```

---

## 3. 组件（`SignInButton` 与 `StepUpGuard`）

```tsx
import {
  useVerifikAuth,
  usePasskeys,
  useSessions,
  SignInButton,
  StepUpGuard,
} from "@verifik/access-react";

export function AccountDashboard() {
  const { user, isAuthenticated, logout } = useVerifikAuth();
  const { passkeys, listPasskeys, registerPasskey } = usePasskeys();
  const { sessions, listSessions, revokeAllSessions } = useSessions();

  if (!isAuthenticated) {
    return (
      <SignInButton
        label="使用 Verifik 登录"
        loadingLabel="正在跳转..."
        authorizeOptions={{ scope: "openid profile email offline_access" }}
      />
    );
  }

  return (
    <section>
      <p>当前登录账号：{user?.email}</p>

      <StepUpGuard
        action="wire_transfer"
        maxAgeSeconds={300}
        onRequestChallenge={async () => {
          const res = await fetch("/api/step-up/wire-transfer", { method: "POST" });
          const data = await res.json();
          return data.challengeId;
        }}
        verifyLabel="验证以批准转账"
        onVerified={(grant) => console.debug("阶跃认证已完成:", grant.proofToken)}
      >
        <button type="button">执行银行转账</button>
      </StepUpGuard>

      <button type="button" onClick={() => void listPasskeys()}>
        刷新通行密钥 ({passkeys.length})
      </button>
      <button type="button" onClick={() => void registerPasskey({ deviceName: "My Laptop" })}>
        添加通行密钥
      </button>
      <button type="button" onClick={() => void listSessions()}>
        活跃会话 ({sessions.length})
      </button>
      <button type="button" onClick={() => void revokeAllSessions({ excludeCurrent: true })}>
        退出其他设备
      </button>
      <button type="button" onClick={() => void logout({ redirect: true })}>
        退出登录
      </button>
    </section>
  );
}
```

### `StepUpGuardProps`

- `action: string` — 解锁 `children` 所需的操作名称。
- `maxAgeSeconds?: number` — 缓存授权的可选时效上限（秒）。
- `challengeId?: string` — 静态质询 ID，或传入 `onRequestChallenge?: () => Promise<string>` 动态生成（也可设置 `selfService?: boolean` 用于自助质询）。
- `onVerified?: (grant: StepUpProofGrant) => void`（含 `grant.sandbox?: boolean`）与 `onError?: (error: Error) => void`。
- `fallback?: ReactNode | ((ctx: { action, isVerifying, error, verify }) => ReactNode)` — 自定义未解锁状态界面。
