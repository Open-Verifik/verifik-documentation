---
id: react
title: React SDK (@verifik/access-react)
description: React Context provider, hooks (useVerifikAuth, useStepUp, usePasskeys, useSessions), SignInButton, and StepUpGuard components for SmartAccess
slug: /access/sdks/react
---

# React SDK (`@verifik/access-react`)

`@verifik/access-react` provides React Context, hooks, and UI components powered by [`@verifik/access`](/access/sdks/core). Requires `react >= 18.0.0` (React 18 and 19 supported).

```bash
npm install @verifik/access @verifik/access-react
```

---

## Exported API

| Export | Kind | Description |
| --- | --- | --- |
| `VerifikAccessProvider` | Component | Initializes `VerifikAccessClient`, hydrates session on mount, and exposes auth, Step-Up, Passkeys, and Sessions state |
| `useVerifikAuth()` | Hook | Session state, OIDC PKCE `login`, `handleCallback`, `logout`, `refreshSession`, `getAccessToken` |
| `useStepUp()` | Hook | Step-Up challenge lifecycle, `createSelfChallenge`, `startSelfStepUp`, `launchStepUp`, grant caching (`hasVerifiedAction`, `clearStepUp`), `sandbox` state |
| `usePasskeys()` | Hook | Passkeys state (`passkeys`, `rpId`) + `listPasskeys`, `registerPasskey`, `authenticateWithPasskey`, `renamePasskey`, `deletePasskey` |
| `useSessions()` | Hook | Active sessions state + `listSessions`, `revokeSession`, `revokeAllSessions` |
| `SignInButton` | Component | Accessible `<button type="button">` triggering `login(authorizeOptions)` with loading and callback props |
| `StepUpGuard` | Component | Protects child UI behind a verified Step-Up `action`, rendering a fallback or default verify button until verified |

---

## 1. Provider Setup (`VerifikAccessProvider`)

Wrap your application root with `VerifikAccessProvider`:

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
        console.debug("Auth state:", isAuthenticated, user?.sub);
      }}
    >
      {children}
    </VerifikAccessProvider>
  );
}
```

### `VerifikAccessProviderProps`

- `config?: VerifikAccessClientConfig` — Configuration passed to `VerifikAccessClient`.
- `client?: VerifikAccessClient` — Optional pre-constructed client instance.
- `initialUser?: VerifikUser | null` — Optional initial user for SSR hydration or tests.
- `autoLoadSession?: boolean` — Set `false` to skip automatic session hydration on mount (default `true`).
- `onAuthStateChange?: ({ isAuthenticated, user }) => void` — Callback invoked when `user` changes.

---

## 2. Hooks Reference

### `useVerifikAuth()`

Returns:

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

Handle the OIDC redirect on your `/callback` route:

```tsx
import { useEffect } from "react";
import { useVerifikAuth } from "@verifik/access-react";

export function AuthCallbackPage() {
  const { handleCallback, error } = useVerifikAuth();

  useEffect(() => {
    void handleCallback();
  }, [handleCallback]);

  if (error) return <p role="alert">{error.message}</p>;
  return <p>Completing sign-in...</p>;
}
```

### `useStepUp()`

Returns:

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

Returns:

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

When `deletePasskey` succeeds and `rpId` + `userId` are known, `usePasskeys()` automatically synchronizes the browser's password manager via `safeSignalAllAcceptedCredentials`. If `registerPasskey` or `deletePasskey` throws `VerifikAccessError` with `code === "step_up_required"`, inspect `error.actionType` (`"account.passkey.register"` / `"account.passkey.delete"`), run `startSelfStepUp(error.actionType)` (or `createSelfChallenge` + `launchStepUp`), and retry with `stepUpProof`.

### `useSessions()`

Returns:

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

## 3. Components (`SignInButton` & `StepUpGuard`)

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
        label="Sign in with Verifik"
        loadingLabel="Redirecting..."
        authorizeOptions={{ scope: "openid profile email offline_access" }}
      />
    );
  }

  return (
    <section>
      <p>Signed in as {user?.email}</p>

      <StepUpGuard
        action="wire_transfer"
        maxAgeSeconds={300}
        onRequestChallenge={async () => {
          const res = await fetch("/api/step-up/wire-transfer", { method: "POST" });
          const data = await res.json();
          return data.challengeId;
        }}
        verifyLabel="Verify to approve transfer"
        onVerified={(grant) => console.debug("Step-Up verified:", grant.proofToken)}
      >
        <button type="button">Execute Wire Transfer</button>
      </StepUpGuard>

      <button type="button" onClick={() => void listPasskeys()}>
        Refresh Passkeys ({passkeys.length})
      </button>
      <button type="button" onClick={() => void registerPasskey({ deviceName: "My Laptop" })}>
        Add Passkey
      </button>
      <button type="button" onClick={() => void listSessions()}>
        Active Sessions ({sessions.length})
      </button>
      <button type="button" onClick={() => void revokeAllSessions({ excludeCurrent: true })}>
        Sign out other devices
      </button>
      <button type="button" onClick={() => void logout({ redirect: true })}>
        Sign out
      </button>
    </section>
  );
}
```

### `StepUpGuardProps`

- `action: string` — Action name required to unlock `children`.
- `maxAgeSeconds?: number` — Optional freshness limit for cached grants.
- `challengeId?: string` — Static challenge ID, or supply `onRequestChallenge?: () => Promise<string>` (or `selfService?: boolean` for self-service challenges).
- `onVerified?: (grant: StepUpProofGrant) => void` (with `grant.sandbox?: boolean`) & `onError?: (error: Error) => void`.
- `fallback?: ReactNode | ((ctx: { action, isVerifying, error, verify }) => ReactNode)` — Custom locked-state UI.
