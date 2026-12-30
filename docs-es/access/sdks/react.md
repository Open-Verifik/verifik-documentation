---
id: react
title: SDK React (@verifik/access-react)
sidebar_label: "SDK React (@verifik/access-react)"
description: Proveedor React Context, hooks (useVerifikAuth, useStepUp, usePasskeys, useSessions) y componentes SignInButton y StepUpGuard para SmartAccess
slug: /acceso/sdks/react
---

# SDK React (`@verifik/access-react`)

`@verifik/access-react` ofrece React Context, hooks y componentes UI impulsados por [`@verifik/access`](/verifik-es/acceso/sdks/core). Requiere `react >= 18.0.0` (compatible con React 18 y 19).

```bash
npm install @verifik/access @verifik/access-react
```

---

## API Exportada

| Exportación | Tipo | Descripción |
| --- | --- | --- |
| `VerifikAccessProvider` | Componente | Inicializa `VerifikAccessClient`, hidrata la sesión al montar y expone el estado de auth, Step-Up, Passkeys y Sesiones |
| `useVerifikAuth()` | Hook | Estado de sesión, `login` OIDC PKCE, `handleCallback`, `logout`, `refreshSession`, `getAccessToken` |
| `useStepUp()` | Hook | Ciclo de vida de desafíos Step-Up, `createSelfChallenge`, `startSelfStepUp`, `launchStepUp`, caché de concesiones (`hasVerifiedAction`, `clearStepUp`), estado `sandbox` |
| `usePasskeys()` | Hook | Estado de Passkeys (`passkeys`, `rpId`) + `listPasskeys`, `registerPasskey`, `authenticateWithPasskey`, `renamePasskey`, `deletePasskey` |
| `useSessions()` | Hook | Estado de sesiones activas + `listSessions`, `revokeSession`, `revokeAllSessions` |
| `SignInButton` | Componente | `<button type="button">` accesible que dispara `login(authorizeOptions)` con props de carga y callback |
| `StepUpGuard` | Componente | Protege la interfaz hija detrás de una `action` Step-Up verificada, mostrando un fallback o botón de verificación por defecto |

---

## 1. Configuración del Proveedor (`VerifikAccessProvider`)

Envuelve la raíz de tu aplicación con `VerifikAccessProvider`:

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
        console.debug("Estado de auth:", isAuthenticated, user?.sub);
      }}
    >
      {children}
    </VerifikAccessProvider>
  );
}
```

### `VerifikAccessProviderProps`

- `config?: VerifikAccessClientConfig` — Configuración pasada a `VerifikAccessClient`.
- `client?: VerifikAccessClient` — Instancia preconstruida opcional del cliente.
- `initialUser?: VerifikUser | null` — Usuario inicial opcional para hidratación SSR o pruebas.
- `autoLoadSession?: boolean` — Usa `false` para omitir la hidratación automática de sesión al montar (por defecto `true`).
- `onAuthStateChange?: ({ isAuthenticated, user }) => void` — Callback invocado cuando cambia `user`.

---

## 2. Referencia de Hooks

### `useVerifikAuth()`

Devuelve:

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

Procesa la redirección OIDC en tu ruta `/callback`:

```tsx
import { useEffect } from "react";
import { useVerifikAuth } from "@verifik/access-react";

export function AuthCallbackPage() {
  const { handleCallback, error } = useVerifikAuth();

  useEffect(() => {
    void handleCallback();
  }, [handleCallback]);

  if (error) return <p role="alert">{error.message}</p>;
  return <p>Completando inicio de sesión...</p>;
}
```

### `useStepUp()`

Devuelve:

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

Devuelve:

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

Cuando `deletePasskey` tiene éxito y `rpId` + `userId` están disponibles, `usePasskeys()` sincroniza automáticamente el gestor de contraseñas del navegador mediante `safeSignalAllAcceptedCredentials`. Si `registerPasskey` o `deletePasskey` lanza `VerifikAccessError` con `code === "step_up_required"`, consulta `error.actionType` (`"account.passkey.register"` / `"account.passkey.delete"`), ejecuta `startSelfStepUp(error.actionType)` (o `createSelfChallenge` + `launchStepUp`) y reintenta pasando `stepUpProof`.

### `useSessions()`

Devuelve:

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

## 3. Componentes (`SignInButton` y `StepUpGuard`)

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
        label="Iniciar sesión con Verifik"
        loadingLabel="Redirigiendo..."
        authorizeOptions={{ scope: "openid profile email offline_access" }}
      />
    );
  }

  return (
    <section>
      <p>Sesión iniciada como {user?.email}</p>

      <StepUpGuard
        action="wire_transfer"
        maxAgeSeconds={300}
        onRequestChallenge={async () => {
          const res = await fetch("/api/step-up/wire-transfer", { method: "POST" });
          const data = await res.json();
          return data.challengeId;
        }}
        verifyLabel="Verificar para aprobar transferencia"
        onVerified={(grant) => console.debug("Step-Up verificado:", grant.proofToken)}
      >
        <button type="button">Ejecutar Transferencia</button>
      </StepUpGuard>

      <button type="button" onClick={() => void listPasskeys()}>
        Actualizar Passkeys ({passkeys.length})
      </button>
      <button type="button" onClick={() => void registerPasskey({ deviceName: "Mi Portátil" })}>
        Agregar Passkey
      </button>
      <button type="button" onClick={() => void listSessions()}>
        Sesiones Activas ({sessions.length})
      </button>
      <button type="button" onClick={() => void revokeAllSessions({ excludeCurrent: true })}>
        Cerrar sesión en otros dispositivos
      </button>
      <button type="button" onClick={() => void logout({ redirect: true })}>
        Cerrar sesión
      </button>
    </section>
  );
}
```

### `StepUpGuardProps`

- `action: string` — Nombre de la acción requerida para desbloquear `children`.
- `maxAgeSeconds?: number` — Límite de vigencia opcional para concesiones en caché.
- `challengeId?: string` — ID de desafío estático, o provee `onRequestChallenge?: () => Promise<string>` (o `selfService?: boolean` para desafíos de autoservicio).
- `onVerified?: (grant: StepUpProofGrant) => void` (con `grant.sandbox?: boolean`) y `onError?: (error: Error) => void`.
- `fallback?: ReactNode | ((ctx: { action, isVerifying, error, verify }) => ReactNode)` — Interfaz personalizada mientras está bloqueado.
