---
id: react
title: React SDK (@verifik/access-react)
sidebar_label: "React SDK (@verifik/access-react)"
description: SmartAccess 向けの React Context プロバイダー、フック（useVerifikAuth、useStepUp、usePasskeys、useSessions）、SignInButton、および StepUpGuard コンポーネント
slug: /access/sdks/react
---

# React SDK (`@verifik/access-react`)

`@verifik/access-react` は [`@verifik/access`](/verifik-ja/access/sdks/core) を基盤とした React Context、フック、および UI コンポーネントを提供します。`react >= 18.0.0`（React 18 および 19 に対応）が必要です。

```bash
npm install @verifik/access @verifik/access-react
```

---

## エクスポートされる API

| エクスポート | 種類 | 説明 |
| --- | --- | --- |
| `VerifikAccessProvider` | コンポーネント | `VerifikAccessClient` を初期化し、マウント時にセッションを復元して、認証・Step-Up・パスキー・セッションの状態を提供します |
| `useVerifikAuth()` | フック | セッション状態、OIDC PKCE `login`、`handleCallback`、`logout`、`refreshSession`、`getAccessToken` |
| `useStepUp()` | フック | Step-Up チャレンジのライフサイクル、`createSelfChallenge`、`startSelfStepUp`、`launchStepUp`、付与キャッシュ（`hasVerifiedAction`、`clearStepUp`）、`sandbox` 状態 |
| `usePasskeys()` | フック | パスキー状態（`passkeys`、`rpId`）+ `listPasskeys`、`registerPasskey`、`authenticateWithPasskey`、`renamePasskey`、`deletePasskey` |
| `useSessions()` | フック | アクティブセッション状態 + `listSessions`、`revokeSession`、`revokeAllSessions` |
| `SignInButton` | コンポーネント | ローディング状態およびコールバック prop とともに `login(authorizeOptions)` を実行するアクセシブルな `<button type="button">` |
| `StepUpGuard` | コンポーネント | 検証済み Step-Up `action` で子 UI を保護し、検証完了まではフォールバックまたはデフォルトの検証ボタンを描画します |

---

## 1. プロバイダーの設定 (`VerifikAccessProvider`)

アプリケーションのルートを `VerifikAccessProvider` でラップします。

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
        console.debug("認証状態:", isAuthenticated, user?.sub);
      }}
    >
      {children}
    </VerifikAccessProvider>
  );
}
```

### `VerifikAccessProviderProps`

- `config?: VerifikAccessClientConfig` — `VerifikAccessClient` に渡される設定オブジェクト。
- `client?: VerifikAccessClient` — 事前に生成したクライアントインスタンス（任意）。
- `initialUser?: VerifikUser | null` — SSR ハイドレーションやテスト用の初期ユーザー（任意）。
- `autoLoadSession?: boolean` — マウント時の自動セッション復元をスキップする場合は `false` に設定します（デフォルト `true`）。
- `onAuthStateChange?: ({ isAuthenticated, user }) => void` — `user` が変化した際に呼び出されるコールバック。

---

## 2. フックリファレンス

### `useVerifikAuth()`

戻り値:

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

`/callback` ルートで OIDC リダイレクトを処理します。

```tsx
import { useEffect } from "react";
import { useVerifikAuth } from "@verifik/access-react";

export function AuthCallbackPage() {
  const { handleCallback, error } = useVerifikAuth();

  useEffect(() => {
    void handleCallback();
  }, [handleCallback]);

  if (error) return <p role="alert">{error.message}</p>;
  return <p>サインインを完了しています...</p>;
}
```

### `useStepUp()`

戻り値:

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

戻り値:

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

`deletePasskey` が成功し `rpId` と `userId` が判明している場合、`usePasskeys()` は `safeSignalAllAcceptedCredentials` 経由でブラウザのパスワードマネージャーを自動的に同期します。`registerPasskey` または `deletePasskey` が `code === "step_up_required"` の `VerifikAccessError` をスローした場合は、`error.actionType`（`"account.passkey.register"` / `"account.passkey.delete"`）を参照して `startSelfStepUp(error.actionType)`（または `createSelfChallenge` + `launchStepUp`）を実行し、`stepUpProof` を渡して再試行してください。

### `useSessions()`

戻り値:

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

## 3. コンポーネント (`SignInButton` & `StepUpGuard`)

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
        label="Verifik でサインイン"
        loadingLabel="リダイレクト中..."
        authorizeOptions={{ scope: "openid profile email offline_access" }}
      />
    );
  }

  return (
    <section>
      <p>サインイン中のアカウント: {user?.email}</p>

      <StepUpGuard
        action="wire_transfer"
        maxAgeSeconds={300}
        onRequestChallenge={async () => {
          const res = await fetch("/api/step-up/wire-transfer", { method: "POST" });
          const data = await res.json();
          return data.challengeId;
        }}
        verifyLabel="認証して送金を承認"
        onVerified={(grant) => console.debug("Step-Up 検証完了:", grant.proofToken)}
      >
        <button type="button">銀行振込を実行</button>
      </StepUpGuard>

      <button type="button" onClick={() => void listPasskeys()}>
        パスキーを更新 ({passkeys.length})
      </button>
      <button type="button" onClick={() => void registerPasskey({ deviceName: "My Laptop" })}>
        パスキーを追加
      </button>
      <button type="button" onClick={() => void listSessions()}>
        アクティブセッション ({sessions.length})
      </button>
      <button type="button" onClick={() => void revokeAllSessions({ excludeCurrent: true })}>
        他の端末からサインアウト
      </button>
      <button type="button" onClick={() => void logout({ redirect: true })}>
        サインアウト
      </button>
    </section>
  );
}
```

### `StepUpGuardProps`

- `action: string` — `children` のロックを解除するために必要なアクション名。
- `maxAgeSeconds?: number` — キャッシュされた付与の有効期限（秒）の上限（任意）。
- `challengeId?: string` — 静的なチャレンジ ID、または `onRequestChallenge?: () => Promise<string>`（セルフサービスチャレンジ向けの `selfService?: boolean` も可）を指定できます。
- `onVerified?: (grant: StepUpProofGrant) => void`（`grant.sandbox?: boolean` を含む）および `onError?: (error: Error) => void`。
- `fallback?: ReactNode | ((ctx: { action, isVerifying, error, verify }) => ReactNode)` — ロック状態のときに描画するカスタム UI。
