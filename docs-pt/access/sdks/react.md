---
id: react
title: "SDK para React (@verifik/access-react)"
sidebar_label: "SDK React (@verifik/access-react)"
description: Provedor React Context, hooks (useVerifikAuth, useStepUp, usePasskeys, useSessions), componentes SignInButton e StepUpGuard para SmartAccess
slug: /access/sdks/react
---

# SDK para React (`@verifik/access-react`)

`@verifik/access-react` disponibiliza React Context, hooks e componentes de interface baseados em [`@verifik/access`](/verifik-pt/access/sdks/core/). Exige `react >= 18.0.0` (compatível com React 18 e 19).

```bash
npm install @verifik/access @verifik/access-react
```

---

## API exportada

| Exportação | Tipo | Descrição |
| --- | --- | --- |
| `VerifikAccessProvider` | Componente | Inicializa `VerifikAccessClient`, hidrata a sessão ao montar e expõe estado de autenticação, Step-Up, Passkeys e Sessões |
| `useVerifikAuth()` | Hook | Estado da sessão, `login` OIDC PKCE, `handleCallback`, `logout`, `refreshSession`, `getAccessToken` |
| `useStepUp()` | Hook | Ciclo de vida do desafio Step-Up, `createSelfChallenge`, `startSelfStepUp`, `launchStepUp`, cache de permissões (`hasVerifiedAction`, `clearStepUp`), estado `sandbox` |
| `usePasskeys()` | Hook | Estado de Passkeys (`passkeys`, `rpId`) + `listPasskeys`, `registerPasskey`, `authenticateWithPasskey`, `renamePasskey`, `deletePasskey` |
| `useSessions()` | Hook | Estado de sessões ativas + `listSessions`, `revokeSession`, `revokeAllSessions` |
| `SignInButton` | Componente | `<button type="button">` acessível que aciona `login(authorizeOptions)` com props de carregamento e callback |
| `StepUpGuard` | Componente | Protege a interface filha atrás de uma `action` Step-Up verificada, exibindo fallback ou botão padrão de verificação até concluir |

---

## 1. Configuração do provedor (`VerifikAccessProvider`)

Envolva a raiz da sua aplicação com `VerifikAccessProvider`:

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
        console.debug("Estado de autenticação:", isAuthenticated, user?.sub);
      }}
    >
      {children}
    </VerifikAccessProvider>
  );
}
```

### `VerifikAccessProviderProps`

- `config?: VerifikAccessClientConfig` — Configuração repassada para `VerifikAccessClient`.
- `client?: VerifikAccessClient` — Instância pré-construída opcional do cliente.
- `initialUser?: VerifikUser | null` — Usuário inicial opcional para hidratação SSR ou testes.
- `autoLoadSession?: boolean` — Defina como `false` para pular a hidratação automática de sessão ao montar (padrão `true`).
- `onAuthStateChange?: ({ isAuthenticated, user }) => void` — Callback acionado sempre que `user` muda.

---

## 2. Referência de hooks

### `useVerifikAuth()`

Retorna:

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

Trate o redirecionamento OIDC na sua rota `/callback`:

```tsx
import { useEffect } from "react";
import { useVerifikAuth } from "@verifik/access-react";

export function AuthCallbackPage() {
  const { handleCallback, error } = useVerifikAuth();

  useEffect(() => {
    void handleCallback();
  }, [handleCallback]);

  if (error) return <p role="alert">{error.message}</p>;
  return <p>Concluindo login...</p>;
}
```

### `useStepUp()`

Retorna:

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

Retorna:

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

Quando `deletePasskey` é concluído com sucesso e `rpId` + `userId` estão disponíveis, `usePasskeys()` sincroniza automaticamente o gerenciador de senhas do navegador via `safeSignalAllAcceptedCredentials`. Se `registerPasskey` ou `deletePasskey` lançar `VerifikAccessError` com `code === "step_up_required"`, leia `error.actionType` (`"account.passkey.register"` / `"account.passkey.delete"`), execute `startSelfStepUp(error.actionType)` (ou `createSelfChallenge` + `launchStepUp`) e tente novamente com `stepUpProof`.

### `useSessions()`

Retorna:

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

## 3. Componentes (`SignInButton` e `StepUpGuard`)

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
        label="Entrar com Verifik"
        loadingLabel="Redirecionando..."
        authorizeOptions={{ scope: "openid profile email offline_access" }}
      />
    );
  }

  return (
    <section>
      <p>Conectado como {user?.email}</p>

      <StepUpGuard
        action="wire_transfer"
        maxAgeSeconds={300}
        onRequestChallenge={async () => {
          const res = await fetch("/api/step-up/wire-transfer", { method: "POST" });
          const data = await res.json();
          return data.challengeId;
        }}
        verifyLabel="Verificar para aprovar transferência"
        onVerified={(grant) => console.debug("Step-Up verificado:", grant.proofToken)}
      >
        <button type="button">Executar transferência</button>
      </StepUpGuard>

      <button type="button" onClick={() => void listPasskeys()}>
        Atualizar Passkeys ({passkeys.length})
      </button>
      <button type="button" onClick={() => void registerPasskey({ deviceName: "Meu Notebook" })}>
        Adicionar Passkey
      </button>
      <button type="button" onClick={() => void listSessions()}>
        Sessões ativas ({sessions.length})
      </button>
      <button type="button" onClick={() => void revokeAllSessions({ excludeCurrent: true })}>
        Encerrar outros dispositivos
      </button>
      <button type="button" onClick={() => void logout({ redirect: true })}>
        Sair
      </button>
    </section>
  );
}
```

### `StepUpGuardProps`

- `action: string` — Nome da ação exigida para liberar `children`.
- `maxAgeSeconds?: number` — Limite opcional de validade para permissões em cache.
- `challengeId?: string` — ID estático do desafio ou forneça `onRequestChallenge?: () => Promise<string>` (ou `selfService?: boolean` para desafios de autoatendimento).
- `onVerified?: (grant: StepUpProofGrant) => void` (com `grant.sandbox?: boolean`) e `onError?: (error: Error) => void`.
- `fallback?: ReactNode | ((ctx: { action, isVerifying, error, verify }) => ReactNode)` — Interface personalizada para o estado bloqueado.
