---
id: react
title: React SDK (@verifik/access-react)
sidebar_label: "React SDK (@verifik/access-react)"
description: SmartAccess용 React Context 공급자, 훅(useVerifikAuth, useStepUp, usePasskeys, useSessions), SignInButton 및 StepUpGuard 컴포넌트
slug: /access/sdks/react
---

# React SDK (`@verifik/access-react`)

`@verifik/access-react`는 [`@verifik/access`](/verifik-ko/access/sdks/core)를 기반으로 구축된 React Context, 훅 및 UI 컴포넌트를 제공합니다. `react >= 18.0.0`(React 18 및 19 지원)이 필요합니다.

```bash
npm install @verifik/access @verifik/access-react
```

---

## 내보내지는 API

| 내보내기 | 종류 | 설명 |
| --- | --- | --- |
| `VerifikAccessProvider` | 컴포넌트 | `VerifikAccessClient`를 초기화하고, 마운트 시 세션을 복원하며, 인증·Step-Up·패스키·세션 상태를 제공합니다 |
| `useVerifikAuth()` | 훅 | 세션 상태, OIDC PKCE `login`, `handleCallback`, `logout`, `refreshSession`, `getAccessToken` |
| `useStepUp()` | 훅 | Step-Up 챌린지 수명 주기, `createSelfChallenge`, `startSelfStepUp`, `launchStepUp`, 권한 부여 캐싱(`hasVerifiedAction`, `clearStepUp`), `sandbox` 상태 |
| `usePasskeys()` | 훅 | 패스키 상태(`passkeys`, `rpId`) + `listPasskeys`, `registerPasskey`, `authenticateWithPasskey`, `renamePasskey`, `deletePasskey` |
| `useSessions()` | 훅 | 활성 세션 상태 + `listSessions`, `revokeSession`, `revokeAllSessions` |
| `SignInButton` | 컴포넌트 | 로딩 상태 및 콜백 prop과 함께 `login(authorizeOptions)`를 실행하는 접근성 준수 `<button type="button">` |
| `StepUpGuard` | 컴포넌트 | 검증된 Step-Up `action`으로 하위 UI를 보호하며, 검증 전에는 fallback 또는 기본 검증 버튼을 렌더링합니다 |

---

## 1. 공급자 설정 (`VerifikAccessProvider`)

애플리케이션 루트를 `VerifikAccessProvider`로 감싸세요.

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
        console.debug("인증 상태:", isAuthenticated, user?.sub);
      }}
    >
      {children}
    </VerifikAccessProvider>
  );
}
```

### `VerifikAccessProviderProps`

- `config?: VerifikAccessClientConfig` — `VerifikAccessClient`에 전달할 구성 객체입니다.
- `client?: VerifikAccessClient` — 미리 생성한 클라이언트 인스턴스(선택 사항).
- `initialUser?: VerifikUser | null` — SSR 하이드레이션 또는 테스트용 초기 사용자(선택 사항).
- `autoLoadSession?: boolean` — 마운트 시 자동 세션 복원을 건너뛰려면 `false`로 설정하세요(기본값 `true`).
- `onAuthStateChange?: ({ isAuthenticated, user }) => void` — `user`가 변경될 때 호출되는 콜백입니다.

---

## 2. 훅 레퍼런스

### `useVerifikAuth()`

반환값:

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

`/callback` 라우트에서 OIDC 리디렉션을 처리하세요.

```tsx
import { useEffect } from "react";
import { useVerifikAuth } from "@verifik/access-react";

export function AuthCallbackPage() {
  const { handleCallback, error } = useVerifikAuth();

  useEffect(() => {
    void handleCallback();
  }, [handleCallback]);

  if (error) return <p role="alert">{error.message}</p>;
  return <p>로그인을 완료하는 중입니다...</p>;
}
```

### `useStepUp()`

반환값:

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

반환값:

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

`deletePasskey`가 성공하고 `rpId` + `userId`를 알고 있는 경우 `usePasskeys()`는 `safeSignalAllAcceptedCredentials`를 통해 브라우저의 비밀번호 관리자를 자동으로 동기화합니다. `registerPasskey` 또는 `deletePasskey`가 `code === "step_up_required"`인 `VerifikAccessError`를 발생시키면 `error.actionType`(`"account.passkey.register"` / `"account.passkey.delete"`)을 확인해 `startSelfStepUp(error.actionType)`(또는 `createSelfChallenge` + `launchStepUp`)을 실행한 뒤 `stepUpProof`와 함께 다시 시도하세요.

### `useSessions()`

반환값:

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

## 3. 컴포넌트 (`SignInButton` 및 `StepUpGuard`)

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
        label="Verifik으로 로그인"
        loadingLabel="리디렉션 중..."
        authorizeOptions={{ scope: "openid profile email offline_access" }}
      />
    );
  }

  return (
    <section>
      <p>로그인된 계정: {user?.email}</p>

      <StepUpGuard
        action="wire_transfer"
        maxAgeSeconds={300}
        onRequestChallenge={async () => {
          const res = await fetch("/api/step-up/wire-transfer", { method: "POST" });
          const data = await res.json();
          return data.challengeId;
        }}
        verifyLabel="인증 후 이체 승인"
        onVerified={(grant) => console.debug("Step-Up 검증 완료:", grant.proofToken)}
      >
        <button type="button">계좌 이체 실행</button>
      </StepUpGuard>

      <button type="button" onClick={() => void listPasskeys()}>
        패스키 새로고침 ({passkeys.length})
      </button>
      <button type="button" onClick={() => void registerPasskey({ deviceName: "My Laptop" })}>
        패스키 추가
      </button>
      <button type="button" onClick={() => void listSessions()}>
        활성 세션 ({sessions.length})
      </button>
      <button type="button" onClick={() => void revokeAllSessions({ excludeCurrent: true })}>
        다른 기기 로그아웃
      </button>
      <button type="button" onClick={() => void logout({ redirect: true })}>
        로그아웃
      </button>
    </section>
  );
}
```

### `StepUpGuardProps`

- `action: string` — `children` 잠금을 해제하는 데 필요한 작업 이름입니다.
- `maxAgeSeconds?: number` — 캐시된 권한 부여에 대한 선택적 유효 기간 제한입니다.
- `challengeId?: string` — 정적 챌린지 ID이거나 `onRequestChallenge?: () => Promise<string>`(또는 셀프 서비스 챌린지용 `selfService?: boolean`)을 전달할 수 있습니다.
- `onVerified?: (grant: StepUpProofGrant) => void` (`grant.sandbox?: boolean` 포함) 및 `onError?: (error: Error) => void`.
- `fallback?: ReactNode | ((ctx: { action, isVerifying, error, verify }) => ReactNode)` — 잠금 상태일 때 렌더링할 사용자 지정 UI입니다.
